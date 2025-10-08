# OPERA.ORMS_SYSTEM_PARAMETERS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `MAX_LOS` (NUMBER) – Maximum Length of Stay calculated during ORMS activation.
- `HURDLE_STEPS` (NUMBER) – Number of hurdle steps defined.
- `AUTO_APPLY_YN` (VARCHAR2) **NOT NULL** – Identifies if ORMS need to push Hurdles to OPERA.
- `ALLOTMENT_CLASS_TYPE` (VARCHAR2) – User configured block class type, such as MC for market code, SG for source group, BT for Block Type etc...
- `NEXT_FULLRUN_DATE` (DATE) – Optimiser service is storing this value to remember what is the next run date for ORMS related nightly process.
- `REF_ROOM_CATEGORY` (VARCHAR2) – This room category is used by system for reference purpose whenever  Rate Amounts needs to be calculated.
- `OPTIMIZER_INTERVAL` (NUMBER) – Interval to wake up optimizer for the next run to optimize the hurdles and oversells.
- `BOOKING_CLASS_TYPE` (VARCHAR2) – User configured booking class type, such as MC (Market Code), MG (Market Code), SC (Source Code) , SG (Source Group), CC (Channel Code).
- `ORMS_CRO` (VARCHAR2) – When ORMS is installed in ORS environment please enter CRO code ORMS UI needs to initialize with.
- `LOS_OPTIMIZATION` (VARCHAR2) **NOT NULL** – When active system will do Length of Stay Optimization else stay date optimization.
- `CEILING_ADJUSTMENT` (VARCHAR2) **NOT NULL** – When active ORMS calculates Hurdle ceiling adjustment based on historical RevPAR for economy analysis.
- `DAILY_RATE_CODE` (VARCHAR2) – Daily Rate Code populated by ORMS system to OPERA System.
- `EVENTS_IMPACT` (VARCHAR2) – This flag identifies that system needs to calculate impact of the events or not. Setting it to N or Null still consider event dates in history calculation but doesn't count impact separately.
- `MAX_FUTURE_DAYS` (NUMBER) – Maximum Future Days.
- `MAX_HISTORY_DAYS` (NUMBER) – Maximum History Days.
- `NEXT_SEASONS_CHECK_DATE` (DATE) – Next date to perform the check to verify if unconfigured seasons exist for current and future years.
- `CALENDAR_DEFAULT_DAYS` (NUMBER) – Defines the number of days that will be selected by default in ORMS screens.
- `LOS_HURDLES_TO_SEND` (NUMBER) – LOS hurdles to send to PMS when ORMS Optimization is off and Prevailing Rates functionality is off.
- `AUTO_APPLY_OB_YN` (VARCHAR2) – When enabled ORMS will start pushing the overbooking values into PMS. Default is N.
- `CONFIG_STATUS` (VARCHAR2) – Configuration State system is currently in. Possible values INACTIVE/INITIAL/ACTIVE/VERIFIED/RUNNING
- `IGNORE_HURDLE_CEILING_YN` (VARCHAR2) – When enabled, the hurdle ceiling will continue to be calculated and displayed, however the hurdle step calculation will not be limited by the ceiling.

## Synonyms
- opera (weight 4.789999999999991)