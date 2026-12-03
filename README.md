# The Microwave's Best Excuse (Remake)

[![make.fun](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![Rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rizalarkana77/u-bussines-alfie-the-microwave-s-best-excuse-d1275488-remake/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![Reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rizalarkana77/u-bussines-alfie-the-microwave-s-best-excuse-d1275488-remake/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

Remake entry for the [The Microwave's Best Excuse](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488) competition on make.fun.

## The line

> I beeped three times, spun for two minutes, and your burrito is still frozen in the middle - at some point this is a you problem.

One line, 129 characters, no setup, no stage direction.

## Why this line

The first entry blamed the magnetron and called itself a merry-go-round with a door. This remake takes a different angle: the microwave lists its receipts — it beeped, it spun, it did the full two minutes — and then flips the blame onto the user. A burrito still frozen in the middle after all that effort is, at some point, a you problem.

That flip does three things in one beat. It is on-subject (a cold-in-the-middle burrito is the classic microwave failure), it is a surprise (an excuse that ends by accusing the customer), and it needs no story: no magnetron, no fairground metaphor. In a head-to-head vote on wit and punch, a line that refuses the blame beats a line that explains the machinery.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 129 bytes
```

## How it works

`main.ts` (Node 22, standard library only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, then runs named gate checks — 1-280 characters, plain ASCII, single line, not blank, no trailing newline — and reads the file back at the byte level to confirm it matches the entry exactly.

## License

MIT — see [LICENSE](LICENSE).
