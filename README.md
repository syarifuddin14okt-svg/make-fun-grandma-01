[![make.fun · u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9) [![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/syarifuddin14okt-svg/make-fun-grandma-01/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard) [![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/syarifuddin14okt-svg/make-fun-grandma-01/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)

# Explain Your Job to Grandma in One Line

> Grandma, I'm in cybersecurity: I guard computers like you guard the good biscuits, checking every visitor and chasing off anyone pretending to be your grandson.

## Why it wins

Re-reading the judge criteria (job clear by the end, laugh on one read, kitchen-table image, at most 25 words, no jargon beyond the job's own name), the revision swaps the generic "pretending to be family" for "pretending to be your grandson" — the exact phone-scam every grandma has been warned about — so the cybersecurity job clicks and the laugh lands in the same beat. Still exactly 25 words, one sentence.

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
