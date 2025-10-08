# OPERA.RATE_POSTING_RHYTHM

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code this record belongs to.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – The description of the posting rhythm.
- `BEGIN_DATE` (DATE) **NOT NULL** – The start date of the date interval when this record is valid.
- `END_DATE` (DATE) **NOT NULL** – The end date of the date interval when this record is valid.
- `PAID_NIGHTS` (NUMBER) **NOT NULL** – Number of paid nights.
- `FREE_NIGHTS` (NUMBER) **NOT NULL** – Number of nights allowed to be free.
- `REPEAT_WITHIN_STAY_YN` (VARCHAR2) – Allow more than a single redemption of an Advanced Rate Code Posting Rhythm offer during the entire Stay.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CODE` (VARCHAR2) **NOT NULL** – Code that is used to identify the Posting Rhythm.
- `REPEAT_WITH_RATE_SEGMENT_YN` (VARCHAR2) – Allow more than a single redemption of an Advanced Rate Code Posting Rhythm offer within a specific sell segment within the entire Reservation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_POSTING_RHYTHM.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RATE_POSTING_RHYTHM.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)