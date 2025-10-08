# OPERA.INSTALLED_APP_LOG

## Columns
- `INSERT_DATE` (DATE) – The date the record was created
- `EPATCHLEVEL` (VARCHAR2) – E-Patch Level Version
- `CLIENT` (VARCHAR2) – Client/Terminal Information
- `NEXT_VERSION` (VARCHAR2) – Specifies the next OPERA version a site can upgrade to.
- `NEXT_VERSION2` (VARCHAR2) – Specifies the next next OPERA Service Pack-Version a site can upgrade to.
- `PRE_RELEASE_DATE` (DATE) – Specifies Creation(Release) date of Pre-Release Wizard(Version).
- `HF_BUNDLE_DATE` (DATE) – Specifies Hotfix Bundle Date.
- `PRIOR_VERSION` (VARCHAR2) – Previous OPERA version prior to this upgrade.
- `PRIOR_EPATCHLEVEL` (VARCHAR2) – Previous OPERA interiam patch level prior to this upgrade.
- `VERSION` (VARCHAR2) **NOT NULL** – Version Number
- `INSTALLED_DATE` (DATE) – Installation Date
- `APPLICATION` (VARCHAR2) **NOT NULL** – Application name: OPERA PMS, OPERA SC, etc.

## Synonyms
- opera (weight 4.789999999999991)