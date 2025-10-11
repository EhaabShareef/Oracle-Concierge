# Lead Display Setup  Lead Elements - Text Email

**Topic**: Lead
**Category**: Setup
**Source**: Lead\Setup\Lead Display Setup_ Lead Elements - Text_Email.md
**Generated**: 2025-10-09T10:55:21.245Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Lead

---

## Documentation Content

# Lead Display Setup: Lead Elements - Text/Email

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/lead_display_setup_01a.htm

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
Lead Display Setup: Lead Elements - Text/Email

The SFA Leads configuration options are used to set up sales lead handling for SFA. (SFA features are available when the OPF<version number> OPERA SFA license is active.) The Lead Display Setup screen can be used to control what information is displayed on the Lead Reply form, depending on the lead status. The Lead Reply form is typically e-mailed or faxed to the lead contacts using the Leads screen. See Adding, Sending, and Resending Leads for details.

To access the Lead Display Setup screen select System Configuration > Profile > SFA/Leads > Lead Elements - Text/Email.

To assist in identifying the information contained on the Lead Reply form, refer to the following diagram:

Key:

A: Heading information.

1: Account, Contact and Agent Information (This information will only print for those lead statuses as defined in application setting Leads>Send Profile)

2: Business Block Main information

3: Business Block Room Nights and Rates information

4: Room Grid

5: Meeting Agenda information, including Notes

6: Booking Notes

7: Lead Notes

8: Reply Expected By clause

Part A will appear on all Lead Request forms, regardless of lead status. For other sections of the form, use the Lead Display Setup form to select the modules and the Note types to be printed, depending on the lead status.

The following table shows the information that is available for display based on the lead status:

Lead Status

1

2

3

4

5

6

Block Notes

7

Lead Notes

8

PEL (Pending)

 

X

X

X

X

X

AGR, GEN, CON

X

LEA

X

LSL (Lost)

 

X

X

X

X

X

CAN

X

LEA

 

CFL (Confirmed)

X

X

X

X

X

X

AGR, GEN, BIL

X

LEA,LRP

X

Fields

Property. If the OPP MHOT Multi-property PMS license is active, select the down arrow to choose property for which you want to set up lead replies.

Lead Status. Highlight a lead status from the tree, then select the check boxes for the information features you want to display for leads of the selected lead status:

Business Block Information
Reply Expected By clause
Meeting Agenda
Room Grid
Room Nights
Business Block Notes. If you do not want to display Note types, select them from the Restrict Types list of values.

Lead Notes. If you do not want to display Note types, select them from the Restrict Types list of values.

Select the OK button to save your configuration.

See Also

Leads Screen
Adding, Sending, and Resending Leads
