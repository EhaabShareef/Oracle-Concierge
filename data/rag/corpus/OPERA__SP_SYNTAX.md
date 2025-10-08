# OPERA.SP_SYNTAX

## Columns
- `SYNTAX_ID` (NUMBER) **NOT NULL** – Primary Key. System Generated. Gets value from sequence no. SP_SYNTAX_ID.
- `SYNTAX_MEANING` (VARCHAR2) – Explanation of the Syntax Value
- `SYNTAX` (VARCHAR2) **NOT NULL** – Actual Syntax value
- `COMMENTS` (VARCHAR2) – Internal Field used to store indication of what that field belongs to etc. with keywords required for query in the form.
- `SYNTAX_TYPE` (VARCHAR2) **NOT NULL** – Types of Syntax: 1. FIELD - Form fields of PROFILE and RESERVATION  2. OPERATORS  - <,>,>=,.....etc.  3. BUILT - Functions, Procedures calls.    4. EXAMPLE - Examples of how to use the builtins,operators.

## Synonyms
- opera (weight 4.789999999999991)