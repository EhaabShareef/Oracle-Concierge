# SMTP Configuration

**Topic**: Smtp
**Category**: Configuration
**Source**: Smtp\Configuration\SMTP Configuration.md
**Generated**: 2025-10-09T10:55:27.400Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Smtp

---

## Documentation Content

# SMTP Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/advanced_email_delivery.htm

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
SMTP Configuration

The Advanced Email Delivery functionality utilizes the OPERA Application server for delivery instead of the database server.

This email configuration allows you to specify your own Simple Mail Transfer Protocol (SMTP) server for email delivery to be compliant with Domain Based Message Authentication, Reporting and Compliance (DMARC).  DMARC is configured at the SMTP server level and verifies that the sending SMTP server domain corresponds with the sender’s e-mail domain.

Configuration for version 5.6.19.19

Configuration for versions 5.6.27 and higher
