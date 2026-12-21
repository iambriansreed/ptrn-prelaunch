---
'@ptrn/react': minor
---

`InputPhone` and `InputPhoneField` take a national number of `initialCountryCode` by default, with no country button. Pass the new `international` prop for the country button and its menu, which now show each country's flag with the `Flag` component; the input then also takes a whole number such as "+44 20 7946 0958", formats it for the country of its calling code and chooses that country. `renderFlag` takes `true` (the default, the built-in Flag), `false` (no flags) or a function that draws your own. Countries the flag sprite has no flag for get an empty space, so the names stay lined up.
