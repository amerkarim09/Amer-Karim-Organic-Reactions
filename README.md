# Amer Karim - Organic Reactions

The organic reactions of the Thanawiya chemistry course as a working page: pick a substance and a reagent
and get the type of reaction, the product, the conditions and the equation; or list everything one
substance does, or everything of one type.

The reactions and their conditions are the data, in `lib.js`, and the tests check that every one of them
is complete: a type, a product, conditions and an equation with an arrow.

## What it does

- **Substance plus reagent**: thirteen reactions covering addition (hydrogen with a nickel catalyst,
  bromine water going colourless, hydrogen bromide), hydration to ethanol, addition polymerisation to
  poly(ethene), substitution of ethane and methane with chlorine under ultraviolet light, oxidation of
  ethanol to ethanoic acid, esterification with ethanoic acid under concentrated sulfuric acid,
  dehydration back to ethene at 170 degrees, fermentation of glucose with yeast, combustion of methane and
  the oxidation of ethene to a diol.
- **Everything one substance does**: the reagents, the types, the products and the equations in one table,
  which is what a "write about ethene" question needs.
- **Everything of one type**: every addition, every substitution and so on, with the conditions beside
  each, so the pattern is visible rather than memorised one reaction at a time.
- **No guessing**: a pair that is not in the table is refused with "no reaction saved for these two"
  rather than being answered from a nearest guess.
- Names are read in either case, so `Ethene` and `Bromine` work.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the reaction table and the lookups, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/organic-reactions.test.mjs` - the suite.

## License

MIT, Amer Karim.