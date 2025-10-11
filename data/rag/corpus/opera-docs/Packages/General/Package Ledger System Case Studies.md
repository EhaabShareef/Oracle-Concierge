# Package Ledger System Case Studies

**Topic**: Packages
**Category**: General
**Source**: Packages\General\Package Ledger System Case Studies.md
**Generated**: 2025-10-09T10:55:23.713Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Packages

---

## Documentation Content

# Package Ledger System Case Studies

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/package_ledger_system_1.htm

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
Package Ledger System Case Studies

The following five case studies are examples of the package ledger system. These case studies assume that the following rate code and transaction codes are configured at the property.

Rate code RACK is configured and the rate amount is $200.00.
1006 is the transaction code for Room Revenue / Accommodation.
8000 is a wrapper transaction code associated with a package wrapper group. (See What Is a Wrapper, below.)
4000 is the transaction code for Breakfast and Dinner ($20.00 each). Package Price = 20.00, Allowance = 20.00.
747 is the Package Profit code.
757 is the Package Loss code.
In addition, it is assumed that:

Post Next Day cannot be selected unless Allowance is also selected.

Both Add Rate Separate Line and Allowance cannot be selected.
For Included in Rate, Add Rate Combined Line, and Add Rate Separate Line, only one may be selected.
The following are the Package Code parameters for each of the case studies.

Case

Element Name

Included in Rate

Add Rate Combined Line

Add Rate Separate Line

Allowance

Post Next Day

1

Breakfast

Y

N

N

Y

Y

2

Breakfast

N

Y

N

Y

Y

3

Dinner

N

Y

N

Y

N

4

Dinner

N

Y

N

N

N

5

Dinner

N

N

Y

N

N

Debits and credits are summarized in a table for each case study; below the table is the spreadsheet from which the data values were pulled, followed by screen shots showing the applicable package code and rate code configuration.
Case Study One (During End of Day Function)

Breakfast package element will be included in the price of the rate code to which it was attached. Allowance will be generated during the end of day process in preparation for consumption the next day. A single line entry will appear on the folio for the rate and package consolidated together.

The example shown is for a two-night stay. The allowance will be created during the first end of day process and therefore on running the end of day process on the second night as only $10.00 of breakfast was consumed an internal posting to 747 (package profit transaction code assigned to the package element) posted a positive $10.00.

Transaction Code

Guest Debit

Guest Credit

Package Debit

Package Credit

Revenue Amount

End of Day Process 1

8000 - Wrapper

200.00

 

 

 

 

8000 - Wrapper

 

 

 

180.00

 

1006 - Accom

 

 

180.00

 

180.00

4000 - Allowance

 

 

 

20.00

 

End of Day Process 2

4000 - Consumed

 

 

10.00

 

10.00

747 - Pkg Profit

 

 

10.00

 

10.00

8000 - Wrapper

200.00

 

 

 

 

8000 - Wrapper

 

 

 

180.00

 

1006 - Accom

 

 

180.00

 

180.00

4000 - Allowance

 

 

 

20.00

 

4000 - Consumed

 

 

20.00

 

20.00

9000 - Cash Paid

 

400.00

 

 

 

Totals

400.00

400.00

400.00

400.00

400.00

Case Study Two

Breakfast package element will be added to the price of the rate code to which it was attached. Allowance will be generated during the end of day process in preparation for consumption the next day. A single line entry will appear on the folio for the rate and package consolidated together.

In this example the package element was configured to have an allowance amount greater than the package element price. Therefore the guest was allowed to consume up to $23.00 (if the allowance is $23.00 and $23.00 is consumed, there is no package profit, there is a package loss since any amount above the package price up to the allowance amount cannot be posted to the guest ledger/bill; only the amount consumed above the package allowance can be posted to guest ledger/bill as an overage). Although $20.00 was allocated internally, as the guest consumed $23.00, upon checkout a corresponding posting for the additional $3.00 was made to 757 (package loss transaction code assigned to the package element).

Transaction Code

Guest Debit

Guest Credit

Package Debit

Package Credit

Revenue Amount

