---
'@ptrn/react': minor
'@ptrn/web': minor
---

Structure components that follow USWDS more closely, under USWDS names:

- New ButtonGroup (`ptrn-button-group`): the USWDS button group, default and segmented, as a list of buttons. It stacks below 480px, can fill the row or spread its buttons apart, and can dock to the bottom of the viewport. It replaces ButtonDock, which is removed: use `<ButtonGroup docked width="fill" buttons={[secondary, primary]} />`.
- Card (`ptrn-card`) gains the USWDS card parts: `heading` (with `headingLevel`), `media` (flush, inset or exdent), `footer`, `headerFirst`, and the flag layout with `mediaRight`. A card with only children is still a plain surface. In the Web Component the parts are the `heading`, `media` and `footer` slots.
- New StepIndicator (`ptrn-step-indicator`): segments with labels, no labels, counters, small counters and centered labels, and a "Step 2 of 5" heading. It replaces ProgressionStepperBar (`ptrn-progression-stepper-bar`), which is removed: use `<StepIndicator steps={names} currentStep={n} labels={false} />` for segments and a count.
- New ProcessList (`ptrn-process-list`): a numbered list of long-form steps with headings and text, in the default or large size.
- `--z-index-button-dock` is renamed `--z-index-dock`.
