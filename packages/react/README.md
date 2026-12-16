# Pattern React Components

`@ptrn/react` contains the React components of the Pattern Design System.

## Installation

```bash
npm install @ptrn/react @ptrn/icons @ptrn/styles react react-dom
```

Your app imports from all three ptrn packages (icons from `@ptrn/icons`, fonts from `@ptrn/styles`), so install them
directly rather than relying on `@ptrn/react`'s own dependencies being hoisted. Works with React 18.3 and React 19.

## Usage

1. Import the fonts once in your app's entry, so your bundler ships the font files.
2. Wrap the app in `UIProvider`, which holds the theme, responsive state and live announcements that components read.
3. Render `StylesProvider` once inside it to load the U.S. Web Design System tokens, the themes and the base styles.
4. Put `data-ptrn` on the page's `<body>`. The base styles give the page ptrn's font, background, text color and link
   styles only there, so a page without it renders text outside components in the browser's default font.

```tsx
import '@ptrn/styles/fonts.css';
import { Button } from '@ptrn/react/Button';
import { StylesProvider } from '@ptrn/react/StylesProvider';
import { UIProvider } from '@ptrn/react/UIProvider';

export function App() {
    return (
        <UIProvider>
            <StylesProvider />
            <Button label="Save" variant="primary" />
        </UIProvider>
    );
}
```

```html
<body data-ptrn>
    <div id="root"></div>
</body>
```

To start on a saved theme, pass it to `UIProvider` as `defaultTheme`; `setTheme` from `useUIContext` changes it later.

## For coding agents

`DESIGN.md` in this package describes the system for a coding assistant: setup, the import and token rules, and every
component with its import path. The [Model Context Protocol server](https://www.npmjs.com/package/@ptrn/mcp)
(`npx -y @ptrn/mcp`) gives a coding assistant the full catalog and checks the code it writes.

## Styles

Each component adds its own stylesheet to `<head>` the first time it is imported, so there is nothing to wire up
beyond the `StylesProvider` (or the `@ptrn/styles` imports) for tokens and themes. ptrn's stylesheets go before your
app's own, so a rule of yours wins over a ptrn rule of the same specificity.

`StylesProvider` loads the `default` theme and its dark version at once, and each other theme from a chunk of its own
the first time `UIProvider` switches to it, so your bundle does not carry all fourteen. Pass `themes` to load others
at once (`<StylesProvider themes={['forest']} />`, or `themes="all"`), for a part of the page that sets its own
`data-uswds-theme`. Until a theme's stylesheet arrives the page shows the default theme's values; to start on another
theme from the first paint, import its stylesheet in your entry as well (`import '@ptrn/react/styles/themes/forest.css';`).

To load the component styles through your own pipeline instead (server rendering, a strict Content Security Policy),
import the bundled stylesheet and opt out of injection on the root element:

```tsx
import '@ptrn/react/styles/components.css';
```

```html
<html data-ptrn-styles="external"></html>
```

Without `StylesProvider`, load the same stylesheets yourself: the tokens, the themes you use (the `default` theme
last) and the component styles, with `data-ptrn-styles="external"` on `<html>` before any script runs. Theme switching
then only works between the themes you loaded.

```tsx
import '@ptrn/react/styles/tokens.css';
import '@ptrn/react/styles/themes/default-dark.css';
import '@ptrn/react/styles/themes/default.css';
import '@ptrn/react/styles/components.css';
```
