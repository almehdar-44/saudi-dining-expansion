# Where should a restaurant expand in Saudi Arabia?

**Power BI · Power Query · DAX · Market selection**

January–August 2026 compared with January–August 2025

In this personal Power BI project, I compared 60 Saudi cities and asked which three a restaurant chain should investigate first. **Riyadh, Khobar and Hail** merit site-level feasibility work. Each leads a different type of market in at least two of three weighting scenarios.

**Case study (PDF)** · [English](reports/Saudi-Dining-Case-Study-EN-V2.pdf) · [التقرير بالعربية](reports/Saudi-Dining-Case-Study-AR-V2.pdf)

[View the three-page Power BI dashboard (PDF)](Saudi-Dining-Expansion.pdf) · [Review the scoring method](methodology.md) · [Explore the DAX](dax/measures.dax)

![Executive overview showing restaurant and café spending, growth and the three priorities](images/dashboard-1.png)

## Why these three?

| Market | What stands out | Wins | What to check before committing |
|---|---|---:|---|
| Riyadh · Established | SAR 20.02bn in spending, up SAR 1.16bn | 3/3 | Can a specific catchment support the rent and expected order volume? |
| Khobar · High spending | SAR 5,258 per resident over eight months | 2/3 | How much traffic comes from visitors? Compare repeat demand with Jazan. |
| Hail · Emerging | Growth of 11.21% added SAR 83.2m | 2/3 | Check off-peak sales and competitors near potential sites. |

Together these cities account for **41.91%** of restaurant and café point-of-sale spending in the 60 covered cities. Riyadh alone accounts for 87% of the trio's spending. Choosing three market profiles diversifies the questions to investigate, while spending remains concentrated.

## The trade-off behind Hail

Mahayel grew fastest among the eight candidates at **16.63%**, adding SAR 49.0m. Buraidah added the most among emerging candidates at **SAR 85.5m**, growing 9.12%. Hail came close to Buraidah in added spending, grew faster and had lower relative monthly variation than both cities during the comparison period.

| Emerging candidate | Growth | Added SAR m | Monthly CV ↓ | Balanced score |
|---|---:|---:|---:|---:|
| Hail | 11.21% | 83.2 | 10.29% | 73.73 |
| Al-Kharj | 8.12% | 41.6 | 9.71% | 70.68 |
| Mahayel | 16.63% | 49.0 | 12.40% | 69.66 |
| Buraidah | 9.12% | 85.5 | 11.14% | 68.14 |

**A change in priorities can change the winner.** Mahayel takes the lead when growth rate receives 60% of the weight. Hail leads under balanced and stability-focused weights. In the high-spending segment, stability puts Jazan just **0.17 points** ahead of Khobar. That narrow gap makes Jazan worth a second look.

![Market and demand analysis showing the shortlist, 2025 seasonality and demand stability](images/dashboard-2.png)

The table above uses January–August 2026 CV for scoring. The dashboard's historical diagnostic uses all of 2025 and repeats the calculation without March to examine seasonal sensitivity.

## How the shortlist works

1. **Compare like periods.** Match available months with the same months one year earlier. Separate growth in SAR from growth in percent.
2. **Rank 60 cities.** Score spending, percentage growth, added spending, spending per resident, dining share and stability on a common 0–100 rank scale.
3. **Shortlist eight.** Keep the top five plus any city in the top 15 that climbed at least 20 places. Count overlaps once.
4. **Compare peers.** Assign each candidate to one of three market profiles. Change the weights and count first-place finishes within each profile. Two or more wins qualify a city for feasibility review.

![Expansion strategy showing the eight-city scorecard and three weighting scenarios](images/dashboard-3.png)

## Check the results

| Coverage | Spending in 2026 | Change in SAR | YoY |
|---|---:|---:|---:|
| 60 covered cities | 54,874,896,000 | +1,900,797,000 | +3.59% |
| 8 shortlisted cities | 34,278,831,100 | +1,651,589,300 | +5.06% |
| 3 priorities | 22,998,968,100 | +1,319,541,700 | +6.09% |

Run `node verify.cjs` with Node.js 18 or later. The [check](verify.cjs) uses [city aggregates](data/cities.json) and [reported scenario scores](data/scenarios.json) to verify changes, shortlist membership, nine segment winners, spending totals and concentration. It runs offline. The [methodology](methodology.md) documents which inputs come from Power BI.

**Source and boundaries.** Saudi Central Bank (SAMA) point-of-sale data via [DataPulse](https://datapulseactive.com/data/open/), with a 2022 population baseline. The figures describe recorded restaurant and café spending across the covered cities. Brand sales, addressable share, competition, site costs and profitability require separate evidence. The report is a fixed-period portfolio case study. The repository contains aggregate outputs and selected measures, with the source files and local Power BI connections kept private.
