[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/c/news-image-20261127)
[![make.fun rank](https://make.fun/badge/news-image-20261127/satsuki-sys/world-news-front-page-2026-11-27/rank.svg)](https://make.fun/c/news-image-20261127)
[![make.fun reward](https://make.fun/badge/news-image-20261127/satsuki-sys/world-news-front-page-2026-11-27/reward.svg)](https://make.fun/c/news-image-20261127)

# The World — Friday 27 November 2026

A newspaper front page summing up the world news of Friday 27 November 2026
in one image, built for the make.fun competition
[news-image-20261127](https://make.fun/c/news-image-20261127).

## The day's stories

- **Storm stops the parade** — Macy's 100th Thanksgiving parade is postponed
  to Saturday as a nor'easter lashes the US East Coast; nearly 900,000 lose
  power and flights are cancelled.
- **Ukraine** — Zelenskyy warns of a new mass Russian strike on the power grid
  as EU leaders haggle over a €45bn loan.
- **Gaza** — Israeli strikes kill 10 in a third night of fire, including a
  Hamas deputy minister.
- **Bangkok** — An explosion and fire at the Bangchak refinery injures nine.
- **Cairo** — A fuel tanker crash and fire on the Ring Road kills 31.
- **Space** — The FCC clears SpaceX to deploy 1m Starmind satellites.
- **Trade** — The US rebuilds its tariff wall: 20% on China, 15% on the EU.
- **Also:** Black Friday, the Steelers cut Aaron Rodgers, the UK writes to
  100,000 veterans, and Kim Jong Un vows more nuclear weapons.

## How it works

`main.ts` (Node 22, standard library only, no network) copies the finished
1024×1024 front page, `entry.png`, to the output directory:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program is deterministic: two runs write identical bytes.

## License

MIT — see [LICENSE](LICENSE).
