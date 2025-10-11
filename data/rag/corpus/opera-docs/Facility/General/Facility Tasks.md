# Facility Tasks

**Topic**: Facility
**Category**: General
**Source**: Facility\General\Facility Tasks.md
**Generated**: 2025-10-09T10:55:19.301Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Facility

---

## Documentation Content

# Facility Tasks

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/facility_tasks_rcatfacilitysetup.htm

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
Facility Tasks
Assigning Facility Tasks to Room Types

When the ROOMS MANAGEMENT > FACILITY MANAGEMENT application function is set to Y, room types can have facility tasks attached for auto-population into reservations. For example, if the Total Clean facility task (TOTCLN), has been configured to take place every 7 days after the guest's arrival, and understanding that DLX room types should have a total cleaning once each week, you are able to attach this TOTCLN task to the DLX room type. Then, each time a DLX room type is selected for a reservation, housekeeping would be notified through the task sheets and reports that a total cleaning task would be required every 7th day after the arrival date for this room.

Once facility tasks and their associated codes are attached to room types, these values then default into each reservation's facility scheduler. Users do not need to manually enter these tasks for each reservation, and Housekeeping is now able to forecast accordingly for future dates.

To specify the facility tasks that will be associated with a room type, along with the related task frequency, priority, and facility codes, select the down arrow on the Facilities field on the Room Types Configuration screen for the property. The Task Schedule screen appears.

Task. Facility task code.

Description. Text description of the facility task.

Specials. Associate a Specials code to a specific facility task code, which will override the original facility task code assigned to the reservation should this task be selected. (See Example of Specials and VIP Codes Attached to Facility Task Code Functionality, below.)

VIP. When the PROFILES > VIP application function is active, associate a VIP code to a specific facility task code, which will override the original facility task code assigned to the reservation should this task be selected. (See Example of Specials and VIP Codes attached to Facility Task Code Functionality, below.)

Frequency.  How often, in days following the guest's arrival date, the facility task is to be completed.

Credits. Housekeeping credits associated with this facility task. Available when the ROOMS MANAGEMENT > HOUSEKEEPING CREDIT application setting is set to Facility Task Level.

Priority. Number that indicates the priority of this task when the due dates for two or more facility tasks converge.
Adding and Editing Facility Tasks

To add a new facility task to the room type, select the New button. To edit an existing facility task, highlight your choice and select the Edit button. The Task Schedule - New or Task Schedule - Edit screen appears.

Room Type. Shows the Room Type this schedule is being configured for.

Task. Select the down arrow to choose a facility task. Once a specific facility task has been attached to a room type, that task code is removed from the Task LOV. You cannot change this information once it has been saved without deleting the task entirely from the room type. When you have selected a task, its description appears to the right of the field. (See Facility Management Tasks for details on configuring these tasks.)

Rate Codes. When the ROOMS MANAGEMENT > ADVANCED FACILITY TASKS application parameter is set to Y, specify Rate Codes to associate to a specific facility task code.

Specials. Specify a particular Special code to associate to a facility task code. Once a Special has been attached to a facility task code, it cannot be associated to another facility task of the same code to prevent duplication.

Market Codes. When the ROOMS MANAGEMENT > ADVANCED FACILITY TASKS application parameter is set to Y, specify Market Codes to associate to a specific facility task code.

VIP. When the PROFILES > VIP application function is active, specify a particular VIP code to associate to a facility task code. Once a VIP has been attached to a facility task code, it cannot be associated to another facility task of the same code to prevent duplication.

Priority. When more than one facility task is associated with a room type, you define a priority number for each task. A priority is assigned to the facility task to determine which task will take precedence if two or more tasks converge on a given day of the guest’s stay. For example, if Full Service was scheduled for every 7 days, and Light Touch was scheduled for every 3 days, these tasks would overlap for any reservation that is in-house for 21 days. For such reservations, OPERA would choose the Full Service facility task rather than both Full Service and Light Touch, assuming Full Service had priority 1 and Light Touch had priority 2.

Schedule. When the ROOMS MANAGEMENT > ADVANCED FACILITY TASKS application parameter is set to Y, the Schedule drop down menu allows for how often the facility task should be completed. The following options will be available for selection:

Every X Days - Select to complete the Facility Task on every X number of days of the reservation. This field can be used in conjunction with the Starting On Day and the Every XX Day field to skip days in between when this Facility Task will be performed.
Note: If the Start on Day field is left blank, then the Facility Task will start with the value that has been entered into the Every XX Days field. For example, if the Arrival Date of a reservation is 04/11/11, Departure Date of 04/15/11, and has a Facility Task schedule of Every 1 Day, then the Facility Task would be scheduled to start on 04/12/11.

Everyday - Select to complete the Facility Task every day.
Departure Day Only - Available when the task has been configured as Departure Room Default Task, select to only complete this Facility Task on the Departure Day of the reservation only.
Custom Schedule - Available when a Task has been configured as a Guest Requested Task, this task will not automatically be scheduled. User can ‘Customize’ the Schedule from Facility Scheduler via the Reservations Options.
Not Required - Select to exclude certain filter options (i.e., a reservation with a certain Rate Code) from being scheduled with a certain task. For example, a room type is set up with 4 different tasks for each day. A group has negotiated a certain lower rate and one of the tasks is to be excluded for this group (by rate code). Then the frequency ‘Not Required’ can be chosen for that particular task for that Rate Code.
Move up if falls on Day before Departure. Automatically moves the task up one day if it falls on the day before the guest’s departure. This check box will only be available when the schedule is set to every 3 days or more.

