# OPERA.LANGUAGES

## Columns
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Stores the language code.
- `TRANSLATION_LANGUAGE_CODE` (VARCHAR2) – ISO Country code
- `LANGUAGE_DESC` (VARCHAR2) – Description for each language code.
- `NLS_LANGUAGE` (VARCHAR2) – NLS_DATE_LANGUAGE code, used in Reports
- `PREFERREDLANGUAGE` (VARCHAR2) – Preferred Language for Return Addresses. Used for Address Cleansing.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `PREFERRED_LANGUAGE_AD_V5` (VARCHAR2) – Preferred Language for Return Addresses. Used for Address Cleansing using AddressDoctor V5.
- `PREFERRED_SCRIPT_AD_V5` (VARCHAR2) – Character set used for the returned address. Used for Address Cleansing using AddressDoctor V5.
- `ENROLLMENT_ALT_YN` (VARCHAR2) – Indicates if this language is a valid Alternate Language for Enrollment / Lookup.
- `LOCALE` (VARCHAR2) – Specific geographic, political or cultural region (used in the OperaXMLP Java servlet for translation and formatting)
- `NATIVE_WRITING_SYSTEM` (VARCHAR2) – Type of characters that this language uses, i.e.: LATIN, ARABIC, CYRILLIC, CHINESE_CANTONESE or CHINESE_MANDARIN.

## Synonyms
- opera (weight 4.789999999999991)