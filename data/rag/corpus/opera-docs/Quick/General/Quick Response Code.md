# Quick Response Code

**Topic**: Quick
**Category**: General
**Source**: Quick\General\Quick Response Code.md
**Generated**: 2025-10-09T10:55:25.077Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Quick

---

## Documentation Content

# Quick Response Code

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/quick_response_code.htm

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
Quick Response Code

A Quick Response (QR) code is dynamically generated and populated in every fiscal document along with the CODIGO code using the API in the database and the .rdf file, which includes the parameter values to populate the QR code image. The QR code on the fiscal document provides easy access to certain information through an electronic device with scanning capabilities such as a smartphone.

Folio stationery values can be customized to populate the QR code with the values such as Property Tax No, Legal Owner, Fiscal Bill No, and so on. The values are converted to a QR code image on the printed document. The QR code can be placed in the folio header, folio details, or folio footer section; however, the parameter values to generate the QR code are limited to its location. For example, if the QR code is located in the folio header, the parameters/fields located in the folio header can be used to generate the QR code. Any field that belongs to the folio detail or in the folio footer cannot be used in the QR code generation if the QR code is located in the header.

Four error correction capability levels exist on QR code configuration that can be used to recover data if the QR code is ever damaged or dirty. To select the error correction level, various factors such as the operating environment and QR code size need to be considered:

Level L – Approximately 7% damage
Level M – Approximately 15% damage
Level Q – Approximately 25% damage
Level H – Approximately 30% damage
Each level adds increasing amounts of backup data depending on how much damage the QR code is expected to sustain in its intended operating environment. Raising the level improves the error correction capability but increases the QR code density and printing size.