Every XX Day(s). Specify how often in days following the guest's arrival date, the facility task is to be completed. For example, if the task is to be repeated every day following the arrival date, enter 1. If the task is to be completed every three days, enter a 3, and so on. Optionally, you can also define days of the week when this facility task can take place. See Days of the Week, below, for details.

Note: If a facility task is designated as the Departure Room Default Task (see Facility Management Tasks), it will be scheduled for the checked out room regardless of the frequency or the days of the week configured for that facility task.

Starting On Day. Enter the number of the Day of the reservation in which to start the Facility Task schedule. For example, if 3 is entered in this field, then the Facility Task schedule would not start until the 3rd day of the reservation.

Include on Arrival Day. Select if you would like the task to start being scheduled on the guest’s arrival date.

Prompt. Select the check box to display a free text entry field. The information that is entered into this text box will be displayed when this Facility Task is selected when creating Facility Tasks from the Customize button on the Facility Scheduler.

Credits. For each facility task attached to a room type, you can define the task’s Housekeeping credit value. Available when the ROOMS MANAGEMENT > HOUSEKEEPING CREDIT application setting is set to Facility Task Level. Other values are Room and None. (Not available for Component Room room types.)

Days of the Week. This option, if applied, works in conjunction with the Every XX Day(s) option to allow you to control the days of the week on which this facility task can take place. (If no days are selected here, only the Every XX Day(s) frequency will be considered regardless of the day of the week on which the facility task falls.) Use the check boxes to select the days of the week on which the facility task can be completed. If the day when the facility task should take place according to the specified frequency happens to fall on a day of the week which is not selected, the facility task will take place on the next available day of the week.

Note: If a facility task is designated as the Departure Room Default Task (see Facility Management Tasks), it will be scheduled for the checked out room regardless of the frequency or the days of the week configured for that facility task.

For example, assume you want to specify that the Full Service (FS) cleaning facility task should take place Every 7 Days for a given room type, except when the task would fall on a weekend (Saturday and Sunday check boxed unchecked, all other days checked). When Full Service cleaning would fall on a Saturday or Sunday, it should be pushed to the next available weekday. In addition, Light Touch (LT) cleaning should be scheduled daily (Every 1 Day), Monday through Friday. Here is how these facility tasks would be scheduled for a hypothetical stay (only the priority task (FS) is shown if the two facility tasks converge on the same day).

Facility Codes

Once a facility task has been attached to a room type, you can associate facility codes to the facility task. Facility codes refer to materials that are required in the course of completing the facility task. For example, a full service task for a king room type might include the facility codes for pillow cases, sheets, bath towels, etc. Quantities for each facility code can then be defined. Facility Codes are not mandatory and might not be applicable for all types of properties. But in choosing to use the facility code association, statistics regarding these quantified facility codes will appear on the facility forecast screen and report.

To add a new facility code to the facility task, select the New button. To edit an existing facility code, highlight the code and select the Edit button. The Facility Codes - New or Facility Codes - Edit screen appears.

Code. Select the down arrow and choose the facility code you want to add to the facility task. When you have selected a code, its description appears to the right of the field.

Quantity. Enter the number of facility code items to be provided for this facility task.
Example of Specials or VIP Codes Attached to Facility Task Code Functionality

In this example, some scenarios are based on the Facility Tasks screen. These scenarios show how the facility task will be assigned to a reservation, depending if any special codes, VIP codes (when the PROFILES > VIP application function is active) or neither of them are assigned to a facility task code.

The reservation used in the following scenarios is a reservation that is for 21 nights.

Scenarios:

If the DLX reservation does not have any Specials or VIP Codes attached to it, then it will receive by default, a Light Touch every 2 days with a full service every 7th day.
If the DLX reservation has a VIP code 3 and no Specials attached to it, then it would receive by default, a Light Touch every day with a Full Service every 7th day.
If the reservation has a VIP code 3 and ABC Special attached to it, then it would receive by default, a Full Service every day with a Light Touch every day. With a situation as this one, select the Use Priority when printing the tasksheet.
Note: When multiple tasks fall simultaneously on the same date, the Reservations > Options > Facility Scheduler cell for that date will display the task with the lowest priority number (which equates to the highest priority), but the Facility Scheduler Details will display all of the facility tasks for that date. For example, if a Light Touch with a priority of 10 and a Full Service with a priority of 1, based on their configuration, fell on the same day, the Facility Scheduler would display a Full Service, but the Details would display both the Full Service and Light Touch. When the facility task schedule has been customized "Multiple Tasks" appears in the date cell if two or more facility tasks are scheduled for that date. (See Facility Scheduler for details.)

See Also

Facility Management Tasks
Facility Management Codes
Room Type Setup
