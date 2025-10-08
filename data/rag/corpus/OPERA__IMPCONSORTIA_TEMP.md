# OPERA.IMPCONSORTIA_TEMP

## Columns
- `IMPORT_STATUS` (VARCHAR2) **NOT NULL** – Import status of the record. It can be NEW (Default), UPLOADED, ERROR, WARNING or UNLISTED.
- `IMPORT_DATE` (DATE) **NOT NULL** – Import date of the record.
- `PROFILE_UPDATE_DATE` (DATE) – Date when Profile is updated.
- `NAME_ID` (NUMBER) – Name id of the profile to which this record is linked to.
- `IMPORT_CODE` (VARCHAR2) – Code generated while running the import  process.
- `IMPORT_MSG` (VARCHAR2) – Import message generated while running the import process.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `CONSORTIA_CODE` (VARCHAR2) **NOT NULL** – Consortia Code which is to be uploaded.
- `IATA_CODE` (VARCHAR2) **NOT NULL** – IATA Code for which consortia code is uploaded.

## Synonyms
- opera (weight 4.789999999999991)