# Internet Protocol Security (IPSec) Configuration

**Topic**: Internet Protocol
**Category**: Configuration
**Source**: Internet Protocol\Configuration\Internet Protocol Security (IPSec) Configuration.md
**Generated**: 2025-10-09T10:55:20.987Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Internet Protocol

---

## Documentation Content

# Internet Protocol Security (IPSec) Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ipsec_configuration.htm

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
Internet Protocol Security (IPSec) Configuration

Transporting secure data between OPERA and IFC8 can be configured to use dynamic keys. For this type of transporting of secure data to be successful, IFC will require the https to have connections setup between the OperaIfcController and the Web Service. This is the standard configuration required for the appserver to be https enabled and the supplied OPERA certificate to be installed.

The appserver and database service need to be setup to handle IPSec (Internet Protocol Security). To configure this for IFC8 and the Controller, follow the listed steps.

Note: If IFC8 and the Controller are on different machines, then both machines will need to have the following steps completed on them.

1. Go to Start > Run, type MMC, and click the OK button.

2. Select File > Add/Remove Snap-in (Ctrl+M).

3. Select the Add button.

4. Click on the IP Security Policy Management standalone snap-in and select the Add button.

5. If not already selected, make sure that the Local Computer option is selected and click on the Finish button.

6. Select the IP Security Policies on Local Computer snap-in and click the OK button.

7. Click on the +, or double-click on the option, to expand the IP Security Policies on Local Computer options.

8. Once the options are displayed in the right-frame, right-click on the Server (Request Security) and select All Tasks > Assign.

9. Once selected, the Policy Assigned column for the Server (Request Security) option is updated to Yes.

10. This machine is now ready to handle IPSec communications.

See Also

Credit Cards Functionality Setup
