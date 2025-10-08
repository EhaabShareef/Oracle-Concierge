# OPERA.MEMBERSHIP_UP_DN

## Columns
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Member internal code with which he/she is identified.
- `REPORT_ID` (NUMBER) **NOT NULL** – Internal seq no. of the report.
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record was inserted.
- `NAME_ID` (NUMBER) – Internal name id of the member processed.
- `ACTION_TO_DO` (NUMBER) – Action performed in the report internally used. It takes values (0,1,-1,2,-2).
- `ORDER_BY` (NUMBER) – Display seq. no.
- `DISPLAY_NAME` (VARCHAR2) – Display name of the member.
- `MEMBERSHIP_CARD_NO` (VARCHAR2) – Member Card no.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Type of record. Upgrades (UP), downgrade (DN) or renewal (RE).
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership type of the member.
- `OLD_MEMBERSHIP_LEVEL` (VARCHAR2) – Old membership level before upgrade or downgrade.
- `NEW_MEMBERSHIP_LEVEL` (VARCHAR2) – New membership level after upgrade or downgrade routine is run.
- `FIN_GRACE_PERIOD_INDICATOR` (VARCHAR2) – Final value of grace period indicator for the member after downgrade.
- `MEM_STATUS` (VARCHAR2) **NOT NULL** – Status of the record. like (NEW, ERROR). Initial value is  NEW.
- `EVAL_DATE` (DATE) – Date for which routine had run.
- `OLD_EXPIRATION_DATE` (DATE) – Old membership card expiration date before upgrade,downgrade or renewal.
- `NEW_EXPIRATION_DATE` (DATE) – New membership card expiration date after upgrade,downgrade or renewal.
- `EVAL_FROM_DATE` (DATE) – Period for which member transactions were evaluated. From date.
- `EVAL_TO_DATE` (DATE) – Period for which member transactions were evaluated. To date.
- `MEM_LOG` (VARCHAR2) – Shows log of how and what was evaluated for the member.
- `MEM_ERROR` (VARCHAR2) – Shows errors if any while processing for a member.
- `STAY_ACTUAL` (NUMBER) – Actual stay points earned by the member.
- `STAY_REQUIRED` (NUMBER) – Points required.
- `NIGHTS_ACTUAL` (NUMBER) – Actual night points earned by the member.
- `NIGHTS_REQUIRED` (NUMBER) – Points required.
- `STAY_REVENUE_REQUIRED` (NUMBER) – Points required.
- `FB_TRX_ACTUAL` (NUMBER) – Actual F and B Transaction points earned by the member.
- `FB_TRX_REQUIRED` (NUMBER) – Points required.
- `FB_COVER_ACTUAL` (NUMBER) – Actual cover points earned by the member.
- `FB_COVER_REQUIRED` (NUMBER) – Points required.
- `FB_REVENUE_ACTUAL` (NUMBER) – Actual F and B revenue points earned by the member.
- `FB_REVENUE_REQUIRED` (NUMBER) – Points required.
- `REVIEW_FLG` (VARCHAR2) – Flag to indicate that the member is currently under review.
- `MEMBERSHIP_STATUS` (VARCHAR2) – User defined field used by external system. Not used by OCIS upgrade,downgrade or renewal process.
- `INACTIVE_YN` (VARCHAR2) – Inactive indicator of the membership.Populated by external systems if any. Not used by OCIS upgrade,downgrade or renewal process.
- `RFM_SCORE_DTL_ID` (NUMBER) – Key to identify the record for RFM score.
- `GRACE_RENEWAL_FLG` (VARCHAR2) – Flag defining what type of grace was given. Valid values are MANUAL(default), AUTO_GRACE_LEVEL, AUTO_GRACE_POINTS.
- `MEMBERSHIP_TRX_ID` (NUMBER) – ID for membership transaction that was created for the tier.
- `CTR_CODE` (VARCHAR2) – Rule code that needs to be applied from Membership_custom_tier_rules.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `OLD_GRACE_PERIOD_INDICATOR` (VARCHAR2) – Old value of grace period indicator for the member before downgrade.
- `NEW_GRACE_PERIOD_INDICATOR` (VARCHAR2) – New value of grace period indicator for the member after downgrade.
- `FIN_MEMBERSHIP_LEVEL` (VARCHAR2) – Final membership level after upgrade or downgrade routine is run and report is viewed by the user.
- `STAY_REVENUE_ACTUAL` (NUMBER) – Actual revenue points earned by the member.

## Synonyms
- opera (weight 4.789999999999991)