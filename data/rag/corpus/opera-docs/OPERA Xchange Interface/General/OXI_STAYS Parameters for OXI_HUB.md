# OXI STAYS Parameters for OXI HUB

**Topic**: OPERA Xchange Interface
**Category**: General
**Source**: OPERA Xchange Interface\General\OXI_STAYS Parameters for OXI_HUB.md
**Generated**: 2025-10-09T10:55:23.248Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI_STAYS Parameters for OXI_HUB

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_stays_parameters_for_oxi_hub.htm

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
OXI_STAYS Parameters for OXI_HUB

Note: All parameters are set at the global level.

Parameter Name

Parameter Value

Direction of transmission where parameter applies.

Parameter Description

Recommended Setting

 

ALTERNATIVE STAY PROFILE SEARCH

ENABLED

DISABLED

-> Direction: Data from external system to OPERA.

Valid values are ENABLED and DISABLED. ENABLED means that profile for the stay will be searched in ORS by its reservation confirmation number or membership number as alternative to the current subscription search before setting values in the stage table.

DISABLED means it will follow the usual process and match stay profiles by their existing subscription ID.

When enabled, allows stay records incoming to OCIS to be matched with not only a subscription ID but also with an alternative, such as Confirmation No# or Membership No#. For migrated stay records from properties that are NOT subscribed to OCIS via an interface, setting the parameter value to ENABLED can be especially useful.

 

BYPASS CONVERSION

CRMVBNSX

-> Direction: Data from external system to OPERA.

The values CRMVBNS indicate that if conversion fails for a particular stay data field, the record is not staged and the value from the external system in the ORS stay record. Values are:

C – Currency Code

R – Rate Code

M – Market Code

V – Revenue Type

B – Membership Type

N – Channel Code

S – Source Code

As a sample:  if the parameter has the values MS, then in case conversion for incoming market M) and source code (S) fails, the record is not staged and the stay still is inserted into ORS. In our sample C has not been selected. This means if no conversion for channel code (N) is found, the stay record id staged until conversion is updated. X is used in case the parameter is inactive.

Set variables as needed to ensure stay record is processed even is conversion fails.

The default setting is X for OXI-V6, OXI-V7, OXI-OPERA

BYPASS VALIDATION

ENABLED

DISABLED

-> Direction: Data from external system to OPERA

Valid values are Enabled and Disabled. Enabled means that external value will be inserted in the stay record without validation. Disabled means that the validation will be performed first and external value inserted if it passes the validation.

Set Enabled if Stay data is just to be inserted as is from external system.

Set Disabled if Stay data is to be converted to receiving systems value and or Staged if conversion is not met.

Default is Disabled

PRIMARY MEMBERSHIP

ENABLED

DISABLED

-> Direction: Data from external system to OPERA

Valid values are Enabled and Disabled. Enabled means all memberships sent by the external system will create a membership transactation in OPERA.

Example for V6:   If MEMBERNR is populated in the reservation and the guest belongs to the Primary Membership then the system will automatically create the Membership Transaction for the Primary Membership.

Disabled means that memberships transactions will only be generated based upon values sent in FFPTYPE, FFPNUM, FGPTYPE and FGPNUM on the reservation by the external system.

Set according to business needs.

Default is Disabled

See Also

OXI_GENERIC
OXI_BLOCKS
OXI_INVENTORY
OXI_MESSAGES
OXI_MONITOR
OXI_PROFILES
OXI_RATES
OXI_RESERVATIONS
