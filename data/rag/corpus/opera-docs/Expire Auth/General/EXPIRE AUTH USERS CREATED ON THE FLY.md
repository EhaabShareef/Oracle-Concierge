# EXPIRE AUTH USERS CREATED ON THE FLY

**Topic**: Expire Auth
**Category**: General
**Source**: Expire Auth\General\EXPIRE AUTH USERS CREATED ON THE FLY.md
**Generated**: 2025-10-09T10:55:19.142Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Expire Auth

---

## Documentation Content

# EXPIRE AUTH USERS CREATED ON THE FLY

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/expire_auth_user_param.htm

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
EXPIRE AUTH USERS CREATED ON THE FLY

Group.  OWNERSHIP

Type.  Parameter

Application.

OVOS

Description. This parameter causes Authorized Users created 'on the fly' to be deleted during the night audit if their reservation has been checked out.

Internal Name. EXPIRE_AUTH_USER

Property Determination. With the activation of this parameter, once this reservation checks out and assuming there are no other pending friends and family reservations for this guest & unit, the guest will be deleted from authorized users of the contract during the night audit.

When a guest is added as an authorized user on the fly, they will also be deleted from the contract in the following situations:

-Room Move

-Reservation is deleted

-Reservation is a No Show or Cancelled (deleted from the contract during the night audit after the departure was scheduled.)

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Ownership>Update Contracts

Ownership>Update Contracts>Fractional

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
