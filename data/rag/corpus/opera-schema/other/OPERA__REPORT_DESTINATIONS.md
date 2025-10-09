# OPERA.REPORT_DESTINATIONS

## Columns
- `REPORT_ID` (VARCHAR2) **NOT NULL**
- `DESTSEQ` (NUMBER) **NOT NULL**
- `DESTTYPE` (VARCHAR2) **NOT NULL**
- `DESTNAME` (VARCHAR2)
- `DESTURL` (VARCHAR2)
- `COPIES` (NUMBER)
- `FORMAT` (VARCHAR2)
- `DELIVERY_TYPE` (VARCHAR2)
- `SUBJECT` (VARCHAR2)
- `BODY_TEXT` (VARCHAR2)
- `DELIVERY_RESORT` (VARCHAR2)
- `PROCESSED_YN` (VARCHAR2)
- `FROM_EMAIL` (VARCHAR2) – From E-Mail Address.
- `WATERMARK_MODE` (VARCHAR2) – Watermark for PDF files: [S]imple Watermark, [E]nhanced Watermark, [N]o Watermark; NULL = for report groups it means "No Watermark", for reports it means "use group setting".
- `WATERMARK_TEXT` (VARCHAR2) – Watermark Text.
- `WATERMARK_XPOS` (NUMBER) – X position of watermark on page starting in lower left corner.
- `WATERMARK_YPOS` (NUMBER) – Y position of watermark on page starting in lower left corner.
- `WATERMARK_ANGLE` (NUMBER) – Watermark angle in degrees.
- `WATERMARK_COLOR_R` (NUMBER) – Watermark color (red), value ranges from 0.0 to 1.0 ( Java API values )
- `WATERMARK_COLOR_G` (NUMBER) – Watermark color (green), value ranges from 0.0 to 1.0 ( Java API values )
- `WATERMARK_COLOR_B` (NUMBER) – Watermark color (blue), value ranges from 0.0 to 1.0 ( Java API values )
- `WATERMARK_FONT` (VARCHAR2) – Watermark font name.
- `WATERMARK_FONT_SIZE` (NUMBER) – Watermark font size.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `ATTACHMENT_NAME` (VARCHAR2) – The email attachment name used for attaching a generated report output to an email.

## Synonyms
- opera (weight 4.789999999999991)