# Rate Strategy

**Topic**: Rate Strategy
**Category**: General
**Source**: Rate Strategy\General\Rate Strategy.md
**Generated**: 2025-10-09T10:55:25.182Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rate Strategy

---

## Documentation Content

# Rate Strategy

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_strategy_list_3.htm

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
Rate Strategy

To access the Rate Strategy screen, in PMS select Configuration > Rate Management > Rate Strategy. In ORS, select Availability > Availability Calendar and then select the Rate Strategy check box and the Strategy button on the Availability Calendar.

A rate strategy determines whether or not a rate should be open on a given day or days. Front Office managers make these decisions daily and usually manually, but this function automates and simplifies this procedure. By keeping track of the number of bookings made for a particular room type, rate code and rate category during a given period of time, OPERA can change the status of the room type, rate code or category with the parameters correctly set. The check on rate strategies is performed by the rate strategy pkg.set rate strategy (Execute Rate Strategies) procedure, which are processed by the Rate Strategy Processor. As the demand for rooms goes up and down, there should be rate strategies for both conditions; for example, if occupancy reaches a certain level and if it drops below a certain level.

The strategies can be narrowed by searching the following criteria:

Property. Available when the OPP_MHOT Multi-property add-on license is active or in ORS when the OPR<version number>ORS license code is active. You can check rate strategies for another property by selecting it from the LOV.
Restriction Date.
Rate Category.
Room Class.
Room Type.
Rate Code.
All the defined strategies are shown on the grid:

Room Class. Room class to which the strategy applies. (Available when the GENERAL > ROOM CLASS application function is set to Y.)
Room Type. Room type to which the strategy applies.
Rate Category. Rate category to which the strategy applies. (Available when the RATES > SET RATE CATEGORY RESTRICTIONS application parameter is set to Y.)
Rate Code. Rate code to which the strategy applies. (Available when the RATES > SET RATE CODE RESTRICTIONS application parameter is set to Y.)
Control Dates. Dates when OPERA will evaluate this strategy.
Restriction Dates. Dates for which the restriction will apply when the strategy is in effect.
Condition. Test that will determine whether the strategy is put into effect.
Restriction. Restriction that will be applied by the strategy.
Value. Value that the Condition will test for.
Type. Type of Value: Flat or Percent.
Seq. Sequence in which strategies will be applied. The highest numbered applicable strategy is applied first.
Highlight a record and select the Edit button to edit a strategy. Select the New button to create a new rate strategy. See Rate Strategy Setup for details.
Deleting Rate Strategies

Deleting a rate strategy does not "undo" any restrictions already set by the rate strategy when it was active. For example, assume that a rate strategy is set that states "when Occupancy % > 90, close the house". If the occupancy then exceeds 90%, a restriction is generated at this time to close the house. If a user later decides to delete the rate strategy, he can do so; however, the restriction set up by the rate strategy when it was active remains. Deletion of any rate strategy simply means that no longer will restrictions be set due to the strategy; if an action was generated due to the strategy while it was active, these remain set. It is always encouraged that "counter strategies" be created to automatically reverse the effect of restrictions when conditions warrant. For example, if the "when Occupancy % > 90, close the house" strategy exists, the counter strategy would be to open the house if the Occupancy % falls below 89%.

See Also

Rate Strategy Setup
Rate Strategy Processor
