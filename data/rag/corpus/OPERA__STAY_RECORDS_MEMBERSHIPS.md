# OPERA.STAY_RECORDS_MEMBERSHIPS

> This table stores Reservation Stay Records membership informations which have been uploaded from different properties to OIS.

## Columns
- `STAY_RECORD_ID` (NUMBER) **NOT NULL** – Internal Sequence.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership Type.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Type of record. if it is regural stay or projected.
- `MEMBERSHIP_NUMBER` (VARCHAR2) **NOT NULL** – Membership Number.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership Level
- `NAME_ID` (NUMBER) – Link to name id.
- `NAME_ROLE` (VARCHAR2) – Role of the name if it is guest, Travel agent, contact etc.
- `TOTAL_POINTS` (NUMBER) – total award points.
- `TOTAL_BASE_POINTS` (NUMBER) – total base points.
- `TOTAL_BONUS_POINTS` (NUMBER) – total bonus points.
- `TOTAL_MISC_POINTS` (NUMBER) – total misc points.
- `MEMBERSHIP_BASE_STAY` (NUMBER) – Tier base stay points.
- `MEMBERSHIP_BASE_NIGHTS` (NUMBER) – Tier base night points.
- `MEMBERSHIP_BASE_REVENUE` (NUMBER) – Tier base revenue points.
- `MEMBERSHIP_BONUS_STAY` (NUMBER) – Tier bonus stay points.
- `MEMBERSHIP_BONUS_NIGHTS` (NUMBER) – Tier bonus night points.
- `MEMBERSHIP_BONUS_REVENUE` (NUMBER) – Tier bonus revenue points.
- `POINTS_COST` (NUMBER) – total cost of the points.
- `POINTS_COMPUTED_DATE` (DATE) – date when points were computed.
- `PROMOTION_CODE2` (VARCHAR2) – promotion code assigned on reservation.
- `PROMOTION_CODE3` (VARCHAR2) – promotion code assigned on reservation.
- `POPULATION_METHOD` (VARCHAR2) – indicates if the record is auto (a), prompt(p) or manual (m)
- `VALID_YN` (VARCHAR2) – Indicates Record is valid or not.
- `POINTS_ELIGIBLE_YN` (VARCHAR2) – Value 'N' indicate that points will not be given for this membership. Any other value including null will be read as yes for points.
- `PROCESSING_MESSAGE` (VARCHAR2) – Processing_message.
- `ERROR_MESSAGE` (VARCHAR2) – Error  message.
- `REPORT_ID` (NUMBER) – Link to MEMBERSHIP_UP_DN table.
- `CTR_MEMBERSHIP_LEVEL` (VARCHAR2) – Custom Tier Rule Membership Level.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `CTR_CODE` (VARCHAR2) – Rule code that needs to be applied from Membership_custom_tier_rules.
- `MEMBERSHIP_ID` (NUMBER) – Link to MEMBERSHIPS table.
- `PROMOTION_CODE1` (VARCHAR2) – promotion code assigned on reservation.
- `CTR_PROCESS_STATUS` (VARCHAR2) – Indicates the CTR processing status of this record. Valid values are OFF, READY and EVALUATED, PROCESSING, COMPLETE.  Null value is OFF.

## Synonyms
- opera (weight 4.789999999999991)