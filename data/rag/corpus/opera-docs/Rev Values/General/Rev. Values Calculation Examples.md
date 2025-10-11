# Rev. Values Calculation Examples

**Topic**: Rev Values
**Category**: General
**Source**: Rev Values\General\Rev. Values Calculation Examples.md
**Generated**: 2025-10-09T10:55:26.267Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rev Values

---

## Documentation Content

# Rev. Values Calculation Examples

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/Rev_Values_Calculation_Examples.htm

---

## Summary
Provide a concise 2–5 sentence summary of the topic here.

## Behavior
List the key behaviors, constraints, or side effects.

## Navigation
Document the in-app path.

## Dependencies
List feature flags, modes, licenses, or permissions.

## Keywords
Add short, comma-separated terms.

## Notes
Add caveats, rollout tips, and warnings.

---

## Extracted Text (for reference)
Rev. Values Calculation Examples

The following are examples for the Rev. Values options in the report parameters for "Contract Merge based on REP_CONT_MERGE.DOC with REP_CONT_MERGE.FMX; BI Publisher Contract Merge based on SAMPLE_CONT_MERGE.RTF with REP_CONT_MERGE.FMX."

In the example, the Rate Code attached to the business block has the following configuration:

 - Rate Amount in Rate Details = 50.00 (trx code 1000)

 - Package Element BFST is 12.00 INCLUDED in the rate (trx code 2200)

 - Package Element GOLF is 75.00 EXCLUDED in the rate (trx code 5000)

 - Room has an EXCLUDED 10% generate (trx code 8310)

 - Breakfast Package has an INCLUDED 10% generate (trx code 8000)

 - Golf Package has an INCLUDED 20% generate (trx code 8200)

The following tables show how this configuration example would be calculated for each type of revenue value selected. The color codes indicate Net and Gross calculations and which Transaction Code configuration affects the Net and Gross Rate. Net = Orange and Gross = Green.
Occ1 Net Rate = 48.91

Trx Code

Description

Amount

1000

 Room Charge

38.00

2200

 Package Breakfast Included

10.91

5000

 Package Golf Excluded

62.50

8310

 Generate on Room – Excluded at 10%

3.80

8000

 Generate on Breakfast – Included at 10%

1.09

8200

 Generate on Golf – Included at 20%

12.50

 

 

48.91

Occ1 Gross Rate = 53.80

Trx Code

Description

Amount

1000

 Room Charge

38.00

2200

 Package Breakfast Included

10.91

5000

 Package Golf Excluded

62.50

8310

 Generate on Room – Excluded at 10%

3.80

8000

 Generate on Breakfast – Included at 10%

1.09

8200

 Generate on Golf – Included at 20%

12.50

 

 

53.80

Occ2 Net Rate = 47.82

Trx Code

Description

Amount

1000

 Room Charge

26.00

2200

 Package Breakfast Included

21.82

5000

 Package Golf Excluded

125.00

8310

 Generate on Room – Excluded at 10%

2.60

8000

 Generate on Breakfast – Included at 10%

2.18

8200

 Generate on Golf – Included at 20%

25.00

 

 

47.82

Occ2 Gross Rate = 52.60

Trx Code

Description

Amount

1000

 Room Charge

26.00

2200

 Package Breakfast Included

21.82

5000

 Package Golf Excluded

125.00

8310

 Generate on Room – Excluded at 10%

2.60

8000

 Generate on Breakfast – Included at 10%

2.18

8200

 Generate on Golf – Included at 20%

25.00

 

 

52.60

Occ3 Net Rate = 46.73

Trx Code

Description

Amount

1000

 Room Charge

14.00

2200

 Package Breakfast Included

32.73

5000

 Package Golf Excluded

187.50

8310

 Generate on Room – Excluded at 10%

1.40

8000

 Generate on Breakfast – Included at 10%

3.27

8200

 Generate on Golf – Included at 20%

37.50

 

 

46.73

Occ3 Gross Rate = 51.40

Trx Code

Description

Amount

1000

 Room Charge

14.00

2200

 Package Breakfast Included

32.73

5000

 Package Golf Excluded

187.50

8310

 Generate on Room – Excluded at 10%

1.40

8000

 Generate on Breakfast – Included at 10%

3.27

8200

 Generate on Golf – Included at 20%

37.50

 

 

51.40

Occ4 Net Rate = 45.64

Trx Code

Description

Amount

1000

 Room Charge

2.00

2200

 Package Breakfast Included

43.64

5000

 Package Golf Excluded

250.00

8310

 Generate on Room – Excluded at 10%

.20

8000

 Generate on Breakfast – Included at 10%

4.36

8200

 Generate on Golf – Included at 20%

50.00

 

 

45.64

Occ4 Gross Rate = 50.20

Trx Code

Description

Amount

1000

 Room Charge

2.00

2200

 Package Breakfast Included

43.64

5000

 Package Golf Excluded

250.00

8310

 Generate on Room – Excluded at 10%

.20

8000

 Generate on Breakfast – Included at 10%

4.36

8200

 Generate on Golf – Included at 20%

50.00

 

 

50.20
