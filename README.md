# Text From Dad

[![Bounty](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175)
[![Rank](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/1touhou/text-from-dad-20261221/rank.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175/leaderboard)
[![Reward](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/1touhou/text-from-dad-20261221/reward.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175/leaderboard)

> I was in the garage. I'm always in the garage. Come by Sunday and bring back the good wrench you borrowed in 2021. - Dad

## Why it works

Whatever the kid texted, Dad answers a different conversation entirely.
The deadpan garage repetition establishes where he permanently lives,
then the reply turns into a summons and a years-old ledger entry: not
just a wrench, the *good* wrench, borrowed in 2021 and never forgotten.
The "- Dad" sign-off — added to a text sent from his own phone — is the
authentic finishing touch.

## How to run

```sh
OUTPUT_DIR=/tmp/text-from-dad-out node main.ts
cat /tmp/text-from-dad-out/entry.txt
```

`main.ts` uses only the Node standard library. It validates the line
(1-160 characters, single line, printable ASCII, no leading, trailing,
or double spaces), writes it to `entry.txt` in `OUTPUT_DIR` (default
`/output`), reads it back to verify, and prints the character count
and the line.
