# AUTO ASSIGN SUB BLOCK CODES Application Setting

**Topic**: Auto
**Category**: Application Settings
**Source**: Auto\Application Settings\AUTO ASSIGN SUB BLOCK CODES Application Setting.md
**Generated**: 2025-10-09T10:55:14.533Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Auto

---

## Documentation Content

# AUTO ASSIGN SUB BLOCK CODES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/auto_sub_block_codes_param.htm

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
AUTO ASSIGN SUB BLOCK CODES Application Setting

Group.  BLOCKS

Type.  Parameter

Application.  PMS

                     S&C
                     ORS

Description. The sub business block codes will be automatically generated if Active (Y). If Auto Assign Sub Block Codes is Inactive (N), then the user will need to manually enter the sub business block code. When Inactive (N), then the regular Tour Series is disabled and only Custom Tour Series is active. When Auto Assign Sub Block Codes is used in conjunction with the Blocks>Default Block Code Template each sub block created generates a warning that a block with that particular Block Code already exists, then asks if you want to proceed. To avoid creating multiple blocks and sub blocks with the same Block Code, set the application parameter Blocks>Unique Block Code to Y to form a unique variation of the Default Block Code Template. The application parameter Blocks>Enforce Block Code Length set to Y, used in conjunction with the Default Block Code Template, controls the length of each block code variation generated from the manual entry of the block code based on the default. The length will be evaluated against the template length and only entries of the same length as the template are deemed valid.

Internal Name. AUTO_SUB_BLOCK_CODES

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Master Business Block Screen>right-click anywhere in the lower grid and select New. Select Yes to add sub bookings. When this parameter is Inactive (N), the Block Code field will need to be manually entered in the Sub Block Codes screen. When this parameter is Active (Y), the sub block is automatically created, using the master block code and the next available suffix (_001, _002, etc).

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

When this parameter is N, the Tour Series option will be removed. Instead, users should use the Custom Tour Series where the users manually assign the Block Codes.
