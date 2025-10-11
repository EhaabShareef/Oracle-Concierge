# BUSINESS BLOCK DELIVERY HISTORY Application Setting

**Topic**: Business Blocks
**Category**: Application Settings
**Source**: Business Blocks\Application Settings\BUSINESS BLOCK DELIVERY HISTORY Application Setting.md
**Generated**: 2025-10-09T10:55:15.271Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Blocks

---

## Documentation Content

# BUSINESS BLOCK DELIVERY HISTORY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/BUSINESS_BLOCK_DELIVERY_HISTORY_param.htm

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
BUSINESS BLOCK DELIVERY HISTORY Application Setting

Group.  BLOCKS

Type.  Parameter

Application.

PMS

S&C

ORS

Description. This application parameter is only visible when an OPERA Xchange Interface (OXI) license is active. When an update to a business block occurs that needs to be exchanged with an external system, this application parameter allows the capture of messages indicating that the BE or OXI message failed during the business block delivery process to the external system. Users can recognize block update failures from within OPERA at the Business Block Search, Quick Business Block Search, Business Block, and the Quick Business Block screens. By selecting the Delivery Failure lamp (Del.Failure), users can view the Block Changes screen listing the failed record, reasons for the failure, and where it occurred.

Internal Name. BUSINESS_BLOCK_DELIVERY_HISTORY

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Active

N - Inactive

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

When the Business Block Delivery History application parameter is active, the application setting Delivery Time Lapse to Failure is available.

Affected Areas

Menus / Screens / Fields.

PMS and ORS/OCIS - Reservations>Blocks>Business Block Search>Business Block
PMS and ORS/OCIS - Reservations>Blocks>Business Block>Del.Failure Lamp>Block Changes.
S&C - Business Management>Business Block>Business Block Search>Business Block
S&C - Business Management>Quick Business Block>Quick Business Block Search>Quick Business Block
S&C - Business Management>Business Block>Del.Failure Lamp>Block Changes.
S&C - Business Management>Quick Business Block>Del.Failure Lamp>Block Changes

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
