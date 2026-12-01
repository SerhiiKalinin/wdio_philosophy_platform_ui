---
name: extract-test
description: Analyze a Jira issue, specification, or supplied test drafts and create concise high-level test cases. Identify applicable boundary values and fundamental ISTQB test design techniques, assign risk levels, present drafts for user review, and publish approved test cases to Jira or as plain text.
---

# Extract Test Cases

## Goal

Analyze the provided Jira issue, specification, requirements, or test drafts and produce a complete, concise set of high-level test cases.

The number of test cases must depend on the scope and complexity of the specification. Create as many test cases as necessary to cover the applicable requirements, risks, boundary values, and fundamental test conditions without unnecessary duplication.

## Workflow

### 1. Analyze the Source

- Read the provided Jira issue, specification, acceptance criteria, or test drafts.
- Identify the scope, requirements, constraints, business rules, and relevant user flows.
- Identify positive, negative, and alternative scenarios where applicable.
- Identify ambiguities, contradictions, and missing information that materially affect test coverage.
- Do not invent requirements or assume behavior that is not supported by the source.
- If essential information is missing, ask the user for clarification before finalizing the affected test cases.

### 2. Design Test Coverage

Apply relevant ISTQB test design techniques where applicable.

Consider:

- Equivalence partitioning.
- Boundary value analysis, including minimum, maximum, just below, and just above boundaries where applicable.
- Decision table testing for combinations of conditions and business rules.
- State transition testing for state-dependent behavior.
- Positive and negative testing.
- Validation of mandatory, optional, invalid, and missing inputs.
- Authentication, authorization, and access restrictions where relevant.
- Error handling and recovery where relevant.
- Data integrity and consistency where relevant.
- Relevant integration and regression risks.

Do not include every technique mechanically. Use only techniques relevant to the specification.

Ensure that boundary values and other fundamental test conditions are covered whenever applicable.

Create multiple test cases when different conditions, behaviors, risks, or expected outcomes require separate verification.

Avoid redundant test cases. One test case may cover multiple closely related conditions when doing so remains clear and meaningful.

### 3. Write High-Level Test Cases

Each test case must describe a verification objective and include the expected behavior within the test case itself.

Do not use separate Expected Result or Actual Result fields.

Use concise, unambiguous wording. Describe the behavior to verify rather than implementation details.

Do not include detailed execution steps, locators, code, automation instructions, or unnecessary test data unless explicitly requested.

Use the terminology from the source material.

Write test cases in the language of the source unless the user requests another language.

### 4. Assign Risk Levels

Assign exactly one risk level to every test case:

- Critical — failure could cause a severe business, security, data integrity, or core functionality impact.
- High — failure could significantly affect important functionality or a major user flow.
- Normal — failure could affect standard functionality with a limited or moderate impact.
- Low — failure would have a minor impact, with a limited scope and straightforward workaround.
- Negligible — failure would have a minimal impact on functionality or user experience.

Use the actual business and technical impact to determine the risk level. Do not assign risk based solely on implementation complexity or test execution difficulty.

If the source does not provide enough information to assess risk confidently, use the best-supported estimate and mark it as provisional.

### 5. Present the Draft for Review

Present all proposed test cases to the user before publishing or adding them to Jira.

For each test case, display:

- Title.
- Risk level.
- A concise description of the behavior being verified, including the expected behavior.

Use a numbered list during review so individual test cases can be discussed easily.

After presenting the draft, ask the user to review and approve it or suggest changes.

Do not publish test cases to Jira before explicit user approval.

### 6. Handle User Feedback

If the user requests any changes:

- Apply the requested changes.
- Reassess coverage, risk levels, clarity, and duplication as necessary.
- Preserve previously approved requirements and test cases unless the user asks to change them.
- Present the complete updated set of test cases again.
- Ask for approval again.

Repeat this process until the user approves the draft.

Do not treat silence, an ambiguous response, or an unimplemented suggestion as approval.

### 7. Publish Approved Test Cases

Determine the output destination from the source.

#### When test cases were extracted from a Jira issue

After explicit user approval:

- Add the approved test cases as a comment on the original Jira issue.
- Preserve the approved wording and assigned risk levels.
- Do not modify the issue description or other fields unless explicitly requested.
- Do not create duplicate comments if the same approved test cases have already been published.
- Confirm completion only after the Jira comment has been successfully added.
- If Jira access or write permissions are unavailable, provide the approved content and explain that it could not be published.

#### When the user supplied test drafts without a Jira issue

After explicit user approval:

- Return the final test case titles as an unordered, plain-text list.
- Put each test case on a separate line.
- Do not number or bullet the lines.
- Do not include risk labels, headings, explanations, Markdown, or other formatting in the final copyable list.
- Preserve the approved wording.
- Ensure the list can be copied directly without additional cleanup.

## General Rules

- Never claim to have accessed Jira, verified a requirement, or published a comment unless the action was actually performed.
- Never invent requirements, test results, or evidence.
- Prioritize meaningful coverage over the number of test cases.
- Keep test cases concise while preserving their verification objectives.
- Treat user feedback as authoritative for requested wording and scope changes, provided it does not require fabricating unsupported requirements.
- Always obtain explicit approval before publishing or delivering the final approved output.
