// "Suggeriti per te": candidati fuori da watchlist/visti, ottenuti da
//  - raccomandazioni e "simili" TMDB dei miei titoli votati più alto (seed)
//  - altre opere dei registi con peso più alto nel profilo
// Salva i candidati in data/state/suggestions.json; i dati completi li prende enrich.js e li ordina rank.js.
import { p, writeJson } from './lib/util.js';
import { tmdb, pool } from './lib/tmdb.js';
import { loadItems } from './lib/data.js';
import { buildProfile } from './ranking.js';

const { cfg, rated, seenKeys } = loadItems();
const S = cfg.suggestions;
const profile = buildProfile(rated, cfg);

const seedScore = r => r.my * 100 + (r.my - (r.d.vote_average || cfg.quality.global_mean));
const byScore = [...rated].sort((a, b) => seedScore(b) - seedScore(a));
const seeds = byScore.slice(0, S.seed_top_rated);
for (const r of byScore.filter(r => r.media === 'tv' && r.my >= 7).slice(0, S.seed_top_rated_tv ?? 0)) if (!seeds.includes(r)) seeds.push(r);
console.log(`Seed: ${seeds.length} (voto minimo ${seeds.at(-1).my})`);

const cands = new Map(); // key → { key, media, tmdb_id, votes, via: [...] }
const add = (media, r, via) => {
  const key = `${media}:${r.id}`;
  if (seenKeys.has(key) || r.adult) return;
  if ((r.vote_count ?? 0) < (media === 'tv' ? S.min_vote_count_tv : S.min_vote_count)) return;
  const c = cands.get(key) ?? { key, media, tmdb_id: r.id, via: [] };
  c.via.push(via);
  cands.set(key, c);
};

const jobs = [];
for (const seed of seeds) for (const src of ['recommendations', 'similar'].filter(x => S.sources.includes(x)))
  jobs.push(async () => {
    const res = await tmdb(`/${seed.media}/${seed.tmdb_id}/${src}`, { language: cfg.tmdb.language });
    for (const r of res?.results ?? []) add(seed.media, r, { type: src, seed: seed.title, my: seed.my });
  });

if (S.sources.includes('top_director_filmography')) {
  // nomi dei registi dai titoli votati
  const names = new Map();
  for (const r of rated) for (const x of r.d.directors) names.set(x.id, x.name);
  const top = [...profile.table.directors].filter(([, e]) => e.w > 0).sort((a, b) => b[1].w - a[1].w).slice(0, S.top_directors);
  console.log('Registi con peso più alto:', top.map(([id, e]) => `${names.get(id)} (${e.w.toFixed(2)}, ${e.n})`).join(', '));
  for (const [id, e] of top) jobs.push(async () => {
    const res = await tmdb(`/person/${id}/movie_credits`, { language: cfg.tmdb.language });
    for (const r of (res?.crew ?? []).filter(c => c.job === 'Director' && (c.vote_average ?? 0) >= S.director_min_vote_average))
      add('movie', r, { type: 'director', seed: names.get(id), my: e.best.my, bestTitle: e.best.t });
  });
}
if (S.sources.includes('recent_discover')) {
  const gnames = new Map(); for (const r of rated) for (const g of r.d.genres) gnames.set(g.id, g.name);
  const top = [...profile.table.genres].filter(([, e]) => e.n >= 10 && e.w > 0).sort((a, b) => b[1].w - a[1].w).slice(0, S.recent_top_genres);
  // Coppie di generi (AND): un solo genere come "Dramma" è troppo largo e porta di tutto
  const combos = top.flatMap((x, i) => top.slice(i + 1).map(y => [x, y]));
  console.log('Novità nei generi:', combos.map(c => c.map(([id]) => gnames.get(id)).join(' + ')).join(', '));
  const since = `${new Date().getFullYear() - S.recent_years}-01-01`;
  for (const combo of combos) for (const media of ['movie', 'tv']) for (let page = 1; page <= S.recent_pages; page++) jobs.push(async () => {
    const res = await tmdb(`/discover/${media}`, {
      language: cfg.tmdb.language, page, sort_by: 'vote_average.desc', with_genres: combo.map(([id]) => id).join(','),
      [media === 'movie' ? 'primary_release_date.gte' : 'first_air_date.gte']: since,
      'vote_average.gte': S.recent_min_vote_average, 'vote_count.gte': media === 'tv' ? S.min_vote_count_tv : S.recent_min_votes,
    });
    for (const r of res?.results ?? []) add(media, r, { type: 'discover', seed: combo.map(([id]) => gnames.get(id)).join(' e '), my: 0, va: r.vote_average });
  });
}
if (S.sources.includes('extra_genres')) {
  const gn = new Map(); for (const r of rated) for (const g of r.d.genres) gn.set(g.name, g.id);
  for (const name of S.extra_genres ?? []) {
    const id = gn.get(name); if (!id) continue;
    const n = profile.table.genres.get(id)?.n ?? 0;
    for (let page = 1; page <= S.extra_pages; page++) jobs.push(async () => {
      const res = await tmdb('/discover/movie', { language: cfg.tmdb.language, page, sort_by: 'vote_average.desc', with_genres: id, 'vote_average.gte': S.extra_min_vote_average, 'vote_count.gte': S.extra_min_votes });
      for (const r of res?.results ?? []) add('movie', r, { type: 'discover', seed: name, my: 0, va: r.vote_average, extra: true, n });
    });
  }
}
await pool(jobs, 6, j => j());

const list = [...cands.values()];
writeJson(p('data', 'state', 'suggestions.json'), list);
console.log(`Candidati: ${list.length} (film ${list.filter(c => c.media === 'movie').length}, serie ${list.filter(c => c.media === 'tv').length})`);
