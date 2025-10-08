# OPERA.PLANT_ITEMS_ATTACHMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PLANT_ITEM_CODE` (VARCHAR2) **NOT NULL** – Plant asset code from PLANT_ITEMS table
- `ATTACHMENT_PATH` (VARCHAR2) – Code of the Plant Asset
- `ADDITIONAL_INFO` (VARCHAR2) – Additional Information about the plant asset
- `APPLICATION_TO_OPEN` (VARCHAR2) – Application Used to open the attached files to the plant asset record.For Ex: winword.exe	 if the attached file is a word document.             notepad.exe	 if the given file is a notepad document.
- `ATTACHMENT_NAME` (VARCHAR2) **NOT NULL** – File Name attached to this record which has info has plant assetFor Ex: User Manual given by Manufactururer, Warranty Card info...

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PLANT_ITEMS_ATTACHMENTS.RESORT **constraint** OPERA.PLANT_ITEMS.RESORT (confidence 0.9)
- OPERA.PLANT_ITEMS_ATTACHMENTS.PLANT_ITEM_CODE **constraint** OPERA.PLANT_ITEMS.PLANT_ITEM_CODE (confidence 0.9)