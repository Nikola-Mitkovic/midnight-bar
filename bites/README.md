# Midnight Bites · The Darts Parlour

The 20 Club Classics records in recipes.js are in house menu order. Each has a stable ID, a room-relative image path and a culinary reference for the adapted method. The number on the board is a game assignment and can change on each shuffle.

## Illustration batches

1. Cold canapés, from Smoked Salmon Blinis to Caprese Skewers.
2. Warm savouries, from Mini Sausage Rolls to Ham & Cheese Croquettes.
3. Salty nibbles, from Rosemary & Sea Salt Nuts to Paprika & Parmesan Popcorn.
4. House specialties, from Mini Beef Wellington Bites to Mini Scotch Eggs.

Each sketch lives at `images/<recipe-id>.svg`. For a final transparent WebP, place a card-sized display asset in the same folder and change the corresponding record's image extension. For larger masters, register the master path in the shared ArtworkImage sources and provide the mirrored WebP in `optimized/bites/images/`. Update the entrance image separately when replacing the blinis. The grid, carousel, game preview and dialog all read the same recipe image.

Paint individual servings on small plates, boards, picks or in ramekins, leaving breathing room and a soft grounding shadow. The cream background comes from the card.

## Recipe references

The reverse of each card links to the source for its base technique. Timings, quantities and serving suggestions are house adaptations. These recipes have not been kitchen-tested. The meat and seafood doneness guidance follows [FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures).


## Ring collections

collections.js registers the Singles and adds 20 Doubles, 20 Triples and the signature Bullseye. Numbered assignments start in menu order. Shuffle permutes each ring independently. Both bull regions serve the Chairman’s Board.

Illustrate the Chairman’s Board first, followed by Doubles 1–5, 6–10, 11–15 and 16–20, then Triples in the same four batches. New recipes initially share a lightweight engraving per ring. Replace each record’s image path with its own finished asset when ready.
