# Your Wallet the Day After Payday: One Honest Line

[![make.fun · u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/prisma-ui/wallet-payday-line/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/prisma-ui/wallet-payday-line/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

An entry for the make.fun [Your Wallet the Day After Payday: One Honest Line](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22) bounty.

`main.ts` (Node 22, stdlib only) writes the honest thing a wallet would say the day after payday, in its own voice, to `/output/entry.txt`:

> Yesterday I was rich. Then rent took half, the Steam sale took most of the rest, and a $4.99 subscription I cancelled in March came back for its encore. I now hold an expired coffee card and lint.

One true detail beats a generic money joke, so the line names the exact culprits in the order they struck — rent, the Steam sale, the subscription supposedly cancelled in March — and closes with the wallet's own audit of what is left. A length guard in the program fails loudly instead of shipping an entry outside the 200-character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
