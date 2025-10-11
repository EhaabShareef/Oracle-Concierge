# DEFAULT BLOCK CODE TEMPLATE Application Setting

**Topic**: Defaults
**Category**: Application Settings
**Source**: Defaults\Application Settings\DEFAULT BLOCK CODE TEMPLATE Application Setting.md
**Generated**: 2025-10-09T10:55:17.866Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Defaults

---

## Documentation Content

# DEFAULT BLOCK CODE TEMPLATE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/default_block_code_template_param.htm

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
DEFAULT BLOCK CODE TEMPLATE Application Setting

Group.  Blocks

Type.  Setting

Application.  PMS

                     S&C

                     ORS

Description.  Block Code Template that will be used to define a default Block Code.

Internal Name. DEFAULT_BLOCK_CODE_TEMPLATE

Property Determination. When this setting is defined, blocks are automatically assigned the default block code template. For each subsequent block created, you are warned that a block with that particular Block Code already exists and then asked if you want to proceed. To avoid creating multiple blocks with the same Block Code, set the application parameter Blocks>Unique Block Code to Y to form a unique variation of the Default Block Code Template. The application parameter Blocks>Enforce Block Code Length set to Y used in conjunction with the Default Block Code Template, control the length of each block code variation generated from the manual entry of the block code based on the default. The length will be evaluated against the template length and only entries of the same length as the template are valid. When the application parameter Blocks>Auto Assign Sub Block Codes, is used in conjunction with the Default Block Code Template, sub business block codes are generated using the same rules as stated above.

Activation / Inactivation Rules. 

<none>

Available Values.

'Y', 'YY','YYYY' for year
'M','MM', for month number
'MON' for the month name
'D','DD' for the day number
'?' to define the increment position
'A' for any alpha

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Booking Creation (BOOKING, QUICKBOOKING, BOOKING_SFA)

Booking Copy

Custom Tour Series Creation

Lead Creation

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
