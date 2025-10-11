# Message Data Elements for Holidex OXI

**Topic**: Message
**Category**: General
**Source**: Message\General\Message Data Elements for Holidex OXI.md
**Generated**: 2025-10-09T10:55:22.026Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Message

---

## Documentation Content

# Message Data Elements for Holidex OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/message_data_elements_for_holidex_oxi.htm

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
Message Data Elements for Holidex OXI

This topic contains the following Message data elements for custom interfaces in OXI:
HOLIDEX – used by InterContinental Hotels Group

Segments in Holidex messages for Reservations and Blocks:

CF.confirmation number segment CA – block header segment
AC.accommodation segment CR – block detail segment including rates
AR.arrival segment CH – housing restriction Y segment
NM.guest name segment CD – housing restriction N segment
PH.phone segment IU – block inventory segment excluding rates
AH.home address segment CC – block deletion segment
AB.business address segment CO – response to block after OPERA -> External
EM.email field segment
IF.information field segment
SV.service code segment HIRO:
FG.PC and alliance membership segment HP:A – HIRO Activation/Deactivation
AL.airline number segment HP:H – Hurdle Point Update
CO.company segment HP:M – Maximum Authorization Update
TA.travel agent segment HP:S – Strategic Value Update
SB.source of business segment HP:F – Flow Through Room Type
HP:P.Product Class Add/Change/Clear
Identifying message prefixes on the first line after the message type:

AV.14-day forecast request from OPERA to Holidex
AR.14-day forecast response from Holidex to OPERA
LE.Reservation Comparison request from OPERA to Holidex
LN.Reservation Comparison response from Holidex to OPERA
DR.Reservation Comparison request for download sent by OPERA to Holidex
VA.PC/SCC/Corporate ID/IATA/Frequent Flyer Number validation request and response
PC.Priority Club Enrollment from OPERA to Holidex
PD.Priority Club Enrollment response from Holidex to OPERA
