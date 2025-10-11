# CURRENCY DIVISOR VALUE Application Setting

**Topic**: Currency Divisor
**Category**: Application Settings
**Source**: Currency Divisor\Application Settings\CURRENCY DIVISOR VALUE Application Setting.md
**Generated**: 2025-10-09T10:55:17.479Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Currency Divisor

---

## Documentation Content

# CURRENCY DIVISOR VALUE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/currency_divisor_value_param.htm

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
CURRENCY DIVISOR VALUE Application Setting

Group.  GENERAL

Type.  Setting

Application.  PMS

                      S&C

                      ORS (Global)

 

Description.  Allow the Property to define a currency divisor, which will be used for the display of Rate Amounts in those areas of the application where space does not permit the full display of the configured Rate Amount. The Rate Amount will be displayed as for example: 1K if the divisor is defined as 1000 and the actual Rate Amount is 1000.

Internal Name. CURRENCY_DIVISOR_VALUE

Property Determination. Rates and other amounts expressed in the currencies of certain countries can routinely involve strings of up to 16 characters. Because of space limitations, these strings cannot be easily accommodated by some OPERA screens and reports. The Currency Divisor feature allows the property to set a divisor of either one thousand (1000) or one million (1,000,000) which will be applied to currency amounts when they are shown on screens or in reports.

Note: The CURRENCY_DIVISOR_VALUE setting is not applicable to PMS reports.

Activation / Inactivation Rules. 

<none>

Available Values.

M- Million

K- Thousand

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Rate Query (RQMAIN00)

Payment Method screen (PAYMENT)

AR Aging

AR Credit Cards

AR Account screen

AR Transaction Search screen

Posting History screen (POSTHIST)

Transaction Posting Screen

Split Amount screen (FOLSPLIT)

Cashier Closure Summary (CLOCASH)

Reports & Report Forms.

This setting affects the following S&C reports:

Catering Pace / Progress Reports REP_CATERING_PROGRESS.REP
Daily Catering Forecast REP_EV_FORECAST.REP
Function Space Utilization Report REP_FS_UTILIZATION.REP
Meal Type Forecast by Day (BI) REP_MEAL_TYPE_FORECAST_BI.REP
Menu Information Report
REP_MENUINFO.REP
Monthly Catering Forecast
 REP_MONTH_FORECAST.REP
Sales Manager Progress (BI)
REP_MGR_PROGRESS_BI.REP
Catering Progress (BI)
REP_CATERING_PROGRESS_BI.REP

Permissions.

<none>

Other Areas.

<none>
