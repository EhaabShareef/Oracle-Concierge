# Membership Tier Status Credit Report (membership tsc with MEMBERSHIP TSC REP.FMX)

**Topic**: Membership
**Category**: Reports
**Source**: Membership\Reports\Membership Tier Status Credit Report (membership_tsc with MEMBERSHIP_TSC_REP.FMX).md
**Generated**: 2025-10-09T10:55:21.886Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Tier Status Credit Report (membership_tsc with MEMBERSHIP_TSC_REP.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/membership_tsc_help.htm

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
Membership Tier Status Credit Report (membership_tsc with MEMBERSHIP_TSC_REP.FMX)

The Membership Tier Status Credit Report displays the membership details and status resulting from the Downgrade, Renewal, or Upgrade membership batch process. During batch processing, the membership level rules set up in membership type configuration tier management (Configuration>Profiles>Memberships) are applied to member stay records to determine potential changes to tier level and eligibility for renewal.
Selection Criteria

Process. Select the batch process results you would like to view: Downgrade, Renewal, or Upgrade.

Batch Id. Select the Id of the batch you want to view from the drop down list of values.

Record Status.  Select the status of the records you want to view:

All - all records.

New - records that had a status change after the batch was processed - those having an upgrade or downgrade.

Complete - the membership records where the status change was applied.

Delete - those memberships that have been deleted from batch.

Error - the membership records that had errors during batch processing, preventing the status change from being applied.

Locked - the membership record status change attempted to be applied, however could not because the profile was locked from another user.

New Status. (Only appears if Downgrade has been selected as the process.) New status indicates that the new status has been applied. The options are:

All - all records.

Grace - Member was given a grace period. Member did not get downgraded.

Sort Order. Select the order you would like to view the report:

Membership Card Number - by membership card number.

Display Name - the member name will be displayed.
