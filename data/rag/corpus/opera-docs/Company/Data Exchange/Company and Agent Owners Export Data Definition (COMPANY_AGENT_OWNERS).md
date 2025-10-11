# Company and Agent Owners Export Data Definition (COMPANY AGENT OWNERS)

**Topic**: Company
**Category**: Data Exchange
**Source**: Company\Data Exchange\Company and Agent Owners Export Data Definition (COMPANY_AGENT_OWNERS).md
**Generated**: 2025-10-09T10:55:16.570Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Company

---

## Documentation Content

# Company and Agent Owners Export Data Definition (COMPANY_AGENT_OWNERS)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/company_and_agent_owners_export_data_definition.htm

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
Company and Agent Owners Export Data Definition (COMPANY_AGENT_OWNERS)

This Company and Agent Owners Export provides users with the opportunity to see all current Primary and Secondary Owners of each Company and Travel Agent Profile on-demand. The export can also be used to import all required information into a third party system. This export can be manually run by selecting Miscellaneous>File Export or Configuration>External>Export Files. The file transfer from OPERA to the database is completed by using the OPERA OXI_HUB Interface, with an HTTP address that is setup for the actual export file itself (see Export Files for details).
File Type

COMPANY_AGENT_OWNERS
Views Used by This Export

EXPORT_COMPANY_AGENT_OWNERS.VW
Pre-Export Procedure

<None>
Post Export Procedure

<None>
File Name Formula

'CAO_'||to_char(pms_p.business_date,'MMDDYY')||'EXP'
File Extension Formula

'TXT'
Data Export Columns

Column Name  

Length

Align

Data Type

Prompt

Default

RECORD_TYPE

Variable

L

VARCHAR2

N

0

SOURCE_SYSTEM (OPERA)

Variable

L

VARCHAR2

N

 

BUSINESS_DATE

Variable

L

VARCHAR2

N

 

PROFILE_ID (Name ID)

Variable

L

VARCHAR2

N

 

UDFC40

Variable

L

VARCHAR2

N

 

PROFILE_NAME (Company / Agent Name)

Variable

L

VARCHAR2

N

 

OWNER_CODE

Variable

L

VARCHAR2

N

 

OWNER_NAME (First Name + Last Name)

Variable

L

VARCHAR2

N

 

PRIMARY_YN

Variable

L

VARCHAR2

N

 

PROFILE_RESORT (Resort registered to the Company / Agent Profile)

Variable

L

VARCHAR2

N

 

COMPANY_AGENT_OWNERS File Header and Detail Data

See the Company and Agent Owners Export File Header and Detail Data

See Also

Export Files
