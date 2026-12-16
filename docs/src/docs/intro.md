# Getting Started

This website is built entirely with the components, icons, styles, and utilities from the Pattern Design System. We use our own work to build it, a practice known as [eating your own dog food](https://en.wikipedia.org/wiki/Eating_your_own_dog_food). The site is updated as new features, components, and designs are added to Pattern.

You can find the source for every package in this monorepo at [https://github.com/iambriansreed/ptrn](https://github.com/iambriansreed/ptrn).

Want to help build the Pattern Design System? Start with [Contributing](/contributing). Have feedback about this website or any of our packages? Open an issue on the [GitHub issue tracker](https://github.com/iambriansreed/ptrn/issues).

## Install

```bash
npm install @ptrn/react @ptrn/icons @ptrn/styles react react-dom
```

Your app imports from all three packages, so install all three:

- `@ptrn/react` provides the React components, hooks and utilities. Explore them on the <a data-testid="components-link" href="/components">components page</a>.
- `@ptrn/icons` provides the icons, one import path per icon. Browse them on the <a data-testid="icons-link" href="/icons">icons page</a>.
- `@ptrn/styles` holds the U.S. Web Design System design tokens and themes, exported from its Design Kit in Figma, the shared reset and the fonts. You can browse the stylesheets on the <a data-testid="styles-link" href="/styles">styles page</a>.

## Set up React

Import the fonts once in your app's entry, wrap the app in `UIProvider` (the theme, responsive state and live announcements components read) and render the <a href="/styles#style-providers">StylesProvider</a> once inside it:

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

Then put `data-ptrn` on the page's `<body>`. The base styles give the page the ptrn font, background, text color and link styles only there:

```html
<body data-ptrn>
    <div id="root"></div>
</body>
```

Without React, load `@ptrn/styles/reset.css`, `@ptrn/styles/tokens.css` and one theme from `@ptrn/styles/themes/`, as the <a href="/styles">styles page</a> shows.

### Versioning

All packages follow [semantic versioning](https://semver.org/).
