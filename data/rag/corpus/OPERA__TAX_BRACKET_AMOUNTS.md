# OPERA.TAX_BRACKET_AMOUNTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property for which this Tax Bracket applies.
- `BRACKET_START` (NUMBER) – Bracket Start amount for this tax. If the net amount falls within the Bracket Start and End amount, the tax defined is applied as the tax amount.
- `BRACKET_END` (NUMBER) – Bracket End amount for this tax. If the net amount falls within the Bracket Start and End amount, the tax defined is applied as the tax amount.
- `TAX_AMOUNT` (NUMBER) – Tax amount which should be applied.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default
- `BRACKET_PERC` (NUMBER) **NOT NULL** – Tax Percentage for which this Tax Bracket applies.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TAX_BRACKET_AMOUNTS.RESORT **constraint** OPERA.TAX_BRACKET_PERC.RESORT (confidence 0.9)
- OPERA.TAX_BRACKET_AMOUNTS.BRACKET_PERC **constraint** OPERA.TAX_BRACKET_PERC.BRACKET_PERC (confidence 0.9)