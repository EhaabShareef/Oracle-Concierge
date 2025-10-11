# DELIVERY ELAPSE TIME TO FAILURE Application Setting

**Topic**: Delivery Elapse
**Category**: Application Settings
**Source**: Delivery Elapse\Application Settings\DELIVERY ELAPSE TIME TO FAILURE Application Setting.md
**Generated**: 2025-10-09T10:55:18.102Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Delivery Elapse

---

## Documentation Content

# DELIVERY ELAPSE TIME TO FAILURE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/29239.htm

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
DELIVERY ELAPSE TIME TO FAILURE Application Setting

Group.  BLOCKS

Type.  Setting

Application.

PMS

S&C

ORS

Description. During the block update delivery process to an external system, when the application parameter Blocks>Business Block Delivery History is active, the Delivery Elapse Time to Failure application setting is available. This setting determines the amount of minutes you consider acceptable to elapse from when the block update was made to the time the update message successfully reaches the external system. The default is 5 minutes, but depending on the amount of traffic on your system and if you know the average time it takes to transfer data to the external system, you may adjust the time accordingly. If the update message does not reach the external system within the time you have specified (either because it is still in the message queue or other reasons), the appropriate changelog record will be marked as 'non-success.'

Internal Name. DELIVERY_ELAPSE_TIME_TO_FAILURE

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Enter any number from 1 minute.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available when the application parameter Blocks>Business Block Delivery History is active.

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
