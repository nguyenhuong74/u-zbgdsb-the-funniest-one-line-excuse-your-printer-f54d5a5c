# The Funniest One-Line Excuse Your Printer Gave for Jamming Again

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/nguyenhuong74/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/nguyenhuong74/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)

> Pages 1-39 were flawless; page 40 was the only boarding pass, so my magenta cartridge, empty since March, picked it to finally confess.

## Why this line

The printer proves it could print all along — pages 1–39 were flawless — then chooses the single sheet that actually matters, the only boarding pass, to reveal the secret it has been hiding since March: the magenta cartridge is empty. The excuse is petty, specific, and timed for maximum damage, and the punchline lands on the final word, "confess."

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the chosen line as a constant, validates it (1–160 characters, single line, no leading/trailing whitespace, no control characters, no URL, no @handle, no surrounding quotation marks), then writes it plus a trailing newline to `entry.txt` inside the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`, created if needed) and prints the line with its character count. The comments at the top of `main.ts` record five candidate lines and why this one won.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-printer node main.ts
cat /tmp/out-printer/entry.txt
```

Requires Node 22.18 or later (which runs TypeScript directly); no dependencies to install.

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
