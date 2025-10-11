# Mapping Table between ORS, XML message and V6 PMS for BLOCKS

**Topic**: Mapping Table
**Category**: Data Exchange
**Source**: Mapping Table\Data Exchange\Mapping Table between ORS, XML message and V6 PMS for BLOCKS.md
**Generated**: 2025-10-09T10:55:21.526Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Mapping Table

---

## Documentation Content

# Mapping Table between ORS, XML message and V6 PMS for BLOCKS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/mapping_table_between_ors_xml_message_and_v6_pms_for_blocks.htm

---

## Summary
Provide a concise 2–5 sentence summary of the topic here.

## Behavior
List the key behaviors, constraints, or side effects.

## Navigation
Document the in-app path.

## Dependencies
List feature flags, modes, licenses, or permissions.

## Keywords
Add short, comma-separated terms.

## Notes
Add caveats, rollout tips, and warnings.

---

## Extracted Text (for reference)
Mapping Table between ORS, XML message and V6 PMS for BLOCKS

If (ORS Field Label) column below is blank, either this value is internally populated and there is no actual field on the block screen in ORS to view this value, or the value is populated from a field from a different table other than the block tables.

ORS Field Label

ORS Table and Column

XML Tag

V6 DBF

V6 Field

Comment

F_DESCRIPTION

ALLOTMENT_HEADER. DESCRIPTION

InventoryBlockName

BLOCK

FULLNAME

 

F_BEGIN_DATE

ALLOTMENT_HEADER. BEGIN_DATE

startTime

BLOCK

STARTDATE

 

NIGHTS

 

numberOfTimeUnits

BLOCK

NIGHTS

This is an internal field. The number of nights is calculated  from the start date and end date of the block

F_END_DATE

ALLOTMENT_HEADER. END_DATE

 

BLOCK

ENDATE

This is calculated from the start date and number of days in the block

F_ALLOTMENT_CODE

ALLOTMENT_HEADER. ALLOTMENT_CODE

inventoryBlockGroupingCode

BLOCK

ALOTM

Can only be 10 characters

F_BOOKING_STATUS

 

inventoryBlockStatusType

BLOCK

STATUS

This is a combination of INITIAL/FORCEINITIAL/ACTIVEELASTIC/NONELASTIC- >INITIAL/ACTIVE

F_GUARANTEE_CODE

 

 

BLOCK

RESTYPE

CRS_LOCKED=T FOR ALL TENTATIVE BLOCKS.CRS_LOCKED=F FOR ALL DEFINITIVE BLOCKS

F_RATE_CODE

ALLOTMENT_HEADER. RATE_CODE

RatePlanCodes

BLOCK

RATECODE

 

F_INV_CUTOFF_DATE

ALLOTMENT_HEADER. INV_CUTOFF_DATE

MfCutoffDate

BLOCK

CUTDATE

 

F_INV_CUTOFF_DAYS

ALLOTMENT_HEADER. INV_CUTOFF_DAYS

MfCutoffDays

BLOCK

CUTDAYS

 

F_MARKET_CODE

ALLOTMENT_HEADER. MARKET_CODE

MfMarketCode

BLOCK

MARKET

 

F_SOURCE

ALLOTMENT_HEADER. SOURCE

MfSourceCode

BLOCK

SCODE

 

F_CHANNEL

ALLOTMENT_HEADER. CHANNEL

mfChannelCode

BLOCK

CHANNEL

 

ELASTIC

ALLOTMENT_HEADER. ELASTIC

MfBlockType

BLOCK

ELASTIC

 

 

ALLOTMENT_HEADER.INSERT_DATE

createdDate

BLOCK

CREATED

Takes PMS system date

BUSINESS_BLOCK_ID

 

MfAllotmentId

BLOCK

CRS_SRPID

Once ORS delivers the block the details are only delivered once the crs_srpid is populated

F_ALLOTMENT_CODE

ALLOTMENT_HEADER.ALLOTMENT_CODE

InventoryBlockGroupingCode

GALLOTT

ALTDESC

 

F_BEGIN_DATE

ALLOTMENT_DETAIL.ALLOTMENT_DATE

mfInventoryDate

GALLOTT

DATUM

Start date of the Block

INITIALBLOCK

ALLOTMENT_DETAIL. TO_SELLFORECASTED_TO_SELL

numberToBlock

GALLOTT

ALLOTTEDORIGINAL

 

F_CELL_I

ALLOTMENT_DETAIL.ROOM_CATEGORY

inventoryCode

GALLOTT

KAT

1 record per room type per day

F_INV_CTOFF_DATE

ALLOTMENT_DETAIL.INV_CUTOFF_DATE

MfCutoffDate

GALLOTT

CUTOFF

 

F_GUARANTEE_CODE

ALLOTMENT_DETAIL.GUARANTEE_CODE

MfBlockType

GALLOTT

RESTYPE

Not mapped through the interface

F_RATE1

ALLOTMENT_DETAIL.RATE_AMOUNT_1

mfRate1

GALLOTT

RATE1

 

F_RATE2

ALLOTMENT_DETAIL.RATE_AMOUNT_2

mfRate2

GALLOTT

RATE2

 

F_RATE3

ALLOTMENT_DETAIL.RATE_AMOUNT_3

mfRate3

GALLOTT

RATE3

 

F_RATE4

ALLOTMENT_DETAIL.RATE_AMOUNT_4

mfRate4

GALLOTT

RATE4
