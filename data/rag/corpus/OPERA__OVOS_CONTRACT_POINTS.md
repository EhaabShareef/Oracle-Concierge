# OPERA.OVOS_CONTRACT_POINTS

## Columns
- `DAY5` (VARCHAR2) – Day the rotation setup applies. (Thursday)
- `ID` (NUMBER) **NOT NULL** – Primary Key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) – Contract ID.
- `POINT_TYPE` (VARCHAR2) **NOT NULL** – Points Type. R=points per 1$revenue, S=Points per stay, N=Points per Night, C=Rate Code_pounts, F=Flat Stay Adjustment, A=Flat Night Adjustment.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin Date.
- `END_DATE` (DATE) – End Date.
- `RATE_CODE` (VARCHAR2) – Rate code.
- `POINTS` (NUMBER) **NOT NULL** – Rotation Points.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `RATE_MULTIPLIER` (NUMBER) – Rate Multiplier used to calculate owner's average points.
- `DAY1` (VARCHAR2) – Day the rotation setup applies.  (Sunday)
- `DAY2` (VARCHAR2) – Day the rotation setup applies. (Monday)
- `DAY3` (VARCHAR2) – Day the rotation setup applies. (Tuesday)
- `DAY4` (VARCHAR2) – Day the rotation setup applies. (Wednesday)
- `DAY7` (VARCHAR2) – Day the rotation setup applies. (Saturday)
- `REFERRAL_YN` (VARCHAR2) – Rotation Rule to be configured for referral flag ?
- `DAY6` (VARCHAR2) – Day the rotation setup applies. (Friday)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_ROTATION_RATE_CODES.ID **constraint** OPERA.OVOS_CONTRACT_POINTS.ID (confidence 0.9)