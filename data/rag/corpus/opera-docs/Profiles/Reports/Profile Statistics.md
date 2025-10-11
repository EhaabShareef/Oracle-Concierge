# Profile Statistics

**Topic**: Profiles
**Category**: Reports
**Source**: Profiles\Reports\Profile Statistics.md
**Generated**: 2025-10-09T10:55:24.599Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Statistics

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_statistics.htm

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
Profile Statistics

The Central Systems Profile Lookup Statistics (Stats) are available when the OPR<version number>ORS license code is active. These stats provide Summary and Detail information on Merge Rules validation, allowing clients to evaluate the number of profile lookups done and the value of specific merge rules in returning profiles. The data displayed comes from the following tables: central_lookup_stats and central_lookup_stat_details.

Access the screen that allows you to filter for the profile statistics you desire by selecting Miscellaneous > Profile Stats. The Profile Stats screen appears. Here you can filter by property or user, viewing the number of profiles that were looked up and those that were successful or had failed. Other filter criteria is available that provides additional information.

For the lookup data to populate the grid, the application setting Global > Profile > Setting > Central Lookup Stats must be activated. Three options are available: Y/N/D.

Y (Yes) - Central Lookup Statistics are calculated.
N (No) - Central Lookup Statistics are disabled.
D (Details) - Central Lookup Statistics and their details are calculated.  This option creates one record for each central lookup, showing the criteria requested in the lookup and the number of profiles that match the criteria.Search Criteria

Define the type of Profile Stats you want to view by selecting one of the option buttons: Lookup, Merge Rule, or Merge User (each is explained in more detail below). Depending upon the option button selected, certain options and fields are available. Enter the search criteria and select the Search button. Your results appear in the grid.

Property LOV. (Available when the Lookup or Merge Rule Stats option button is selected.) Select the property whose stats you want to view.

Property. (Available when the Lookup Stats option button is selected.) Select the Property option button to sort the grid lookup information by property name. Lookup statistics appear for that property.

User. (Available when the Lookup Stats option button is selected.) Select the User option button to sort the grid information by user name. This is the person who did the lookup. Lookup statistics appear for that user.

Date From/To. Select the date range for the lookup statistics you want to view.

Note: Due to the large number of records returned with profile stats lookup, the "To Date" field will default to the end of the month.

Name Type. (Available when the Lookup or Merge Rule Stats option button is selected.) Select the type of profile you want to view lookup stats for, such as Company, Individual, Group, Source, or Travel Agent.

Summary. (Available when the Merge Rule or Merge User option button is selected.) The Summary option button displays general merge information. See Merge Rule or Merge User below for more details.

Standard. (Available when the Merge Rule or Merge User option button is selected.) The Standard option button displays more specific merge information. See Merge Rule or Merge User below for more details.

Details. (Available when the Merge Rule option button is selected.) The Details option button displays more detailed information. See Merge Rule below for more information.
Buttons

Summary. (Available when the Lookup Stats option button is selected.) Displays a summary of the number of lookups for the selected property. See Lookup Stats below.

Standard. (Available when the Lookup Stats option button is selected.) Displays the lookup criteria and number of profiles returned for the selected property. See Lookup Stats below.
Lookup Stats

This option displays the number of lookups made for a property or by a user. Other criteria includes the success or failure of the lookup and dates.

Select the property from the LOV whose lookup statistics you want to view.
Enter the Date Range of the lookups.
Select the option button of how you want the table sorted: Property or User.
Select the type of profile from the Name LOV that you want to view.
Select either the Summary button or Standard button to display the results.Lookup Stats Results Grid

Property or User Option button/Summary Button

Property or User - Property where the lookups occurred, or the name of the user who did the lookups.

Month/Year - The month and year the lookups occurred.

#Lookups - Total attempts of lookups.

#Successful - Number of lookups that returned at least one profile.

#Failed - Number of lookups with search criteria that returned no profiles.

#Errors - Number of errors, such as if user attempted to look up with only two fields populated and three are required, or if there was an Oracle error.    

Property or User Option button/Standard Button

Property - Property where the lookups occurred.

Date - Month/day/year for when the lookups occurred.

Name/Type - The type of profile looked up.

Lookup Criteria - The criteria used to look up the profile.

User - The name of the user who looked up the profiles.

#Profiles - The number of profiles returned.
Merge Rule

This option displays the merge rule used for the profile lookup. This will provide statistics on which merge rules are validated up until the points are equal to, or greater than, the upper threshold. The sequence number identifies the order in which the merge rules were validated.

Select the property from the LOV whose merge rule statistics you want to view.
Enter the Date Range of the lookup merge rule statistics.
Select the type of profile from the Name LOV that you want to view.
Select the option button for how you want to view the table: Summary, Standard, or Details.Merge Rule Results Grid

Summary Button

Merge Criteria - Data fields that need to be met to obtain your defined weighing points.

Count - The count per merge criteria.

Standard Button

Property - Property where the merge rule was applied to the profile. Highlighting a property in the grid and selecting the Details button will display the details of the property, including the merge criteria for the record.

Merge Criteria - Data fields that were used to obtain your defined weighing points.

Import Date - The date on which the profiles (merged) have been received.

Count - The count per merge criteria.

Points - The points weighed during the merge process for the threshold (the minimum or maximum points a profile has to achieve in order to be matched) and for the matches (defined by the user and set according to the data field/combination of data fields that the user selected during setup).

Details Button

The details view represents the detailed view of a single property.

Property - Property where the merge rule was applied to the profile.

Merge Criteria - Data fields that were met to obtain your defined weighing points.

Points -  The points weighed during the merge process for the threshold (the minimum or maximum points a profile has to achieve in order to be matched) and for the matches (defined by the user and set according to the data field/combination of data fields that the user selected during setup).

Seq - The order in which the merge rules were validated.

Total Points - The total number of points weighed for this merge rule.
Merge User

This option displays the user who performed the profile lookup and then either merged the profile or inserted new data. The resulting information provides specifics of the ORS Profile and the external system Profile processed. The table name where the data is pulled from is profile_stage_user_stats.

Select the user from the LOV whose statistics you want to view. The User LOV contains the name of the users having Match N' Merge User Permission.
Enter the Date Range of the lookups.
Select the type of action: Merged or Inserted from the Action LOV.
Select the option button for how you want to view the table: Summary or Standard.Merge User Results Grid

Summary Button

User - Name of the user who performed the merge or inserted new data.

Date - Date when the action was done on the profile.

Count - The count per merge criteria.

Merged - Number of profiles merged.

Insert - Number of profiles where new information was added.

Standard Button

User - Name of the user who performed the merge or inserted new data.

Date - Date when the action was done on the profile.

ORS Name - Name of the user in ORS who performed the action to the profile.

PMS Name - Name of the user in PMS who performed the action to the profile.

Action - The action done to the profile: merge or new data added.

See Also

Merge Rules in ORS
