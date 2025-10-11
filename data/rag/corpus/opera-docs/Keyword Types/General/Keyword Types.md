# Keyword Types

**Topic**: Keyword Types
**Category**: General
**Source**: Keyword Types\General\Keyword Types.md
**Generated**: 2025-10-09T10:55:21.170Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Keyword Types

---

## Documentation Content

# Keyword Types

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/keyword_type_2.htm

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
Keyword Types

Select Configuration > Profiles > Keyword Types to open the Keyword Types screen to set up keywords that can be attached to a profile (individual, company, agent, source). The Keyword field appears on the Profile screen if the Profiles > Keywords application function is set to Y. Keywords can include Social Security Numbers, Tax Numbers, Corporate ID #, Ticker Symbols, and other information. This field can be used to be filtered or reported on.
Search Criteria

Description. Enter part or the full description to search for.
Search Results Grid

Code. The code that is seen within the Keyword Type list of values on the profile screen.

Description. The description of the keyword type code.

Seq. The sequence/order number of the code; sequence controls the viewing order from the application.
Creating and Editing Keyword Types

To create a new keyword type select the New button. To edit an existing keyword type, highlight your choice and select the Edit button. The Keyword Types - New or Keyword Types - Edit screen appears.

Code. Enter the code that is seen within the Keyword Types list of values.

Note: When the OPR_<version number> ORS license code is active, you can add keywords for new Company and Travel Agent profiles that allow the profiles to be tracked. The keyword type of NEWPROFILE can be added when users create a new profile. This assists during the Match & Merge Process where a) duplicate profiles can be tracked and b) new profiles having the keyword of NEWPROFILE are identified as being new. New profiles with the keyword of NEWPROFILE can also be attached to a major account profile using relationships (Configuration > Profiles > Relationship Types). When users create the keyword type of NEWPROFILE, the Queue Service must be started for this functionality to take effect. A new keyword type of MASTER_ACCOUNT can be added as a keyword for automated linking to all subsidiaries when creating a hierarchical relationship type for the appropriate account type (company-company/agent-agent/source-source). This means that where the parent record has a keyword of type MASTER_ACCOUNT linked to it, this keyword is automatically populated to each record that gets linked as a subsidiary.

Description. Enter the description of the keyword code. For NEWPROFILE keyword type, the description is NEWPROFILE.

Copy to Sub. When the Copy to Sub check box is marked for a keyword type, and a profile has an established Company Master to Company Subsidiary or Company Subsidiary to Company Master relationship, a prompt appears to copy this keyword type to the profiles established within this relationship type. Leaving this check box unmarked does not prompt to copy the keyword type/ keyword to the subsidiary profiles when this keyword type is added to a profile that has the Company Master relationship defined.

Display Sequence. Enter the sequence/order number of the code; sequence controls the viewing order from the application.

See Also

Profile Screen
