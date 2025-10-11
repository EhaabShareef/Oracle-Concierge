# Spanish Country Statistics (INE) Export Data Definition

**Topic**: Spanish Country
**Category**: Reports
**Source**: Spanish Country\Reports\Spanish Country Statistics (INE) Export Data Definition.md
**Generated**: 2025-10-09T10:55:27.464Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Spanish Country

---

## Documentation Content

# Spanish Country Statistics (INE) Export Data Definition

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/spanish_country_statistics_(ine)_export_data_definition.htm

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
Spanish Country Statistics (INE) Export Data Definition

The Spanish Country Statistics (INE) export provides details about statistics for specific source codes as well as revenue information. The export is available when the Exports > Country Exports application parameter is set to Y, the add-on license OPP_EXP is active, and the Country Mode is ES. The export can be run automatically by the End of Day procedures. The export can be run manually for any date up to and including the current business date by selecting the Miscellaneous > File Export > Country menu option or the Configuration > External > Country Export menu option.

File Type

ES_INE
Description

Spanish Country Statistics (INE)
Export Type

ES_INE
Export View

EXP_ES_INE_BASE
Night Audit Export

N
XML Export

Y
Pre Export Procedure

The pre-export procedure (exp_country_es.exp_create_ine) populates a temp table with the export data and retrieves the next sequence number for file naming.
Post Export Procedure

The post-export procedure (exp_country_es.post_export) cleans up the data added to the temp table by the pre-export procedure.
Parameter Form

exp_month
Export File Details

The export consists of the following sections/elements under the root element <ENCUESTA>.
<ENCUESTA>
<CABECERA>

This is information about the hotel with the data mostly coming from the RESORT table except for the following:

CIF_NIF: Application setting PROPERTY_TAX_ID.
TIPO: Hard-coded to 'Hoteles'.
HABITACIONES: This is from the RESORT table, not from the number of rooms configured in OPERA. This is the Total Rooms field in Property Configuration PLAZAS_DISPONIBLES_SIN_SUPLETORIAS: export definition SUPPLEMENTARY_BEDS.<ALOJAMIENTO>

This is a country statistic and the main source for this section is RESERVATION_STAT_DAILY.

For each country used within the month, there is one <RESIDENCIA> element.

Within <RESIDENCIA>, there is one of either <ID_PAIS> (if the country is not Spain=ES) or <ID_PROVINCIA_ISLA> (which is the province or island if the country is Spain).

Also within <RESIDENZIA>, there is one <MOVIMIENTO> element for each day that country/province was used in the month.

There are two Export Definitions defining the default values for country and province/island for a reservation.
<HABITACIONES>

This is a room occupancy statistic and the main source for this section is REP_MANAGER.

There is one <HABITACIONES_MOVIMIENTO> element for each day of the month, even if there were no reservations on that day.
<PRECIOS>

This is a revenue statistic broken into segments and the main source for this section is SOURCE_STAT_DAILY.

The segments represent the source of the reservation or revenue.

There are several Export Definitions, one for each segment, except for segment OTROS (= others).

To ensure that all the <PCT_...> elements add up to 100%, any rounding differences are added to the element <PCTN_HABITACIONES_OCUPADAS_OTROS>.

The <PRECIOS> element is not mandatory (that is, it is not present if there are no records in SOURCE_STAT_DAILY for the month).
<PERSONAL_OCUPADO>

This counts the number of employees. All three sub-elements are defined by Export Definitions:

EMPLOYESS_UNPAID
EMPLOYESS_FULL_TIME
EMPLOYESS_PART_TIME
The <PERSONAL_OCUPADO> element is not mandatory (that is, it is not present unless at least one of the relevant Export Definitions is defined).
Naming Convention of the Result File

ENCUESTABCNMA23122013.XML

Where:

ENCUESTA is always fixed text (constant)
BCNMA is the RESORT CODE
23122013 is the export DATE in format (‘DDMMYYYY’)
