# From point-of-sale records to a feasibility shortlist

[Case study](README.md) · [Measure definitions](dax/measures.dax) · [Verification script](verify.cjs)

## 1. Coverage and preparation

The unit of analysis is a city. The restaurant and café category is identified by `restaurants_cafes`. I used Power Query to shape monthly activity records, identify cities by geographic code, exclude aggregate geographies and avoid mixing category totals with their components. The national series stays separate. Amounts reported in thousands of SAR are multiplied by 1,000 for monetary totals.

For each city and activity, the model flags months outside the interval from Q1 − 1.5 × IQR to Q3 + 1.5 × IQR, where IQR = Q3 − Q1. I retained flagged months because unusual demand can be commercially meaningful. These flags support investigation and do not carry a separate scoring weight.

| Fact table | Reporting grain | Filters | Purpose |
|---|---|---|---|
| Fact_Monthly_Spending | City × activity × month | City, activity, date | Spending, growth, volatility |
| Fact_City_Totals | City × month | City, date | Denominator for dining share |
| Fact_Weekly_Transactions | City × activity × week | City, activity, date | Transaction count and ticket size |
| Fact_National | National × month | Date | Separate national benchmark |

Dim_City supplies city labels, the population baseline and manual segment assignments. Dim_Date supplies the Gregorian calendar. Dim_Activity identifies sectors. Dim_Scenario is disconnected, so choosing a scenario changes weights without removing transactions.

## 2. Comparisons and denominators

- **Matched months.** The prior-year measure takes available restaurant months in a single selected year, shifts them back 12 months with EDATE and applies them through TREATAS. The two ranking windows are explicitly January–August 2025 and January–August 2026. The 2025 growth input uses the corresponding 2024 months.
- **Growth.** Added SAR = current spending − prior spending. YoY = added SAR / prior spending. Group growth uses group totals. The eight-city growth premium is 5.06% − 3.59% = 1.47 percentage points. The eight are part of the 60 and were selected in part for growth, so this comparison cannot validate future performance.
- **Two different shares.** Dining share divides the city's restaurant and café spending by its own all-sector spending. Priority share divides dining spending in the three priorities by dining spending in the 60 covered cities.
- **Per resident.** Divide by the 2022 population baseline. Visitors can contribute to the numerator. Population changes and catchment boundaries can distort comparisons.
- **Weekly detail.** Average ticket = total weekly spending / total weekly transactions, with both series in thousands. This weights weeks by transaction volume. Purchases per resident uses transaction counts converted to individual units. Coverage is 35 weeks ending 3 January through 29 August 2026. Weekly and monthly endpoints differ.
- **Stability.** CV = population standard deviation of monthly spending / average monthly spending across observed months. Lower CV means less variation relative to the mean. The score uses January–August of the ranking year. The separate 2025 view compares full-year CV with CV excluding March. Ramadan largely coincided with March that year. The comparison cannot isolate a causal effect.
- **Seasonality.** A monthly index of 100 equals that city's 2025 monthly mean. An index of 73 means spending was 27% below that mean. The index does not compare market sizes.

## 3. Demand ranking

Rank each metric against all 60 cities. Descending order rewards higher values except for CV, which uses ascending order. Convert each component rank to points with `100 × (60 − rank) / 59`. This limits the influence of scale differences, at the cost of losing information about the size of each gap.

| Component | Relative weight |
|---|---:|
| Restaurant and café spending | 20 |
| YoY growth | 15 |
| Added SAR | 15 |
| Spending per resident | 15 |
| Restaurant and café share | 10 |
| Stability | 15 |

Divide the weighted sum by **90**, the sum of these relative weights. Rank the resulting scores in each eight-month window. A positive rank change means an improvement (previous rank minus current rank). Select the top five or a current top-15 city that gained at least 20 places. Mahayel qualified through both routes and appears once.

## 4. Within-segment comparison

The segment assignments reflect the business questions for this period. They are manual assumptions. The scoring inputs are the 0–100 component scores from the broad market comparison.

| Profile | Candidates | Primary metric | Secondary metric |
|---|---|---|---|
| Established | Riyadh, Jeddah | Spending | Added SAR |
| High spending | Khobar, Jazan | Spending per resident | Dining share |
| Emerging | Hail, Mahayel, Buraidah, Al-Kharj | Growth rate | Added SAR |

| Scenario | Primary | Secondary | Stability |
|---|---:|---:|---:|
| Balanced · established and high spending | 50% | 30% | 20% |
| Balanced · emerging | 40% | 30% | 30% |
| Primary Focus · all | 60% | 20% | 20% |
| Stability Focus · all | 30% | 30% | 40% |

For example, Hail's balanced score combines 40% of its growth-rate points, 30% of its added-spending points and 30% of its stability points. Comparing only within each profile preserves the one-city-per-profile strategy. The ranking rounds scores to two decimals. A joint first place would need a tie review. No first-place ties occurred.

| Scenario | Established | High spending | Emerging |
|---|---|---|---|
| Balanced | Riyadh (+4.07) | Khobar (+4.57) | Hail (+3.05) |
| Primary Focus | Riyadh (+4.07) | Khobar (+2.03) | Mahayel (+2.37) |
| Stability Focus | Riyadh (+6.44) | Jazan (+0.17) | Hail (+0.85) |

Parentheses show points ahead of the runner-up. Two or three wins indicate priority, one indicates an alternative, and zero means hold for this round. Wins describe sensitivity to three chosen weight sets. They cannot estimate success probability. Revisit the windows, assignments and weights before reusing the model.

## 5. Audit scope

**cities.json** contains one aggregate record per covered city. rank25 and rank26 are published demand ranks for each January–August window. sar25 and sar26 are dining totals in SAR. added is the difference in SAR. yoy, share and cv are percentage values for the 2026 window, and perResident is SAR. Khobar and Hail use their dashboard display names.

**scenarios.json** transcribes the eight rows of the Power BI strategy matrix to two decimals. **verify.cjs** starts from these scores and the aggregate ranks. It verifies the downstream calculations without rebuilding the original monthly records, rankings or score components. **dax/measures.dax** contains separate measure definitions for inspection in their original model context. It requires the model's columns, relationships and visual filter context.

**Next decision.** Obtain local competitor counts, site rents, expected ticket and order volume, staffing costs and contribution margins. Compare break-even orders per day with observed traffic at specific sites before making an investment decision.
