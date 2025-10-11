# Considerations when Upgrading from One Version to Another

**Topic**: Considerations When
**Category**: General
**Source**: Considerations When\General\Considerations when Upgrading from One Version to Another.md
**Generated**: 2025-10-09T10:55:16.986Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Considerations When

---

## Documentation Content

# Considerations when Upgrading from One Version to Another

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/considerations_when_upgrading_from_one_version_to_another_23474.htm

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
Considerations when Upgrading from One Version to Another

To ensure that the integrity of the translation is maintained, and assuming that you are working in one of those countries that are running a version in another language other than English, it is essential to follow the subsequent steps. An additional assumption is that this process would be completed by a particular region or office that was responsible for selective languages.

Using the pristine environment where you completed the translation of the applicable languages, this should be upgraded to the latest version. For our example this will be Version 4.03 to Version 5.0.00.01

Copy the English Delta file v500001_tstudio_upgrade.zip into a temp folder and extract it.

Select menu option Translation Studio and login to the Translation main screen. Select the Import button top open the Import screen. Select the Read Me button for import instructions. Perform the Version Upgrade import. (See Import, above, for details.)

Once the above has been accomplished you are now ready to complete the translation in the normal fashion. To perform the translation in an optimal time frame Oracle recommends that within the translation sheet you search on the Version list of values and reference the new version or alternatively search for those messages that have not been previously translated. Refer to the Search Criteria topic.

After the translation has been completed it will then be necessary to select the Export button in order to prepare the file for deployment into those properties being upgraded. Refer to the Export topic, above, for details.

New sites that are either upgraded or installed with the latest OPERA Hotel Edition version must have the respective translation file implemented. This implementation is to be done by the respective region.

Note: If you upgrade a site that is using the national language and you do not import the newly translated file, the screen, forms and messages will appear with mixed English and national language text. It is therefore important that time is scheduled for this translation task immediately after the official release of a new version.

See Also

Introduction to the Translation Studio
Getting Started with the Translation Studio
Translation Studio Logon
Translation Main Screen
Translation Functions
Implementation
Consideration when Upgrading from One Version to Another
Translation Studio Initial Installation Flow Chart
Translation Studio Version Upgrade Flow Chart
Hints and Instructions
