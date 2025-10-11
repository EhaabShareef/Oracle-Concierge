# Interface Rules in OXI HUB

**Topic**: Interface
**Category**: Data Exchange
**Source**: Interface\Data Exchange\Interface Rules in OXI_HUB.md
**Generated**: 2025-10-09T10:55:20.938Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Interface

---

## Documentation Content

# Interface Rules in OXI_HUB

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/interface_rules_in_oxi_hub.htm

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
Interface Rules in OXI_HUB

In OXI_HUB>Interface Configuration>Interface Rules

Interface rules determine whether a particular profile data item should be updated during data transmission to or from ORS. Interface Rules are applied on global level only and can be set differently between the profile types. For the standard interfaces OXI-OPERA, OXI-V6, OXI-V7, and OXI-CLS the configuration is preset during installation. You can add user defined fields (UDFs) from the ORS database to the already configured data items, as long as the external system field for the proper mapping is known.

Interface rules work in conjunction with ORS Profile business events for profile data transmission from ORS to the external system.

Note:  The profile type CRO, which comes as part of each reservation from ORS, is for the caller ID that was used to create/update the reservation. The caller ID is handled like a mini profile and therefore this information is seen as a profile type.

Click here for a full list of the Interface Rules.

Search Fields

Stay. Select this option to set interface rules for stay data of checked out guests that is sent from the properties to ORS.

Reservation. Select this option to set interface rules for Reservation data.

Profile. Select between profile types guest, source, travel agent, company, and group for the setup of interface rules.
Buttons

New. Create a new interface rule for the selected profile type. This is only available for UDFs.
New, Edit or Delete Interface Rules

Select the New button to create a new interface rule or the EDIT button to modify or view an existing one.

Note: In GHA mode profile business events are processed once per subscribed external database. Additionally, when in GHA mode, a lamp displays on the Interface Rules screen to remind the user of this functionality. The message contains the following text: "GHA Mode - Profile messages will be sent only once per database."

With these processed Profile messages, they will include all Travel Agent, Company, and Source profiles that do and do not have a GHA Primary Membership attached to them. But, for Individual Profiles to be included in the processed message, they must have a GHA Primary Membership attached to them. Individual Profiles without a GHA Primary Membership will not be included in the messages.

Fields

Display Name. This is the data element for which the interface rule is set and is preset for our generic interfaces. The display is in alphabetical order. For the addition or a new UDF, an LOV with available valid UDFs from the NAME table in ORS is provided.

External Column. The external system column name that corresponds to the ORS column name. This is preset for our generic interfaces. For the UDF interface rules you have to know the column name and enter a correct value here, as no validation will take place at this time.

External Table. The external system column name that corresponds to the ORS column name. This is preset for our generic interfaces. For the UDF interface rules you have to know the table name and enter a correct value here, as no validation will take place at this time.

To ORS. Rule for profile data transmittal from external system to ORS. A list of values provides the following options:

ALWAYS - external data will always overwrite ORS data in this field. A profile's credit card or membership number will not be overwritten but will be appended to, even if this setting is ALWAYS. For the data element Last Name, the settings is defaulted to ALWAYS and cannot be overwritten.
NEVER – external data will never overwrite ORS in this field, nor will it be displayed on the ORS Match & Merge screen. If NEVER is set to a field that is used as match criterion, the value is not considered in possible matches in the ORS profile management.
WHEN BLANK – external system data will only update ORS data if this field is blank in the ORS profile. If the field is populated in ORS, the system will not overwrite this information.
To External. Rule for profile data transmittal from ORS to external system. A list of values provides the following options:

ALWAYS – ORS data will always be sent to the external system for this data element.
NEVER – ORS data will never be sent to the external system for this data element.
Active Y/N. Select this check box to activate this rule.

If a non-critical field (i.e. Birthday) is inactivated by removing the check mark, the interface no longer looks for it.
OXI_HUB will default all columns to active.
Interface Rules for OXI-V6 and OXI-V7
Master Accounts

The ability to transfer data for Master Accounts is now available in OXI-V6 and OXI-V7 interfaces. The Interface Rules in OXI_HUB has new entry for Company, Group, Source and Travel Agent profiles only. Master Account information can be transmitted from PR_SUP fields to the KEYWORD type of MASTER_ACCOUNT.

Example: V6 Interface Rules selected under Company profile.

Example screen shot is showing Company profile selected with the Master Account entry highlighted. The example is showing that the information for Master Account with Company profiles will never be sent or accepted data. The rule is active. Passing of the Master Account data can be changed by Editing the rule and modifying the columns (To ORS and To External).
Central Protected Profiles

Profiles can be Central Protected in ORS and sent to V6 or V7 PMS properties. If users at the property level make changes to the profile, the profile uploads to ORS where no changes will be acknowledged. The profile returns to PMS without changes.

The Interface Rule configuration in OXI- V6 follows:

Select Profile Guest option button.
Select the New (or Edit) button.
Display Name. Enter PROTECTED.

ORS Column. Enter PROTECTED.

External Column. Enter your user-defined column name. Example: PROTECTED. Create a new field with a field length of (C,1) or (CENTRAL,7) in the PMS V6 column, in the table GAESTEST. When a central protected profile is sent to V6, this field will display on the V6 Profile Screen as either C or CENTRAL, based on your configuration. When a profile is sent to V6 that is not central protected, the field will display N.

External Table. Enter GAESTEST.

To ORS. Select NEVER.

To External. Select ALWAYS.

Active Y/N. Default Y is selected.
