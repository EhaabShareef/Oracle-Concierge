# OPERA.RMON_PARAMETERS

## Columns
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Name of the remote monitor parameter.
- `PARAMETER_PRIORITY` (VARCHAR2) – Priority of the parameter.
- `PARAMETER_DISPLAY` (VARCHAR2) **NOT NULL** – Parameter display of the remote parameter.
- `PARAMETER_VALUE` (VARCHAR2) – Value of the parameter.
- `PARAMETER_VALUE_FROM` (NUMBER) – Parameter range from.
- `PARAMETER_VALUE_TO` (NUMBER) – Parameter to range.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert User.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User.

## Synonyms
- opera (weight 4.789999999999991)