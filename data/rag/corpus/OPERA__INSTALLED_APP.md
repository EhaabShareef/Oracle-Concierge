# OPERA.INSTALLED_APP

## Columns
- `APPLICATION` (VARCHAR2) **NOT NULL** – Application for which license
- `VERSION` (VARCHAR2) **NOT NULL** – Version of the database
- `CONFIGURATION` (VARCHAR2) – Internal
- `APP_TYPE` (VARCHAR2) – Type of the application
- `EPATCHLEVEL` (VARCHAR2) – E-Patch Level Version
- `NEXT_VERSION2` (VARCHAR2) – Specifies the next next OPERA Service Pack-Version a site can upgrade to.
- `PRE_RELEASE_DATE` (DATE) – Specifies Creation(Release) date of Pre-Release Wizard(Version).
- `HF_BUNDLE_DATE` (DATE) – Specifies Hotfix Bundle Date.
- `PRIOR_VERSION` (VARCHAR2) – Previous OPERA version prior to this upgrade.
- `PRIOR_EPATCHLEVEL` (VARCHAR2) – Previous OPERA interiam patch level prior to this upgrade.
- `INSTALLED_DATE` (DATE) – Date the application was installed
- `NEXT_VERSION` (VARCHAR2) – Specifies the next OPERA version a site can upgrade to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INSTALLED_APP_LICENSES.APPLICATION **constraint** OPERA.INSTALLED_APP.APPLICATION (confidence 0.9)