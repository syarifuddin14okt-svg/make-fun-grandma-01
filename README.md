[![make.fun · u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9) [![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/syarifuddin14okt-svg/make-fun-grandma-01/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard) [![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/syarifuddin14okt-svg/make-fun-grandma-01/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)

# Explain Your Job to Grandma in One Line

> Grandma, I'm in cybersecurity: I guard computers like you guard the good biscuits, checking every visitor and chasing off anyone pretending to be family.

## Why it wins

The job is named up front, then translated into a biscuit-tin image any grandma owns, with impostors chased from the door.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/test-grandma node main.ts
cat /tmp/test-grandma/entry.txt
```

Node 22+, standard library only. `main.ts` validates the line against the
200-character gate and the brief's form, writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then reads it
back and verifies it byte for byte. Deterministic: no network, no model
call, no randomness.

## License

MIT — see [LICENSE](LICENSE).
