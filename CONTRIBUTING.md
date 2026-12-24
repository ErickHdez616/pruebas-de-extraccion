# Contributing a reproducible case

A good first change is a focused test for a format the parser rejects or misreads. Start from the smallest fictional example you can invent.

1. Read [the protocol](protocol.md) first. If the expected interpretation is unclear, propose an example and a rule before changing code.
2. Use an isolated unit test under `test/`. Never submit real orders, contact details, screenshots of customer systems, keys or raw logs.
3. Describe the observed value, expected value and exact source fragment. If two readings are plausible, prefer an explicit blank and document why.
4. Reproduce the failure with `npm test`. Make one small change and rerun the tests. Compare `npm run demo` before and after.
5. In the change description, include the affected field, the new test, any changed counts and one counterexample that should still be rejected.

Keep the original frozen datasets intact. Label new data separately and keep expected values out of the input given to the extractor. Requests to weaken the gate should include the cost of false positives and a way to catch missed critical fields.

### Using a coding assistant

Give it the smallest synthetic failure, the field contract and the command to run the tests. Ask it to find a counterexample before proposing an edit. Read the diff and check whether it modified the reference instead of fixing the parser. Reject changes that only special-case a record ID.

Example prompt for a contributor

> A quantity parser must reject decimal quantities and never select the digits after a decimal point as a separate order. Design three minimal cases in Spanish and English, state the expected outcomes and explain why. Keep the frozen examples and acceptance thresholds unchanged.

### Issue template

- Short title and impact on the operator
- Runtime and command
- Minimal synthetic input and expected field
- Observed result or exit code
- Evidence and regression test idea
