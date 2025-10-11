# List of Values Value Maintenance

**Topic**: List Values
**Category**: Operations
**Source**: List Values\Operations\List of Values Value Maintenance.md
**Generated**: 2025-10-09T10:55:21.303Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: List Values

---

## Documentation Content

# List of Values Value Maintenance

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/list_of_values_value_maintenance_2.htm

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
List of Values Value Maintenance

Use Configuration > Setup > Screen Design > List of Values Maintenance > LOV Value Maintenance to set up lists of values groups as defined by your Screen Design setup or your Export Mapping requirements.

Select New to create a Value name, Edit to change the description for this Value name, or Delete to delete it from the property.

LOV Value. Enter a code for the value. The code entered will become part of the list of values for the Group name, for example, if a valid list of values code for the Group name selected will be "TAD" which represents a TA/Airline Discount.

Description. Enter a description of the code you just entered. The description will also be displayed when selecting from the list of values. In our example, "TA/Airline Discount" would be the description for the "TAD" code.

Sequence. Enter the sequence to determine the order in which the values will be displayed to the user. It is a good idea to put the most commonly used entries in the first few positions.
Example

Assume you want to add a field to the Reservation screen to record the color of slippers that the quest would like upon checking in. Instead of leaving each agent to create a code (abbreviation) for the color, you would create a field (Group name) on the Reservation screen, add a user-defined list of values (Value data) to this field, and define all the available colors (YEL, GRN, BLU, RED, BLK, WHI, etc.). When the agent makes the reservation he or she would be able to select the actual color of slippers that the guest is requesting from the list of values. If an agent enters anything other than a valid code, the list of values would be displayed, asking for a valid value.

See Also

List of Values Group Maintenance
