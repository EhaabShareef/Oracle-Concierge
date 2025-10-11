# Configuration - Housekeeping Workflow (cf hsk workflow)

**Topic**: Configuration
**Category**: Configuration
**Source**: Configuration\Configuration\Configuration - Housekeeping Workflow (cf_hsk_workflow).md
**Generated**: 2025-10-09T10:55:16.699Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Configuration

---

## Documentation Content

# Configuration - Housekeeping Workflow (cf_hsk_workflow)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cf_hsk_workflow.htm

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
Configuration - Housekeeping Workflow (cf_hsk_workflow)

The Housekeeping Workflow report displays the Housekeeping Rule information, Task information, Target Credit information (the Task Assignment default Target Credit) and Section information.
Report Output
Report Data

The report will print one record for each of the following Task Assignment Workflow tab headers:

Building Groups
Buildings
Section Groups
Sections
Floors
Rooms
Facility Tasks
Task Schedules
Credit RulesColumns

The Task Assignment Workflow tab header is printed above each section. Data printed for each section may include these columns:

Code. The Task Assignment Workflow tab header code.

Description. Full text description of the Task Assignment Workflow tab header.

Target Credits. The target credit for the Task Assignment Workflow tab header when processing the breakout by the corresponding Task Assignment Workflow tab header.

Sequence. The order in the Task Assignment sheet when breakout is by the corresponding Task Assignment Workflow tab header.

Rooms. The number of Rooms that are associated with the corresponding Task Assignment Workflow tab header.

Credits. The credit value for all the Rooms associated to the corresponding Task Assignment Workflow tab header (this is the sum of the base credits).

Building Group. The preconfigured Building Group associated with a Building.

Section Group. The preconfigured Section Group associated with a Section.

Building. The Building code.

Floor. The floor number.

Room. The room number.

Room Type. The room type code for the daily rate.

Day. The Day housekeeping section that this room is a part of.

Evening. The Evening housekeeping section that this room is a part of.

Turndown. The turndown credits per room.

Task. The Facility Task code.

Instructions. Task instructions to the housekeeper.

Weighted %. The weighted value for the Facility Task.

Rate Code. Rate code assigned as the standard rate for this room.

Specials. The particular special code associated to a facility task code.

VIP. The particular VIP code associated to a facility task code.

Market Code. The market code associated to a specific facility task code.

Frequency. How often, in days following the guest's arrival date, the facility task is to be completed.

Priority. The priority of the task when the due dates for two or more facility tasks converge.

Rule Type. The rule type for adding credits to an attendant’s Task Assignment sheet: Traveling, Specials, Facility Task, Miscellaneous.

Rule Code. The Rule Type code.

Automatic. Whether the Rule Type is implemented manually or automatically.
