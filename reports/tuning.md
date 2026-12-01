# Ricerca pesi (leave-one-out)

Titoli votati: 448. Base voto medio: 7.24. Sets valutati: 75030. Spearman train = 70% titoli (usato per scegliere), test = 30% mai usato.

| set | λ | k | peso T | ripidezza | Spearman tutti | train | test | voto medio top 50 |
|---|---|---|---|---|---|---|---|---|
| attuale | 1.5 | 3 | 0.609 | 0.52 | 0.664 | 0.678 | 0.629 | 8.82 |
| A (max Spearman) | 0.6 | 3 | 0.407 | 0.64 | 0.702 | 0.723 | 0.643 | 8.82 |
| B (max top 50) | 1 | 1 | 0.558 | 0.58 | 0.688 | 0.716 | 0.619 | 8.98 |
| C (T ≥ 0.60) | 1.25 | 5 | 0.6 | 0.5 | 0.685 | 0.712 | 0.615 | 8.80 |

## Pesi delle componenti

| set | genres | directors | cast | countries | decade | keywords |
|---|---|---|---|---|---|---|
| attuale | 0.13 | 0.13 | 0.17 | 0.00 | 0.14 | 0.42 |
| A | 0.20 | 0.04 | 0.05 | 0.00 | 0.45 | 0.26 |
| B | 0.12 | 0.08 | 0.09 | 0.00 | 0.43 | 0.28 |
| C | 0.23 | 0.05 | 0.08 | 0.00 | 0.36 | 0.28 |

Correlazione del solo paese (LOO): A -0.171, B -0.189, C -0.170

## Top 20 watchlist

| # | attuale | A | B | C |
|---|---|---|---|---|
| 1 | Vivere (1952) | Vivere (1952) | Vivere (1952) | Vivere (1952) |
| 2 | Roma (1972) | Persona (1966) | Rebecca - La prima moglie (1940) | Persona (1966) |
| 3 | Rebecca - La prima moglie (1940) | Cosmos - Odissea nello spazio (2014) | Persona (1966) | I figli della violenza (1950) |
| 4 | Cosmos - Odissea nello spazio (2014) | Viaggio a Tokyo (1953) | I figli della violenza (1950) | L'infanzia di Ivan (1962) |
| 5 | Lettere da Iwo Jima (2006) | Rebecca - La prima moglie (1940) | Viaggio a Tokyo (1953) | Cosmos - Odissea nello spazio (2014) |
| 6 | Shutter Island (2010) | La battaglia di Hacksaw Ridge (2016) | Nick mano fredda (1967) | Viaggio a Tokyo (1953) |
| 7 | Persona (1966) | Va' e vedi (1985) | Cosmos - Odissea nello spazio (2014) | Rebecca - La prima moglie (1940) |
| 8 | I figli della violenza (1950) | Stalker (1979) | L'infanzia di Ivan (1962) | Va' e vedi (1985) |
| 9 | La battaglia di Hacksaw Ridge (2016) | The Help (2011) | Roma (1972) | Roma (1972) |
| 10 | Va' e vedi (1985) | I figli della violenza (1950) | Stalker (1979) | Il giorno più lungo (1962) |
| 11 | Il boom (1963) | Quel pomeriggio di un giorno da cani (1975) | Il giorno più lungo (1962) | Nick mano fredda (1967) |
| 12 | The Help (2011) | L'infanzia di Ivan (1962) | Va' e vedi (1985) | La battaglia di Hacksaw Ridge (2016) |
| 13 | Platoon (1986) | Nick mano fredda (1967) | Quel pomeriggio di un giorno da cani (1975) | Quel pomeriggio di un giorno da cani (1975) |
| 14 | Wall Street (1987) | Shutter Island (2010) | Platoon (1986) | Stalker (1979) |
| 15 | Il primo re (2019) | Platoon (1986) | La battaglia di Hacksaw Ridge (2016) | Platoon (1986) |
| 16 | Calvario (2014) | The Prestige (2006) | Oltre il giardino (1979) | The Help (2011) |
| 17 | L'infanzia di Ivan (1962) | Il giorno più lungo (1962) | Il boom (1963) | Il vangelo secondo Matteo (1965) |
| 18 | Tombstone (1993) | Prisoners (2013) | L'uomo che bruciava i cadaveri (1969) | Corvo Rosso non avrai il mio scalpo (1972) |
| 19 | Nick mano fredda (1967) | Tropa de elite - Gli squadroni della morte (2007) | Shutter Island (2010) | Shutter Island (2010) |
| 20 | Contact (1997) | The IT Crowd (2006) | The Help (2011) | Oltre il giardino (1979) |
