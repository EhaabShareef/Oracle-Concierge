# USE RESERVATION STAT DAILY FOR STATISTICS Application Setting

**Topic**: Use Reservation
**Category**: Application Settings
**Source**: Use Reservation\Application Settings\USE RESERVATION STAT DAILY FOR STATISTICS Application Setting.md
**Generated**: 2025-10-09T10:55:28.607Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Use Reservation

---

## Documentation Content

# USE RESERVATION STAT DAILY FOR STATISTICS  Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/use_resv_stat_for_daily_statistics_param.htm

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
USE RESERVATION STAT DAILY FOR STATISTICS  Application Setting

Group.  SFA

Type.  Setting

Application.

ORS (Global)

SFA (Global)

Description. This parameter is hidden in the interface. This is a Global setting and the default is N. When activated (Y), this setting forces the Account Dashboard, Potential Main, Potential Actuals/FIT Actuals, Campaign Statistics screens, and several reports to calculate statistics taken from the RESERVATION_STAT_DAILY table instead of from the STAY_RECORDS table for all properties in SFA. When N, the statistics will be taken from the STAY_RECORDS table instead of the RESERVATION_STAT_DAILY table for all properties in SFA.

In PMS or S&C, the appropriate screens and reports are always calculated from the RESERVATION_STAT_DAILY table, and are not dependent on this setting.
Note: This parameter should never be set to use RESERVATION_STAT_DAILY in a central system when legacy system statistics are expected to feed information into the central system, as legacy system statistics can only be communicated by using STAY_RECORDS. Rounding differences can appear on screens between central and the property when different base currencies are used, even when both are calculating statistics from reservation_stat_daily.

Internal Name.

Property Determination. If this parameter is activated, the following screens are affected as described above.

ACC_DASH (Account Dashboard)
PROF_MAIN (Potential Main Screen)
REV_CONTRACTVIEW (Potential Actuals and FIT Contract Actuals)
CAMP_STAT (Campaign Statistics)

Activation / Inactivation Rules. 

<none>

Available Values.

Y/N

Default = N

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Account Dashboard
Potential Main Screen
Potential Actuals and FIT Contract Actuals
Campaign Statistics

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
