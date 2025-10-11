# CHECKIN EMAIL RECIPIENTS Application Setting

**Topic**: Checkin Email
**Category**: Application Settings
**Source**: Checkin Email\Application Settings\CHECKIN EMAIL RECIPIENTS Application Setting.md
**Generated**: 2025-10-09T10:55:16.240Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Checkin Email

---

## Documentation Content

# CHECKIN EMAIL RECIPIENTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/checkin_email_recipients_param.htm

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
CHECKIN EMAIL RECIPIENTS Application Setting

Group.  KIOSK

Type.  Setting

Application.

PMS

ORS

Description. Comma separated email addresses of hotel staff requiring email notification when a guest checks in remotely.

Internal Name. CHECKIN_EMAIL_RECIPIENTS

Property Determination. The purpose of this application setting allows a property to enter in specific email addresses for hotel staff that need to receive an email when specific guests check in remotely (e.g., MyStayManager). This setting, for example, can notify hotel staff via email that the guests room keys need to be prepared so that all they need to do is pick them up at the front desk. Thus, cutting down on the amount of time the guest needs to spend at the front desk.

Activation / Inactivation Rules. 

<none>

Available Values.

Manually enter the email addresses of the hotel staff that need to receive the email notification.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Configuration>Property>Delivery Method>Online Checkin. This is where the email subject and body are configured when the email is sent to the specified email addresses entered for this application setting.

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

When the check in is completed through a Kiosk or MyStayManager, then the in_email_staff_YN will be set to true (Y) from Webservice in order to send the email to the specified email addresses.
