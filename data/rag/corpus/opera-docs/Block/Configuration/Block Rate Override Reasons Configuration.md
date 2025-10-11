# Block Rate Override Reasons Configuration

**Topic**: Block
**Category**: Configuration
**Source**: Block\Configuration\Block Rate Override Reasons Configuration.md
**Generated**: 2025-10-09T10:55:15.112Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Block

---

## Documentation Content

# Block Rate Override Reasons Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/block_rate_override_reasons.htm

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
Block Rate Override Reasons Configuration

Block Rate Override Reasons (Configuration>Reservations>Business Blocks>Override Reasons) are primarily used to justify overriding rates on the Room Grids screen when the application parameter Blocks>Allow Rate Editing with Rate Code is set to Y. Selection of the Rate Override flag on the Room Grids screen, allows you to manually update rates by occupancy on the grid even if a Rate Code is already attached to the business block. When this option is used, you MUST also select an override reason.
Fields

Code. A code used to identify the override reason. This field is limited to ten characters in length.

Description. A description of the override reason code.

Seq. The number assigned to the override reason code to signify the order they are to be displayed in.
Adding and Editing Block Rate Override Reason Codes

To add or edit a Block Rate Override Reason code, select the New or Edit buttons from the Block Rate Override Reasons screen (Configuration>Reservations>Business Blocks>Override Reasons). The Block Rate Override Reasons - New/Edit screen displays. Enter a code to identify the override reason. A restriction of ten characters is placed on this field. Available reason codes for this field can include:

HFB - High Food & Beverage Consumption
DOS - DOS Approved
CHN - Chain Approved
VIP - VIP Customer
Next, enter a brief description of the override reason code. Enter a display sequence value. The default for this field is the next available value in the existing sequence order. For instance, if override reason codes one through four are already used, the Display Seq. field will automatically default to five for the newest entry. To change the sequence order, use the Move Up/Down buttons on the Block Rate Override Reasons screen.

See Also

Room Grids
