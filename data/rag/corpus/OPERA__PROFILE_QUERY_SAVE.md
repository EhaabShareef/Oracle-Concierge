# OPERA.PROFILE_QUERY_SAVE

## Columns
- `QUERY_ID` (NUMBER) **NOT NULL** – Internal id of the query. It also servers as the primary key.
- `QUERY_CODE` (VARCHAR2) – Name or code for the query.
- `SHORT_DESCRIPTION` (VARCHAR2) – Short description for the query.
- `TO_SUBSCRIBE` (VARCHAR2) – Databases to which profile is to be subscribed to.
- `FROM_DATABASE_LST` (VARCHAR2) – Databases for which profile is subscribed to.
- `FROM_COUNTRY_LST` (VARCHAR2) – Country of the property profiles is subscribed to.
- `FROM_TERRITORY_LST` (VARCHAR2) – Territory of the property to which profile is subscribed to.
- `NAME_TYPE` (VARCHAR2) – Profile Type.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership Type.
- `MEMBERSHIP_LEVEL_LST` (VARCHAR2) – List of membership levels for the membership type.
- `NATIONALITY_LST` (VARCHAR2) – List of nationalities to which profile could belong to.
- `VIP_STATUS_LST` (VARCHAR2) – VIP status list.
- `RESTRICTED` (VARCHAR2) – Restricted profiles.
- `KEYWORD_TYPE` (VARCHAR2) – Name keyword type.
- `KEYWORD` (VARCHAR2) – Name keyword.
- `GUEST_LANGUAGE_LST` (VARCHAR2) – List of guest Languages.
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the created.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date when record was last updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Use who last updated the record.
- `TO_STAY_DATE` (DATE) – To date range from for arrival or departure date on stay record.
- `ROOM_LABEL_LST` (VARCHAR2) – List of room labels on stay records.
- `STAY_RESORT_LST` (VARCHAR2) – List of properties on stay record.
- `STAY_CHAIN_LST` (VARCHAR2) – List of chain code which will determine properties on stay record.
- `TOTAL_REVENUE` (NUMBER) – Sum of total revenue on stay records for the time period.
- `TOTAL_ROOM_REVENUE` (NUMBER) – Sum of room revenue on stay records for the time period.
- `TOTAL_NIGHTS` (NUMBER) – Sum of nights on stay records for the time period.
- `TOTAL_STAYS` (NUMBER) – Sum of total number of stays on stay records for the time period.
- `MIN_NO_STAY_RESORTS` (NUMBER) – Minimum number of different resorts profile has stayed for the time period.
- `LAST_RUN_DATE` (DATE) – Last server date time when the query was run.
- `TOP_BASED_ON` (VARCHAR2) – What is the top filter based on (e.g. total revenue, or number of nights).
- `EXCLUDE_STAY` (VARCHAR2) – Exclude the from and to stay period.
- `REVENUE_TYPE` (VARCHAR2) – Membership Revenue Type.
- `TOTAL_REV_TYPE_AMT` (NUMBER) – Total amount of Membership Revenue Type.
- `REPORT_ID` (NUMBER) – Membership TSC Report Id.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `CREDIT_RATING` (VARCHAR2) – Profile credit rating.
- `TOP_NUMBER` (NUMBER) – Number of top records (for the Top filter).
- `FROM_STAY_DATE` (DATE) – From date range from for arrival or departure date on stay record.
- `INCLUDE_INACTIVE_PROFILES` (VARCHAR2) – Include inactive profiles also. Inactive profiles are profiles which are marked as N on active_yn flag.
- `CUSTOM_FILTER` (VARCHAR2) – User defined custom sql filter. It is to be used by users who know SQL. Basic purpose is that user who know sql should not have to come to development for small changes in the filter.

## Synonyms
- opera (weight 4.789999999999991)