# Contributing a reproducible case

A good first change is a focused check for a format the parser rejects or misreads. Start from the smallest case that reproduces the failure without private data.

1. Read [the protocol](protocol.md) first. If the expected interpretation is unclear, propose a case and a rule before changing code.
2. Use an isolated assertion under `test/`. Never submit real orders, contact details, screenshots of customer systems, keys or raw logs.
3. Describe the observed value, expected value and exact source fragment. If two readings are plausible, prefer an explicit blank and document why.
4. Reproduce the failure with `npm test`. Make one small change and run the suite again. Compare `npm run report` before and after.
5. In the change description, include the affected field, the new assertion, any changed counts and one counterexample that should still be rejected.

Keep the original frozen datasets intact. Label new data separately and keep expected values out of the input given to the extractor. Requests to weaken the gate should include the cost of false positives and a way to catch missed critical fields.

### Using a coding assistant

Give it the smallest failing input, the field contract and the command to run the suite. Ask it to find a counterexample before proposing an edit. Read the diff and check whether it modified the reference instead of fixing the parser. Reject changes that only special-case a record ID.

Prompt for reviewing a change

> A quantity parser must reject decimal quantities and never select the digits after a decimal point as a separate order. Design three minimal cases in Spanish and English, state the expected outcomes and explain why. Keep the frozen inputs and acceptance thresholds unchanged.

### Issue template

- Short title and impact on the operator
- Runtime and command
- Minimal input without personal details and expected field
- Observed result or exit code
- Evidence and regression check
