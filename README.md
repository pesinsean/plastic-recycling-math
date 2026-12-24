# When will the U.S. recycle half its plastic?

[![Test](https://github.com/pesinsean/plastic-recycling-math/actions/workflows/test.yml/badge.svg)](https://github.com/pesinsean/plastic-recycling-math/actions/workflows/test.yml)

A simple projection that starts from EPA's data on plastic waste and recycling, 1960 to 2018.

**Answer:** at the pace of 2010 to 2018, not until the 2180s. Recycling grew 2.7% a year and plastic waste grew 1.6%, but only 8.7% was being recycled at the start. At the pace of 2015 to 2018, it never happens, because recycling was shrinking.

Slowing the growth of plastic waste by one point a year helps as much as speeding up recycling by one point.

**[Open the interactive page](https://pesinsean.github.io/plastic-recycling-math/)**

[![The plastic recycling page: at the pace of 2010 to 2018, half of U.S. plastic is recycled in 2181](docs/screenshot.png)](https://pesinsean.github.io/plastic-recycling-math/)

## What's here

| File | What it does |
|---|---|
| `data/plastics.csv` | EPA's figures, in thousands of short tons |
| `plastic.js` | The model |
| `index.html` | The interactive page. Open it in a browser |
| `tests/plastic.test.js` | Checks the math and every result quoted on the page |

## Run the tests

```bash
node tests/plastic.test.js
```

The tests need Node.js (CI uses version 22) and no packages.

CI also checks the JavaScript with ESLint. To do the same, run `npm ci` and then `npm run lint`.

## Assumptions and limits

- 2018 is the latest year EPA has published.
- Steady yearly growth. Real progress comes in jumps.
- A national lab study put the 2019 recycling rate at about 5%, using a different method. The real starting point may be worse.
- Some plastic can't be recycled today, so 100% isn't realistic.
- EPA's own goal is 50% of all household and business trash by 2030, not 50% of plastic.

## Sources

- EPA, Plastics: Material-Specific Data, https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/plastics-material-specific-data
- EPA, U.S. National Recycling Goal, https://www.epa.gov/circulareconomy/us-national-recycling-goal
- Milbrandt and others, 2022, Quantification and evaluation of plastic waste in the United States, https://doi.org/10.1016/j.resconrec.2022.106363

The question comes from a project topic Sean Pesin chose in a Duke course on energy systems modeling (ENV 716) in fall 2025. Sean and Claude rebuilt it together afterward with a new model. The course assignment isn't included.

## License

The code, tests and web page are under the MIT license. See [LICENSE](LICENSE). `data/plastics.csv` holds public domain EPA figures.
