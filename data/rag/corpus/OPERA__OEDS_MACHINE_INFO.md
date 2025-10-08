# OPERA.OEDS_MACHINE_INFO

> This table is use to store OEDS machine details.

## Columns
- `MACHINE_IP` (VARCHAR2) **NOT NULL** – Stores the IP address of the machine where OEDS is installed.
- `OS_VERSION` (VARCHAR2) **NOT NULL** – Stores the Operating System version of the machine.
- `NET_VERSION` (VARCHAR2) – Stores the .Net framework version installed on the machine.
- `OEDS_INSTALLED_YN` (VARCHAR2) – Indicate if OEDS is installed on this machine.
- `OEDS_VERSION` (VARCHAR2) – Stores the installed OEDS version.
- `OEDS_LAST_INSTALL_DATE` (DATE) – Stores the timestamp when OEDS was last installed.
- `OEDS_LAST_UNINSTALL_DATE` (DATE) – Stores the timestamp when OEDS was last un-installed.
- `MACHINE_DETAILS` (VARCHAR2) **NOT NULL** – Stores details about the machine.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `MACHINE_NAME` (VARCHAR2) **NOT NULL** – Stores the machine hostname where OEDS is installed.

## Synonyms
- opera (weight 4.789999999999991)