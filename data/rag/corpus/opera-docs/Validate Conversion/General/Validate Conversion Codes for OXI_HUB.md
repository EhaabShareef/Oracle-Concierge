# Validate Conversion Codes for OXI HUB

**Topic**: Validate Conversion
**Category**: General
**Source**: Validate Conversion\General\Validate Conversion Codes for OXI_HUB.md
**Generated**: 2025-10-09T10:55:28.735Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Validate Conversion

---

## Documentation Content

# Validate Conversion Codes for OXI_HUB

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/validate_conversion_codes_for_oxi_hub.htm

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
Validate Conversion Codes for OXI_HUB

Validation of conversion codes is available only in Global mode. Validation is used once the interface has been configured by the installation specialist. Once all the conversion codes have been entered the validation will show invalid configuration set up. See below sample for choice of validation to run.

Example:  Message prompt after selecting Validate button from conversion codes screen.

Example:  The rate code conversions in ORS contain rate codes A, B, C. Property FDH selects only rate code A. Property FDH1 selects rate code B and C. This shows that we cannot assume that all values from the global template are selected for all properties, and therefore a validation mechanism is used to verify whether the properties have the global values configured or not.

After entering all global conversions, select the Validate button
The Validate utility prompts you with a dialogue and a section of All Properties or Only properties without global values.
If you select All Properties OXI_HUB will print a summary of configured conversions for all properties linked to this interface. This is useful to see an overall summary of the configuration settings. Select Report button to generate a PDF report.
If you select Only properties without global values, select Report button to generate a PDF report. OXI_HUB will then perform the following checks:
Check one property after another that is configured for this interface ID. Check for each property whether it has all entered global conversion codes selected in its property configuration tables.
If yes, the property is ok and OXI_HUB will skip to the next one
If no, the property will be displayed on the list as discrepant, indicating that a conversion code is not valid
As action following this report you should assign property- specific conversions for each discrepancy indicated
Once you have selected the type of validation a list of values for all properties will be available. Select all or choice properties to validate. Select OK button to start the validation.

Example:  Screen shot of Validation where you can select one or multiple properties.

Example:  A PDF generated file - for a validation selection of Only properties without global conversions.
