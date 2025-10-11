# COPY EXPECTED RENTAL TO FORECAST Application Setting

**Topic**: Copy
**Category**: Application Settings
**Source**: Copy\Application Settings\COPY EXPECTED RENTAL TO FORECAST Application Setting.md
**Generated**: 2025-10-09T10:55:17.212Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Copy

---

## Documentation Content

# COPY EXPECTED RENTAL TO FORECAST Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/COPY_EXPECTED_RENTAL_TO_FORECAST_Application_Setting_param.htm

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
COPY EXPECTED RENTAL TO FORECAST Application Setting

Group.  CATERING

Type.  Parameter

Application.

S&C

SFA

Description. When Copy Expected Rental to Forecast is active and the Use Forecast Revenue Only check box is selected for the Event on the Event>Details Tab, the Expected Function Space Revenue (Event>Revenue tab/Expected field) will also be populated in the Forecasted Function Space Revenue columns (Event>Revenue tab/Forecasted FC per Pers and FC Flat/Total).

The Revenue Type considered for this functionality is based on the value in the application setting Catering>DEFAULT SPACE REVENUE TYPE.
The Forecast Revenue will continue to be updated until the Use Forecast Revenue Only check box is unselected on the Event>Details Tab.
Both the rate per person and total forecast will be populated in the Event>Revenue tab/FC per Pers and FC Flat/Total columns. The Forecast Revenue will be inserted as Flat, unless the rate code attached to the Function Space is Per Person (then it will not be Flat).
If the selected Rate Code is marked for F&B Minimum, the system will deduct the Forecast Amount from the Revenue Types that contribute to the minimum, before populating the Forecast amount.
Internal Name. COPY_EXPECTED_RENTAL_TO_FORECAST

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available only when the application parameter Catering>Use Forecast Value Only is set to Y.

Affected Areas

Menus / Screens / Fields.

Business Management>Events>Event Main screen>Revenue tab/FC per Pers and FC Flat/Total columns

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
