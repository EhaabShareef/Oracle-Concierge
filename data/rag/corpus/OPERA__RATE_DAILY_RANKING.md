# OPERA.RATE_DAILY_RANKING

## Columns
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code.
- `BOOKING_BEGIN_DATE` (DATE) **NOT NULL** – Begin date of the stay period that this rank applies to this rate code.
- `BOOKING_END_DATE` (DATE) **NOT NULL** – End date of the stay period that this rank applies to this rate code.
- `RANK_VALUE` (NUMBER) – Stores the Rank Value, Integer between 1 and 10.
- `RANK_ADJUSTMENT_FACTOR` (NUMBER) – Any number between -10 and +10. This adjustment factor will be applied to the daily ranking value of table RESORT_DAY_TYPE_DATES for the stay date to determine the Rate code rank value.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `RATE_DAILY_RANKING_ID` (NUMBER) **NOT NULL** – Synthetic Key based on sequence RATE_DAILY_RANKING_SEQNO.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_DAILY_RANKING.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RATE_DAILY_RANKING.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)