# Automatic Closure of Open Cashiers

**Topic**: Automatic Closure
**Category**: General
**Source**: Automatic Closure\General\Automatic Closure of Open Cashiers.md
**Generated**: 2025-10-09T10:55:14.634Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Automatic Closure

---

## Documentation Content

# Automatic Closure of Open Cashiers

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/automatic_closure_of_open_cashiers.htm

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
Automatic Closure of Open Cashiers

Automatic Closure of Open Cashiers is available when the End of Day > Auto Close Cashiers application parameter is set to Y.

With this feature, OPERA searches for any open cashiers other than the default End of Day Routine cashier. If there are other open cashiers, OPERA will list the cashier numbers. Select OK. (You must have the End of Day > Automatic Closure of Open Cashiers to OK this procedure. Check with your System Administrator if you cannot automatically close open cashier.)

OPERA then prompts if you would like OPERA to automatically close them. To continue, choose Yes.

Warning: If you choose No, the End of Day Routine session will end immediately.

The message: Cashier has been closed. Please log back into Cashiering appears to users having a cashier ID that is automatically closed.

Note: It is possible that the same cashier ID is being used by different users at multiple properties in a multi-property environment.  With the appropriate permissions, these users can perform cashiering transactions at properties other than the property where they are logged in. In this case, when End of Day processing at another property automatically closes the shared cashier ID, the prompt will not be displayed to users at different properties unless the user has an outstanding balance for that cashier ID at the property where End of Day processing is being performed.
