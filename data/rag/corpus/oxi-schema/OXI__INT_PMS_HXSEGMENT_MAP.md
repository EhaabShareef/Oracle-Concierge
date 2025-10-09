# OXI.INT_PMS_HXSEGMENT_MAP

## Columns
- `SEGMENTNAME` (VARCHAR2)
- `SEGFIELD` (VARCHAR2)
- `PMSDATAELEMENT` (VARCHAR2)
- `FIELDPOSITION` (NUMBER)
- `FIELDLENGTH` (NUMBER)
- `DATATYPE` (VARCHAR2)
- `FIELDDATA` (VARCHAR2)
- `ORDERBY` (NUMBER)
- `CONVERSION_REQUIRED` (VARCHAR2)
- `CONVERSION_CODE` (VARCHAR2)
- `CONVERSION` (VARCHAR2)
- `VALUEUSAGE` (VARCHAR2)
- `MULTIPLE_VALUES` (CHAR) – Whether we will recieve multiple values in each data element. (Y/N)
- `MAX_VALUES` (NUMBER) – maximum number of values to be processed from the string of multiple values received in each data element.
- `VALUE_DELIMITER` (VARCHAR2) – value delimiter in the string of data received in each data element.
- `PAD_YN` (CHAR) – should we pad the field or not.(Y/N)
- `PAD_CHAR` (CHAR) – padding character to be used if the pad_yn is set to Y
- `DEFAULT_VALUE_WHEN_NULL` (VARCHAR2) – Default value to use when opera value is null

## Synonyms
- opera (weight 4.789999999999991)