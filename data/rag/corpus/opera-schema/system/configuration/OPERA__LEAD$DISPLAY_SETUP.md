# OPERA.LEAD$DISPLAY_SETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code
- `LEAD_STATUS` (VARCHAR2) **NOT NULL** – Lead Status
- `CONTACT_YN` (VARCHAR2) – Display Contact Information
- `BUSBLOCK_YN` (VARCHAR2) – Display Business Block Information
- `ROOMNIGHTS_YN` (VARCHAR2) – Display Total RoomNights
- `ROOMGRID_YN` (VARCHAR2) – Display RoomGrid
- `MEETINGAGENDA_YN` (VARCHAR2) – Display Meeting Agenda Details
- `BUSBLOCK_NOTES_YN` (VARCHAR2) – Display Business Block Notes
- `LEAD_NOTES_YN` (VARCHAR2) – Display Lead Notes
- `LEAD_NOTE_TYPES` (VARCHAR2) – Lead Note Type to be displayed
- `RESPOND_YN` (VARCHAR2) – Display the Repond By
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `AGENT_YN` (VARCHAR2) – Display Travel Agent Information.
- `AGENT_CONTACT_YN` (VARCHAR2) – Display Travel Agent Contact Information.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `ACCOUNT_YN` (VARCHAR2) – Display Account Information.
- `LEAD_TYPE` (VARCHAR2) **NOT NULL** – Defines lead exchange method configuration, possible values: DATA or OTHER.
- `BUSBLOCK_NOTE_TYPES` (VARCHAR2) – Business Block Notes Types to be displayed
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LEAD$DISPLAY_SETUP.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)