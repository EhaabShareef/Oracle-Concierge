# Back Office Interface

**Topic**: Back Office
**Category**: Data Exchange
**Source**: Back Office\Data Exchange\Back Office Interface.md
**Generated**: 2025-10-09T10:55:14.774Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Back Office

---

## Documentation Content

# Back Office Interface

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/interface.htm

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
Back Office Interface

Select Setup > Configuration > External > Back Office > Interface. The Interface option is used to identify the external system to which the program will interface and to determine some basic interface options.  

Note: If a property has the OPP_PMS license active, OPP_S&C license active, OPP_BO add-on license inactive, OPP_EXP add-on license inactive, OPP_ESM add-on license inactive, OPP_COM add-on license active, Commission > Positive Pay Check Export application parameter is inactive, and Exports > Country Export application function is inactive, the Configuration menu option for External will no longer display without any menu options.

Provide the following information on the Interface Setup screen and select the OK button.

Interface Name. Name of the back office product to which OPERA is interfacing. To change the interfaced back office product, select the Chg. Int button and choose from the LOV.

Use Batch Transfer Mode? As part of SID data the interface configuration fields Use Batch Transfer Mode? and Accounting Period Yes/No? (see below) are pre-set to either Y or N to indicate whether or not you want to transfer the information in a batch mode. If you use Batch Transfer Mode, files of the different elements selected for batch transfer will be created. With Batch Transfer Mode, you can define the sequence of transfer items. This allows the user to transfer both the city ledger and revenue files at the same time. Two different files will be created but only one export will occur. If the Use Batch Transfer Mode? field is set to N, you will have to execute two separate transfers, one for City Ledger and one for Revenue transfer. Also, the Interface Setup screen is where the Header and Footer file types will search when setting up that portion of the export file. Any field on or added to the Interface Setup screen is available when setting up the Header record using the view BOF EXPORT HEADER in the export file.

Accounting Period Required? If the option has been activated by setting this field to Y, the interface will prompt you to enter an accounting period each time a transfer is started. The accounting periods are strictly user-definable.

Additional fields are automatically populated depending on the interface and the types of data exported.
List of Interfaces

Click the Change Interface button to open the List of Interfaces screen to select an interface.
Delivery Configuration

Click the Delivery button to open the Delivery Configuration screen to select the record type and destination code for sending the SFTP export file via a secure FTP channel.

OXI Export. Available if the property has an OXI (OPERA Xchange Interface) license. Select this check box if the BOF export file is to be transported via the OXI interface.

Interface. When the OXI Export check box is active, select the down arrow to choose the system with which OXI interfaces.

 Select how to deliver the following records and the destination codes:

Revenue Records
City Ledger Records
Market Records
Statistics Records
See Also

BASS Interface
Concorde Interface
JD Edwards
MAS90 Interface
MICROS-Fidelio Interface
SUN Interface
SUN 4 Interface
SUN 5 Interface
Scala Interface
