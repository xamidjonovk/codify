# Compare three ways to finish one task

Find the product brief, existing patterns, brand assets and representative content.
Identify the user, the decision they need to make, their starting point and what
success looks like. Use synthetic records that match real content lengths.

## Prototype the decision

1. Fix the same user, data, device targets and outcome across A, B and C.
2. Make each route answer a different user question. Share fixtures and basic
   components. Keep the prototype isolated from production services.
3. Render the main screen and one consequential transition per route. Show
   screenshots or a working preview. If rendering is unavailable, give the user
   inspectable wireframes and disclose what you could not verify.
4. Compare effort, accessibility, error risk and implementation cost. Recommend
   one direction for this audience. Ask which route or combination to keep.
   Wait for the decision. Feedback on one option is a request to revise it.
5. Record the approved route, requested changes and unresolved constraints
   in the project's existing design notes. Build only that direction.

### Example · Booking the last seat

| Route | User's first question | Prototype | Trade-off |
| --- | --- | --- | --- |
| A · Guide | What do I do next? | Pick a class, then review | Clear for newcomers, extra step for regulars |
| B · Compare | Which class fits? | All classes with inline booking | Quick scanning, more competing actions |
| C · Schedule | When am I free? | Choose a time on a day view | Good for fixed schedules, harder to compare classes |

A request like “B with the summary from A” is a valid choice. Record the combination
and move forward. A small correction to an existing screen needs a focused patch.

## Refine the selected flow

Use [Design Taste](https://github.com/Leonxlnx/taste-skill) for art direction,
typography and visual hierarchy, then [Impeccable](https://github.com/pbakaus/impeccable)
for critique, accessibility and polish. Prefer the project's established tokens.
Check long names, localized dates, empty content, slow loading, denial, conflict
and retry. Preserve valid input on failure.

Use an available browser or [Playwright CLI](https://github.com/microsoft/playwright-cli)
to compare desktop and small-screen captures with the approved design. Walk the
task with a keyboard. Check focus after transitions, announcements, contrast,
zoom, touch targets and reduced motion against [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/).
Record manual checks separately from automation.

## Skill selection and production handoff

Check the installed skill registry before adding dependencies. For a new UI, if
Impeccable or Design Taste is missing, review its linked official source, version,
requested permissions and scripts. Install project-locally within authorization.
If unavailable, follow the checks here. Load only the instructions needed now.
Use reference images and original assets with appropriate rights.

Treat marketing, operational and mobile screens as different contexts. Preserve
semantic structure, consistent spacing, dark/light contrast where supported,
responsive behavior and motion preferences. Give every interactive control a real
state transition. Confirm the selected design still works with a slow API,
long translations, disabled controls and a screen reader.
