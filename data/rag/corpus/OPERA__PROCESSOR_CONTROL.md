# OPERA.PROCESSOR_CONTROL

> Table used to communicate commands to the processors.

## Columns
- `THREAD` (NUMBER) **NOT NULL** – Unique instance ID of the process, when there can be multiple instances of the same process present.
- `ENABLED_YN` (VARCHAR2) **NOT NULL** – Whether the process is enabled to run or not.
- `SCHEMA` (VARCHAR2) **NOT NULL** – Oracle schema against which the process is being run.
- `COMMAND` (VARCHAR2) **NOT NULL** – Commands for the process to act upon.
- `STATE` (VARCHAR2) – Current state of the process.
- `MACHINE` (VARCHAR2) – Machine on which the process is running, if it is a host process.
- `COMMAND_DATE` (DATE) – Date and time when the command was modified last.
- `COMMAND_USER` (NUMBER) – Application user who modified the command last.
- `STATE_DATE` (DATE) – Date and time when the process state was changed last.
- `INSTANCE` (NUMBER) – Database instance to run the process (0 means any instance).
- `PROCESS` (VARCHAR2) **NOT NULL** – Name of the process.

## Synonyms
- opera (weight 4.789999999999991)