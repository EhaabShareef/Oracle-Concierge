# Facility Management Tasks

**Topic**: Facility Management
**Category**: General
**Source**: Facility Management\General\Facility Management Tasks.md
**Generated**: 2025-10-09T10:55:19.330Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Facility Management

---

## Documentation Content

# Facility Management Tasks

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/facility_management_tasks_1.htm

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
Facility Management Tasks

When the Room Management > Facility Management application function is set to Y, you can select Configuration > Reservations > Codes > Facility Management > Facility Tasks. The Facility Tasks screen lists the facility tasks that have already been set up for the room type. It also allows you to edit the existing facility tasks and set up new ones. You can configure facility task codes (e.g., full service, light touch, etc.) that relate with facility codes and facility code quantities to create a room type scheduled task. You can see these scheduled tasks at the reservation level, and modify the frequencies if applicable for specific guests. For example, a room type could be scheduled for a Full Service every seven days, and a Light Touch every third day.

Note: All changes that are made to the configuration of facility management tasks are recorded in the Activity User Log, under the Configuration group. (See User Activity Log for details.)
Search Criteria

Property. Available when the OPP_MHOT Multi-property add-on license is active. Select the down arrow to choose the property to configure facility tasks.
Fields

X.  An X in this column indicates that this task code has been selected for the Copy function.

Color. Color code for the task type. The facility task’s defined color will populate in the date box in the Facility Scheduler when viewed from Reservation Options and within the Facility Forecast screen in Housekeeping.

Task Code. Unique task code  (e.g., FS, LT, WP).

Description. Additional text describing the task (e.g., Full Service, Light Touch, Water Plants).

Instructions. Provides additional information associated with the task code (e.g., steps to complete the task).

Departure Task. OPERA requires that one task code must be marked as the Departure Room Default Task when more than one facility task has been configured. This task code will be assigned/forecasted for all departure rooms within Housekeeping.

Guest Requested. Available when the Rooms Management > Advanced Facility Task application parameter is set to Y, this column indicates if a task has been selected as a Guest Requested Task.

Seq. Number that determines position of item in listings.
Creating and Editing Facility Tasks

To create a new facility task, select the New button. To edit an existing facility task, highlight your choice on the Facility Tasks screen and select the Edit button. The Facility Tasks - New or the Facility Tasks - Edit screen appears.

Task Code. Unique code value that is limited to 8 characters (e.g., FS, LT, WP).

Description. Additional text describing the task (e.g., Full Service, Light Touch, Water Plants).

Instructions. Use OPERA's text editor to provide additional information associated with the task code, i.e., steps to complete the task.  By clicking on the down arrow  button, OPERA's text editor appears.

Sequence. Number that determines position of item in listings.

Departure Room Default Task. Select this check box if this task code will be the default departure room task. OPERA requires that one task code must be marked as the Departure Room Default Task when more than one facility task has been configured. This task code will be assigned/forecasted for all departure rooms within Housekeeping.

Display Color. Color code for the task type. The facility task’s defined color will populate in the date box in the Facility Scheduler when viewed from Reservation Options and within the Facility Forecast screen in Housekeeping.

Guest Requested Task. Available when the Rooms Management > Advanced Facility Task application parameter is set to Y, select the check box to indicate that this task is available only when it is requested by the Guest. Guest Requested Tasks will not automatically be scheduled.

Note: If a Facility Task is selected as a Guest Requested Task, then this Task cannot be selected as a Departure Room Default Task and the check box for this option will become inactive.

Linen Change. Select to signify that the Facility Task requires a linen change. This is reflected in the Total Linen Change statistic within the Expanded Task Sheet and noted for each corresponding task in the task sheet printouts.
Copying Facility Tasks

The Copy button is only visible when the OPP_MHOT Multi-property add-on license is active. To copy the Facility Tasks from one property to another, select the facility codes that you want to copy by clicking in the X column. When facility tasks are marked, the Copy button becomes active. Select the Copy button and choose the properties to which you want to copy the facility task codes.  After you have chosen the target properties, select the OK button to copy the codes.

See Also

Facility Management Codes
Assign Facility Tasks
User Activity Log
