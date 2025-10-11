# Channel Rate Codes

**Topic**: Channel
**Category**: General
**Source**: Channel\General\Channel Rate Codes.md
**Generated**: 2025-10-09T10:55:16.116Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Channel

---

## Documentation Content

# Channel Rate Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/access_codes_tab.htm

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
Channel Rate Codes

The Channel Rate Codes screen is accessed by selecting the Chnl Rates button from the Negotiated Rates Screen (Company or Travel Agent Profile>Option>Neg Rates>Chnl Rates). The Chnl Rates button is available when the OPR<version number>ORS license code is active with an active channel management license code.

Company and Travel Agent profiles can have channel rate codes per channel and profile. Users can also enter all pseudo city codes for each channel and access code. This option is available when the channel management license is active. Access codes provide access from client-defined, third-party programs.

The access codes can also be used for searching for properties on the Property Conversion screen (Setup>Configuration>Channels>Channel Configuration).

Access Code. Select the down arrow to open the access code window to specify the method to access negotiated rates. Select A to have negotiated rates returned based on the access code setup in the Channel Conversion Neg Rate tab. Select R to have negotiated rates based on the Channel converted code. Select C to have negotiated rates based on only the Corporate ID.

Note: In ORS, when the OPR<version number>ORS license code is active, and when the MyFidelio OPX_MYF <version number>license code is active, an automatic subscription is created for the MyFidelio interface when a negotiated rate is added to the profile.
Search Criteria

Channel. Select the channel from the LOV.

Rate Code. Enter the existing rate code, configured for the specific channel.

Access Code. Enter the existing access code.

Not Updated Only. When checked, only the pseudo city codes that have not been updated will display. When unchecked, only the pseudo city codes that have been updated will display.
Grid

Channel. The channel code associated with the access code.

Rate Code. Rate code associated with the access code.

Access Code. Access code.

PCC Updated. If the pseudo city code was updated, the date of the change.

PCC. The text for the pseudo city code.
Creating or Editing Access Codes

When selecting New or Edit, the Access Codes screen appears. At this screen you can create a new access code for the configured channel and create code, or edit an existing one.

Channel. Select the channel for which this access code will be assigned.

Rate Code. Select the rate code associated with the channel. Rate Code LOV displays all negotiated rate codes, but it should not be possible to save the record if the rate code is not enabled for any of the properties  for the channel.

Access Code. Enter the new access code.

PCC. Enter the text description for the pseudo city codes; enter as many as appropriate for the channel and access code.

PCC Updated. Select the check box every time the pseudo city code is changed.
Creating or Editing Channel Rate Codes

From the Channel Rate Codes screen, select the New or Edit button to add or edit a Channel Rate Code. Use the Channel Rates Codes screen to add a profile negotiated rate for multiple channels and properties.

Channel. Select the down arrow and choose the channels for which this profile rate will be assigned.

Property. Select the down arrow and choose the properties from the list of values.

Rate Code. Select the down arrow and choose a rate code from the list of values.

Channel Rate Code. Enter a name for the channel rate code.

Access Code. Enter an associated access code.

Inactive. Select to make the channel rate code inactive.
Channel Negotiated Rate Code Handling in OXI/OXIHUB

When channel negotiated rates for a profile are sent from an interfaced remote OPERA system to MyFidelio, OXI will send a list of properties for which the channel negotiated rates should be exposed. This list will only contain the properties for which the profile is subscribed. OXIHUB inbound processing will replace the properties belonging to the MyFidelio profile with the properties received in the profile message.

When profile messages are sent back from MyFidelio to the interfaced remote OPERA system, only negotiated channel rates for properties known to the remote system will be included.
