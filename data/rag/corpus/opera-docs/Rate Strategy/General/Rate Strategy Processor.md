# Rate Strategy Processor

**Topic**: Rate Strategy
**Category**: General
**Source**: Rate Strategy\General\Rate Strategy Processor.md
**Generated**: 2025-10-09T10:55:25.178Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rate Strategy

---

## Documentation Content

# Rate Strategy Processor

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_strategy_processor.htm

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
Rate Strategy Processor

The Rate Strategy Processor is a utility that when activated, no new restrictions are created, but only the implementation of existing set strategies are used for evaluation. Available when the Rates > Rate Restriction application function is set to Y, from the Utilities > Processors > Rate Strategy Processor menu option. The processor can be started, stopped and data relating to the processor (i.e. restrictions) can be refreshed.

Note: When the Rates > Rate Strategy Logging for Reservation Restrictions application parameter is set to N, then logging will not occur in the RESERVATION_RESTRICTIONS_LOG table when the restriction is initiated by the Rate Strategy Processor.
Rate Strategy Processor Screen

Note: OPERA v5.5.0.0+ has the functionality for managing processors across schemas (synonym). Users in one schema can access another schema and select Utilities > Processors and Start and Stop the desired processor, independent of OPERA v5.5.0.0+.

Started By. Schema in which the Rate Strategy Processor has been started.

Started On. Date when the processor was started.

Started At. Time when the processor was started.

Status. Current status of the processor.

Waiting - Processor has been started. It automatically checks for new rate strategies to process every few seconds, or you can select the Refresh Data button to force immediate processing of strategies. Once processing begins, Waiting is replaced by Running.
Running - Processor has been started and has begun regularly checking for rate strategies to process.
See Also

Rate Strategy
Rate Strategy List
