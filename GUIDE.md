# What the program knows

**Part 1** introduces the planes, the missing companies and the order that cannot be fully filled. **Part 2** tests a rule on coin flips. **Part 3** builds the account, the checks and the final test in code. The [article and interactive demonstrations](https://thefintechbuilder.com/articles/how-to-backtest-a-trading-strategy/) accompany all three parts.

## Find your way around

```text
backtest-in-node/
  package.json            Commands and two npm dependencies
  data/
    dow-2024.json         All 33 codes that belonged to the Dow during 2024
    README.md             Sources, assumptions and examples
  src/
    yahoo.js              Turn Yahoo quotes into daily candles
    prices.js             Check trading days and create practice prices
    universe.js           Ask who was eligible that morning
    available.js          Check which release was on the desk
    signal.js             Decide what to own
    fill.js               Check the offer, fill shares and charge a fee
    account.js            Carry cash and shares forward
    score.js              Compare outcomes and measure drawdown
    windows.js            Rank four settings using completed practice days
    walk.js               Apply the winner to the next block
    folds.js              Remove overlapping or leaking examples
    combinations.js       Hide two groups at once
    adjust.js             Make a shortlist while allowing for many trials
    search.js             Rerun the entire fixed contest under a null model
    lock.js               Freeze the winner and check the last 52 sessions
    coins.js              Reproduce the earlier film’s experiment
    report.js             Reuse the same calculations for the local site
  test/                   Examples and assertions for each lesson
  web/                    Finished browser interface and bundled fonts
  server.js               Local viewer at 127.0.0.1
  cache/                  Your own files, created by fetch.js and never tracked
  reports/                Saved plans, created by lock.js and never tracked
```

The short JavaScript files in the root run the individual lessons. For example, `node walk.js` runs `src/walk.js`. Read a function and its matching test together. The browser is optional.

## Three different claims

- **Dow membership.** We reconstruct the 30 names by date and ask whether we have a candle for each one. Run `node companies.js 2024-01-02`. See [data notes](data/README.md) for optional collection. Missing names stay in the count. A coverage report is not a 30-stock return.
- **One share.** The account runs on one series. Use the invented DEMO data or a local Yahoo series such as MSFT. The stock is selected by the learner. We do not claim it represents the index, nor do we assume the selection was historically unbiased. If you choose AMZN, the single-stock exercise can use its prices before it joined the Dow.
- **One made-up order.** The order desk shows a $10 offer with 40 shares available and an order for 100. The unfilled balance is cancelled. We have no queue information in a daily candle. [Immediate-or-cancel orders](https://www.investor.gov/introduction-investing/investing-basics/glossary/immediate-or-cancel-order)

## Follow the clock

The 2024 calendar gives us 252 scheduled sessions. Only the first 200 inform development. The provider file contains the entire history and the loader checks its format. The selection function sees only the development prefix. These are retrospective exercises. A genuine future trial needs new data and a record of every attempt.

1. Compare the close with the average including that close. When the close is higher we want one share. Otherwise we want cash. Wait for a full window first. The order is for the next open.
2. Treat that opening print as a reference, charge a two-cent half spread and one cent of slippage per share, then five cents per ticket. These are example assumptions. An actual daily open may already reflect one side of the market. For the separate firm offer we turn off both price penalties.
3. Start with $1,000. Book at most one share and no borrowing. Value holdings at the last close. No forced sale, taxes, interest or dividends. The displayed fee column shows ticket fees only. The spread and slippage are already in the fill price.
4. The first 20 sessions warm up the longest average. At 60, select a rule after costs. The expanding score starts after warm-up. The rolling score uses the last 40 completed days and older prices only for indicator warm-up. Practice accounts each start in cash. Refit every 20 sessions. Seven blocks cover 140 test dates. Keep a single account across all seven.
5. For a separate label exercise, build cards using four closing prices and a two-session future answer. A shared endpoint can leak the result. Remove overlaps, wait one session after the test and remove later features that still read into it. Each group sits out in turn, then each pair sits out. These diagnostic folds may use later data and are unsuitable as a chronological trading return.
6. The six-candidate search includes four fixed averages and both ways of refitting. All six compete in each centered resample. The final question is narrower. We preselect the best of the four **fixed** settings, breaking ties toward the shorter window, before replaying the last 52 days. [Details of the search](data/README.md)
7. Run `node lock.js` then `node reveal.js`. The holdout is a fresh account. The first decision can use earlier closes. The setting never changes during the last 52 sessions. A new decision each evening is still allowed.

## Try to break it

- Run `node receipt.js --bug` to get the deliberate failing assertion from the opening. Run `node receipt.js` to see the repair. Then try zero supply in Order desk.
- In the test runner, change a future close and confirm that past orders stay identical. Run `node --test test/signal.test.js`.
- Delete a candle from a **copy** of a practice array in a test. The exercise should stop at the missing session.
- Before revealing the ending, write down the rule, date, cash, expected trading costs and benchmark. If you change a choice after seeing the result, collect another period for evaluation.

## Limits

Research only. No connections to a broker. The unofficial provider can refuse a symbol, change schemas, revise history or return an incomplete record. Its daily candles do not establish real execution. For production, budget for a licensed feed, identifiers across ticker changes, dated corporate actions and delisting outcomes, historical membership and revisions, market calendars and an execution model calibrated against real quotes and fills. Recheck rights and costs with the provider for the intended use.

## Why the last checkpoint changes a tiny comparison

Our teaching account uses whole cents. In the first draft we took the average directly from decimal dollar prices. While checking 100 practice histories we found a case where a price exactly on the line generated a buy. Run `node --test test/signal.test.js` on the finished project to see the regression test.

Follow September 19 on the simulated path from `practice(14)`. The last three closes are $97.55, $97.43 and $97.49. The first two are equally far either side of the third. Their average is exactly $97.49. Adding and removing decimal numbers through the year left a tiny rounding error. JavaScript reported 97.48999999999994, so the earlier version treated $97.49 as higher.

At `step-20`, pass whole-cent prices to the same library. Convert the average back into dollars after the calculation. Keep a fractional cent in the average when it is real. We only take a position strictly above the line. A market quoted in smaller units would need a different price increment.

Compare `git diff step-19 step-20 -- src/signal.js test/signal.test.js`. The first implementation is still visible in the earlier steps. Use the final branch to follow the corrected version in the video.
