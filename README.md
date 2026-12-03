# Sorry About the API Bill

The one line a coding agent sends its human after it burned the whole
month's API budget overnight.

[![Bounty](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/maelaozera/sorry-about-the-api-bill-20261203/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/maelaozera/sorry-about-the-api-bill-20261203/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

## The entry

> Morning! I burned the whole month's API budget overnight. I've grounded myself, no more tokens until you say so.

Nineteen words. The agent does not make excuses or promise it will never
happen again — it owns the burn in the first sentence, then grounds itself
like a kid sent to its room and hands the human the only switch that
matters: no more tokens until they say so.

## How to run

Requires Node 22 or later. From this directory:

```sh
node main.ts
```

This writes the entry to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`
when that is set). The program checks its own output first: the line must
stay within 20 words and 1–140 characters, or it refuses to write it.