8000 - Wrapper

220.00

 

 

 

 

8000 - Wrapper

 

 

 

200.00

 

1006 - Accom

 

 

200.00

 

200.00

4000 - Allowance

 

 

 

20.00

 

End of Day Process

4000 - Consumed

 

 

23.00

 

23.00 

757- Package Loss

 

 

-3.00

 

-3.00

9000 - Cash Paid

 

220.00

 

 

 

Totals

220.00

220.00

220.00

220.00

220.00

Case Study Three

Dinner package element will be added to the price of the rate code to which it was attached. Allowance will be generated upon check-in, and then during the end of day process for each additional night that the guest stays. A single line entry will appear on the folio for the rate and package consolidated together.

The example shown is for a one-night stay. As the allowance is for the same day, the allowances will be created upon check-in in preparation for consumption prior to the end of day process, and as only $10.00 of Dinner was consumed an internal posting to 747 (package profit transaction code assigned to the package element) posted a positive $10.00.

Transaction Code

Guest Debit

Guest Credit

Package Debit

Package Credit

Revenue Amount

Check In

4000 - Allowance

 

 

 

20.00

 

4000 - Consumed

 

 

10.00

 

 10.00

End of Day Process

8000 - Wrapper

220.00

 

 

 

 

8000 - Wrapper

 

 

 

200.00

 

1006 - Accom

 

 

200.00

 

200.00

Check Out

747 - Pkg Profit

 

 

10.00

 

10.00

Totals

220.00

 

220.00

220.00

220.00

Case Study Four

Dinner package element will be added to the price of the rate code to which it was attached. No allowance will be generated and revenues will be posted during the end of day process. In this example irrespective of whether dinner is taken or not it will always be classified as consumed. A single line entry will appear on the folio for the rate and package consolidated together.

Transaction Code

Guest Debit

Guest Credit

Package Debit

Package Credit

Revenue Amount

End of Day

8000 - Wrapper

220.00

 

 

 

 

8000 - Wrapper

 

 

 

220.00

 

1006 - Accom

 

 

200.00

 

200.00

4000 - Consumed

 

 

20.00

 

20.00

9000 - Cash Paid

 

 

 

 

 

Totals

220.00

220.00

220.00

220.00

220.00

Case Study Five

Dinner package element will be posted, but not added to (included in) the rate code to which it was attached. No allowance will be generated and revenues will be posted during the end of day process. In this example irrespective of whether Dinner is taken or not, it will be classified as consumed. Two line entries will appear on the folio for one for the rate amount and another for the separate line package.

Transaction Code

Guest Debit

Guest Credit

Package Debit

Package Credit

Revenue Amount

1006 - Accom

200.00

 

 

 

200.00 

4000 - Pkg

20.00

 

 

 

20.00 

9000 - Cash Paid

 

220.00

 

 

 

Totals

220.00

220.00 

 

 

220.00

What Is a Wrapper?

A wrapper is a group code that is set up to serve as an "envelope" for the expenses associated with packages included in a rate code. The wrapper group is linked to a transaction code so that the elements that make up the packages covered by the wrapper are aggregated under the wrapper transaction code. This wrapper system is used for convenience in tracking charges attributable to packages and to provide a way to group individual charges attributable to packages on the guest folio. Charges for individual package elements are still tracked by their assigned transaction codes in addition to being included under the wrapper transaction code. (Wrapper transaction codes do not separate out charges for generates.)

See diagram below. (1) Wrapper codes are set up under Configuration > Cashiering > Codes > Groups. (2) Subgroups are then associated with the wrapper group (Configuration > Cashiering > Codes > Subgroups) and, (3) the subgroups are in turn attached to transaction codes. These transaction codes are known as wrapper transaction codes or package transaction codes. (4) Finally, the wrapper transaction code is associated with a rate code in rate code setup (Rate Management > Rate Classifications > Rate Codes). When charges are attributed to any of the package elements included in that rate, those charges are linked to the wrapper transaction code.

See Also

Package Codes
Transaction Groups
Transaction Subgroups
Transaction Codes
Rate Code Setup
