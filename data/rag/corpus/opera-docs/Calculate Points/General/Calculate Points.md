# Calculate Points

**Topic**: Calculate Points
**Category**: General
**Source**: Calculate Points\General\Calculate Points.md
**Generated**: 2025-10-09T10:55:15.567Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Calculate Points

---

## Documentation Content

# Calculate Points

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/membership_calculate_points_ops.htm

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
Calculate Points

By selecting Membership>Calculate Points, at the Points Management screen, you can run batch processes for:

Calculating award points for guests belonging to a membership type
Expiring award points for guests belonging to a membership type
Issuing awards for guests belonging to a membership type, with a specific award code that is type of Other
This feature is available when the OPI<version number>OCIS license code is active.

When calculating or expiring award points and the OK button is selected, the OPERA Scheduler is used to immediately process the batch. This utility provides the user with the ability to process multiple calculation and expiration points jobs at the same time, without having to wait for one job to finish before starting another. When issuing awards in batch, however, the OPERA Scheduler is not used (another internal process is used) and one batch at a time is processed.
Points Management Screen

Provide the following information, then select the OK button to begin processing.

Process. Select one of three options from the Process LOV:

To calculate the total points, select Calculate Points (you must first set up the points calculation method as Batch in Membership Type configuration).
To remove unused points, select Expire Award Points (you must first set up membership award points to expire in the Membership Type configuration).
To issue awards in batch, select Automatic Award Generation (award types of Other are the only awards issued in batch. These are set up in Membership Awards Configuration).  
Membership Type. Select the down arrow to display the Membership Type list of values. Choose the membership type to calculate or expire points, or issue awards, and select the OK button.

The Membership Type LOV shows the delay period (the Delay in Days set in membership type configuration) and the Calculate Till Date).

Calculate Till Date. (Available for Calculate Points and Expire Award Points only.) The last date to calculate or expire points. The Calculate Till Date is automatically filled in with the Calculate Till Date for the membership type you select in the Membership Type field, although you can change this default date. To change the date, enter the date manually or use the calendar tool to select the date. Points will be calculated for all stay transactions through the date you enter, minus the delay in days set in membership configuration. For example, if the Calculate Till Date is 19 September and the delay in days is 3, points will be calculated for stay transactions through 16 September.

Award Code. (Available for Automatic Generation of Awards only.) Select the Award Code you want to use to generate awards or guests of the selected membership type. Only those award codes that have been configured as Other will display. This batch process will issue awards for profiles for any selected membership type, based on the selected Award Code. For example, if a member has 450 points available and an award value is 200 points, when the batch process is run this profile will have two awards issued (totaling 400 points) with 50 points remaining. A message informs you when the processing is complete and the number of transactions that were processed.
Buttons

OK. Select this button to immediately begin the batch process you have selected. For Calculate Points and Expire Award Points processes, the OPERA Scheduler displays a message indicating the Job ID: process name and ID number. This Job ID can be used to search for the job and job status in the OPERA Scheduler.

Scheduler. (Available for Calculate Points and Expire Award Points only.) This button opens the OPERA Scheduler screen where you can search for, schedule, and view the state of the batch jobs by membership type and Job ID,  that were selected to be processed by the OPERA Scheduler. This utility also processes batches for other ORS/OCIS functionality, such as profile distribution, so you may see these jobs listed on the screens as well. See OPERA Scheduler Batch Processing for more information.

After the OK button has been selected here, and the job is complete, the Job and Job Id can be viewed in the OPERA Scheduler Not Running screen (Scheduler button, Not Running option button selected, Inactive check box selected.) When a job is complete and not scheduled for future runs, the Job and Job ID are inactive).
If you want to schedule future batch runs for Calculate Points and Expire Award Points processes, for all membership types set up as points calculation batch mode and for points expiration, in one run, you can select these processes (Calculate membership points and Expire membership points) from the OPERA Scheduler Procedures screen.  
Close. Select this button to close the Points Management screen without processing.
Calculating Membership Points with Open Folio Activated in PMS

After the end of day process runs in PMS, stay records are being uploaded to OCIS and membership points are being calculated for those stay records based on the membership rules, delay and type configuration.

Even if a membership's stay records were already uploaded into OCIS after the reservation was checked out, with Open Folio functionality activated in OPMS, the account will be left open for adjustments and corrections. As long as the membership stay record was not yet processed for points calculation (this is controlled by the days delay setup of the membership), when the account is finally closed in OPMS, a second updated stay record will upload to OCIS and override the existing one. Once the stay record is processed through points calculation, the record will be marked as “POINTS_CALCULATED_YN = Y” and further changes will not be allowed to the membership stay record.

Note: If changes were made to the folio after points were already calculated in OCIS, even if the stay is triggered again, it will be rejected by OCIS and the user will need to make manual adjustments if changes are needed.

See Also

OPERA Scheduler Batch Processing
Profile Memberships Option
Membership Transactions Screen
Membership Type Configuration
Membership Awards Configuration
