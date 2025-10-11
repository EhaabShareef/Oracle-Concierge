# Locked Sessions

**Topic**: Locked Sessions
**Category**: General
**Source**: Locked Sessions\General\Locked Sessions.md
**Generated**: 2025-10-09T10:55:21.347Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Locked Sessions

---

## Documentation Content

# Locked Sessions

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/locked_sessions.htm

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
Locked Sessions

The Locked Sessions utility is located at Utilities>Session Statistics>Locks button and displays both the Blocking and Current Locked sessions.
Blocking Locks Tab Screen

Blocking Locks happen when two or more different sessions are trying to acquire a lock on the same object.

Blocking Locks Grid

Instance ID. Number of instances your session is appears. In a rack environment, a session could appear multiple number of times.

Session ID (SID). ID number assigned to that specific session. Every time a new session is started, a unique identifier number is assigned to the session.

Status (S). Displays the status of the session as Inactive (I) or Active (A).

Schema. Name of the structure of a database system that defines the tables, the fields in each table, and the relationships between fields and tables the session was using.

Terminal. Registered terminal name of where the session was opened and used from.

Client Info. Information that pertains to the client of the session. This information includes the Property name, product application they are currently or were using when the session was active, AUDSID number, etc.

Module. Displays the module name the session is using inside of the product application.

Machine. Machine name of where the product application, module, and schema are stored on and being used from.

Object Name. Name of the object that is locked.

Object Row ID. Identifier of the row where the lock is occurring.
Buttons

Details. Displays the Details pertaining to the blocking lock (See Session Statistic Details for information).
Current Locks Tab Screen

Current Locks are acquired locks that occur on different objects.

Session ID (SID). ID number assigned to that specific session. Every time a new session is started, a unique identifier number is assigned to the session.

Instance ID. Number of instances your session is appears. In a rack environment, a session could appear multiple number of times.

OS User. Displays the user name who is signed into that particular operating system.

Machine. Machine name of where the product application, module, and schema are stored on and being used from.

Object Name. Name of the object that is locked.

Owner. Name of the structure of a database system that defines the tables, the fields in each table, and the relationships between fields and tables the session was using.

Lock Type. Signifies the type of lock that has been acquired. The following is a sample list of what may appear in this column.

TX - TX lock is a row transaction lock.
TM - TM lock is a Data Manipulation Language (DML) lock. It's acquired once for each object that's being changed.
UL - User defined lock.
Lock Mode. Signifies the exclusivity of the lock. The following is a list of the lock mode values and descriptions.

1 - Null mode
2 - Sub-Share
3 - Sub-Exclusive
4 - Share
5 - Share/Sub-Exclusive
6 - Exclusive

See Also

Session Statistics
Session Statistic Details
