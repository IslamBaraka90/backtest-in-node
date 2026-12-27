# Backtest in Node.js

Build one small backtester, one commit at a time. The Fintech Builder, Part 3.

Use Node.js 22 or newer. Run the commands in the project folder. At any numbered tag, run `npm ci` to install the exact dependencies. All the exercises use plain JavaScript modules and the Node test runner.

## Run the finished project

```sh
git clone https://github.com/IslamBaraka90/backtest-in-node.git
cd backtest-in-node
npm ci
npm test
npm run demo
npm start
```

Open [the workbench](http://127.0.0.1:4321). Use the left and right arrow keys on Replay. Move to January 8 and cover the next open. Predict the order. Step forward and inspect both the cash and the shares. Under Validation, select August 21. The winning setting changed, but did we trade?

Press Ctrl+C to stop the local server. A fresh checkout runs on simulated data with no account, API key or subscription. To try Yahoo, run `node fetch.js MSFT` first, start the server again and switch the feed to MSFT. Keep vendor data private. The full historical roster is included. An empty cache means coverage will be empty until you fetch data.

Use [the field guide](GUIDE.md) for the file map, the two modes, challenges and limits. The full browser interface is included. The tutorial focuses on the Node code behind it.

## Jump to a lesson

```sh
git tag --list "step-*"
git switch --detach step-05
node signal.js
git diff step-05 step-06 -- src
git switch main
```

To keep your changes, start a branch at the checkpoint with `git switch -c my-first-rule step-05` before editing. Save your own work before changing tags.

## Start with an empty folder

```sh
mkdir backtest-in-node
cd backtest-in-node
git init -b main
npm init -y
npm pkg set type=module "scripts.test=node --test"
npm install --save-exact yahoo-finance2@4.1.0 fintech-algorithms@0.13.4
mkdir src
mkdir data
mkdir test
```

## Scope

This is a teaching project. No investment recommendation or live orders. The [yahoo-finance2](https://github.com/gadicc/yahoo-finance2) package is unofficial. Check provider terms and data rights before using a feed. Plan a budget for a licensed provider, historical constituent changes, corporate actions, delisted instruments and dated revisions before building a production service. Never commit vendor data, credentials or local reports.

## Follow the build

- `step-00` — Bootstrap a small ES module project. Run `node --version` and `npm test`. The first tests arrive with the adapter.
- `step-01` — Download daily candles with the Yahoo adapter. Run `node fetch.js MSFT`. A live request writes only to your ignored cache. Never use a daily volume to guess what was on offer at one instant.
- `step-02` — Rebuild the Dow membership for each date. Run `node companies.js 2024-01-02`. Try February 26 and November 8. The 33 codes include earlier members. See [the dated records](data/README.md).
- `step-03` — Check historical coverage and build an offline practice feed. Run `node coverage.js 2024-01-02`. See [price options](data/README.md) for the optional batch command.
- `step-04` — Reject a future filing and load only the known GDP release. Run `node clock.js`. Watch what changes one second before the release in the test.
- `step-05` — Make one decision at the close and wait for the next open. Run `node signal.js`. This checkpoint is the first draft. See `step-20` for the cent-precision fix shown in the film. Use `node signal.js MSFT` to switch explicitly to the local Yahoo file.
- `step-06` — Keep only the shares that actually filled. Run `node receipt.js`. The opening bug is isolated. `node receipt.js --bug` deliberately fails an assertion. The 40-share offer is invented, separate from daily data.
- `step-07` — Carry cash and shares across the ledger. Run `node account.js`. Costs use integer cents. We assume one share is available and model the open as a reference. A two-cent half spread, one cent of slippage and five cents per filled order cost eight cents each way.
- `step-08` — Compare against holding and measure the worst fall. Run `node score.js`. The first line is the five-day rule. The second buys and holds one share. Both mark open holdings at the final close without forcing a sale. Cash earns no interest.
- `step-09` — Compare rolling and expanding practice windows. Run `node windows.js`. Rank the four settings after costs over common dates. Compare actual position sequences to spot duplicate ideas.
- `step-10` — Refit every twenty sessions without resetting the account. Run `node walk.js`. Seven forward blocks share one cash balance. Open the last 52 sessions only in the final experiment.
- `step-11` — Purge overlapping answers and check beyond the embargo. Run `node folds.js`. Four folds predict direction. This diagnostic can learn from later examples and cannot stand in for a trading simulation.
- `step-12` — Hide every pair of folds and stitch three complete paths. Run `node pairs.js`. The exercise makes 585 predictions for 195 dates. Those dates are reused.
- `step-13` — Correct for testing many ideas. Run `node shortlist.js`. Bonferroni and Holm control the risk of any false rejection. BH targets the expected false discovery proportion under independence or suitable positive dependence. BY accommodates arbitrary dependence given valid p-values. [R reference](https://stat.ethz.ch/R-manual/R-devel/library/stats/help/p.adjust.html)
- `step-14` — Compare the best rule against repeated searches. Run `node search.js`. All six records use the same dates in each draw. The circular block experiment is approximate. Read [the assumptions](data/README.md).
- `step-15` — Save the chosen rule before opening the last 52 sessions. Run `node lock.js`. Then run `node reveal.js`. Repeat with MSFT as an argument on both commands. The frozen file detects accidental changes. It cannot prevent someone who has seen the answers from running another search.
- `step-16` — Reproduce the Part 2 coin experiment separately. Run `node coins.js`. See [the original interactive lab](https://thefintechbuilder.com/editorial/how-to-backtest-a-trading-strategy/backtest-lab.html). It uses the whole $10,000 balance, open-to-open periods and a different fee. Its 16 flips and 512 continuations are independent of the one-share candle example.
- `step-17` — Give the viewer the same results as the command line. Run `node report.js`. The first report contains development rows only. A separate request checks the plan before showing holdout results.
- `step-18` — Inspect the real workbench in a browser. Run `npm run demo`. Run `npm start` then open [the local viewer](http://127.0.0.1:4321). The frontend is included in `web/` for exploration. Its implementation is outside the video lesson.
- `step-19` — Run the regression tests and explore the field guide. Run `npm test`. The [field guide](GUIDE.md) includes the file map and practice challenges. No network is required for the test suite.
- `step-20` — Keep an exact tie in cash. Run `node --test test/signal.test.js` and compare the fix with `git diff step-19 step-20 -- src/signal.js`. The film shows the corrected comparison when we first build the signal.
