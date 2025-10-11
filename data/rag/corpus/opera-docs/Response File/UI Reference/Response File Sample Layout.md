# Response File Sample Layout

**Topic**: Response File
**Category**: UI Reference
**Source**: Response File\UI Reference\Response File Sample Layout.md
**Generated**: 2025-10-09T10:55:26.172Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Response File

---

## Documentation Content

# Response File Sample Layout

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/response_file_sample_layout.htm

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
Response File Sample Layout

<? xml version = "1.0" ?>

<command>[PRINT FACTURA| PRINT CREDIT BILL|PRINT INFO FOLIO|PRINT DAILY CLOSE|PRINT SHIFT CLOSE]</command>

<head>

<message_status>[OK | ERROR]</message_status>

<message>
	message
</message>

</head>

<body>

<fiscal_folio_number>
	number
</fiscal_folio_number>

<fiscal_queue>
	queue
</fiscal_queue>

<fiscal_total_info>
	in_net_amount
	in_gross_amount
	total_nontaxable
	in_tax1
	in_tax2
	in_tax3
	in_tax4
	in_tax5
	in_tax6
	in_tax7
	in_tax8
	in_tax9
	in_tax10
	in_coll_tax1
	in_coll_tax2
	in_coll_tax3
	in_coll_tax4
	in_coll_tax5
</fiscal_total_info>

</body>

See Also

Fiscal Printer Requirements
