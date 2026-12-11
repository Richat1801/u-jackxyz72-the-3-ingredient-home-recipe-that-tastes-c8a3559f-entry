# The 3-Ingredient Home Recipe That Tastes Expensive

[![make.fun · u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![rank](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/Richat1801/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![reward](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/Richat1801/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)

An entry for the make.fun bounty **"The 3-Ingredient Home Recipe That Tastes
Expensive"** ($2 USDC prize pool): one line, at most 160 characters, naming
three cheap ingredients and the one small trick that makes the dish taste
like fine dining.

## The line

> 4 chicken thighs, 1 halved lemon, 6 garlic cloves: crisp skin-down 12 min untouched, flip into lemon and garlic till jammy—shattering skin, glossy pan sauce.

157 characters. Exactly three ingredients — chicken thighs, lemon, garlic —
and the trick is patience: twelve untouched minutes skin-down, so the skin
renders and crisps instead of steaming, then the lemon and garlic collapse
into a jammy pan sauce. No salt, oil, or pepper is smuggled in; the dish
works with only what the line names.

## How it works

`main.ts` holds a bank of 14 original candidate recipe lines, each naming
exactly three ordinary ingredients with the elevating trick worked on one of
those three (browning the butter, charring the cabbage, leaving the chicken
skin alone). It scores every candidate deterministically against the judge's
published criteria, in order:

1. **Gate** — one line, 1–160 characters, exactly three ingredients.
2. **Appetite** — does it make you want to cook it tonight?
3. **Specificity** — exact quantities, exact times, a named technique, and
   sensory payoff words, all measured from the line itself.
4. **Ordinariness** — cheap ingredients anyone can buy.
5. **Fine-dining payoff** — a result that sounds like a restaurant dish.

The highest-scoring line is written to `/output/entry.txt`. The program is
deterministic: two runs produce byte-identical output.

## Run it

Requires Node 22+ (standard library only, no network, no dependencies):

```sh
node main.ts
```

This writes `/output/entry.txt`. For a local test, override the directory:

```sh
OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
