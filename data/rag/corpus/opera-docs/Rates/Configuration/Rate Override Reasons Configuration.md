# Rate Override Reasons Configuration

**Topic**: Rates
**Category**: Configuration
**Source**: Rates\Configuration\Rate Override Reasons Configuration.md
**Generated**: 2025-10-09T10:55:25.238Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# Rate Override Reasons Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_override_reasons_configuration_1.htm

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
Rate Override Reasons Configuration

The Rate Override Reasons screen (Configuration > Reservations > Business Blocks > Override Reasons) allow you to offer justification for overriding the rate restrictions of any applicable rates due to their set discount level on an FIT Contract. When this option is checked on the FIT Contract - Hotels Tab screen, a rate override reason must be provided prior to selecting a different rate code configured for this property.

Since rate override also allows for the changing of rate attributes on a sub-contract record, but does NOT change the rate attributes on the rate configuration, it then becomes necessary to provide validation for such a change.
Fields

Code. A code used to identify the override reason. This field is limited to ten characters in length.

Description. A description of the override reason code.

Seq. The number assigned to the override reason code to signify the order they are to be displayed in.
Adding and Editing Rate Override Reason Codes

To add or edit a Rate Override Reason code, select the New or Edit buttons from the Rate Override Reasons screen (Configuration > Rate Management > Rate Classifications > Override Reasons). The Rate Override Reasons - New/Edit screen displays. Enter a code to identify the override reason. A restriction of ten characters is placed on this field. Available reason codes for this field can include:

HFB - High Food & Beverage Consumption
DOS - DOS Approved
CHN - Chain Approved
VIP - VIP Customer
Next, enter a brief description of the override reason code. Enter a display sequence value. The default for this field is the next available value in the existing sequence order. For instance, if override reason codes one through four are already used, the Display Seq. field will automatically default to five for the newest entry. To change the sequence order, use the Move Up/Down buttons on the Rate Override Reasons screen.

See Also

FIT Contracts Hotels Tab
