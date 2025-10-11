# PREVAILING RATE CODE Application Setting

**Topic**: Prevailing Rate
**Category**: Application Settings
**Source**: Prevailing Rate\Application Settings\PREVAILING RATE CODE Application Setting.md
**Generated**: 2025-10-09T10:55:24.219Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Prevailing Rate

---

## Documentation Content

# PREVAILING RATE CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/prevailing_rate_code_param.htm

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
PREVAILING RATE CODE Application Setting

Group.  RATES

Type.  Setting

Application.  PMS

                     ORMS

Description. The rate code that will be referenced in the sell process as the 'Prevailing' Rate. The Rate Code defined here signifies to OPERA which rate code to update/create rates against when receiving from TLP the proposed Bid Prices/Hurdles.

Internal Name. PREVAILING_RATE_CODE

Property Determination. The prevailing rate code identified by this setting tells OPERA which rate code will hold the rate amounts (prevailing rates) created or updated based on the length of stay hurdle/bid prices from ORMS or the legacy revenue management system TLP. The prevailing rates are calculated automatically and dynamically by OPERA's Rates by Day by Room Type by LOS process. For this reason, for a rate code to be selected as the prevailing rate code via the RATES > PREVAILING RATE CODE application setting, the rate code must meet the following criteria:

It must not have rate details configured.
If the Rates>Rate Tiers application function is set to Y for the property, the rate code must not be flagged as Tiered.
The rate code must be of the same currency as the Yield Currency Code, set by the GENERAL > YIELD CURRENCY CODE application setting, available when the ORMS OPO_, OPK_, and OPH_ license codes are active, or the TLP OPP_OPUS add-on license is active. If the property is not using ORMS or TLP, the rate code must be of the same currency as the property's default currency.

Activation / Inactivation Rules. 

<none>

Available Values.

Configured active rate codes that do not have any rate details defined, are not marked as Tiered rates, and are of the same currency as the YIELD CURRENCY CODE.

Add On Licenses/Country Specifics.

Available when the when the ORMS OPO_, OPK_, and OPH_ license codes are active, or the TLP OPP_OPUS add-on license is active.

Other Application Settings.

Visible when PREVAILING RATE application function is active.

Affected Areas

Menus / Screens / Fields.

Configuration > Setup > Business Events > Configuration > External System = Channel > Module = Rate > Apply Prevailing Rates

 

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
