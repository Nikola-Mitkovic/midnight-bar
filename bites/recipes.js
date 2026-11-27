'use strict';
const bites = [
  {
    "id": "smoked-salmon-blinis",
    "name": "Smoked Salmon Blinis",
    "category": "Cold canapés",
    "serves": "12 blinis",
    "time": "10 min prep · 4 min warming",
    "tags": [
      "Smoky",
      "Herbal"
    ],
    "ingredients": [
      "12 mini blinis",
      "90 g sliced smoked salmon",
      "60 g crème fraîche",
      "5 ml lemon juice",
      "6 sprigs dill"
    ],
    "ritual": "Warm the pancakes and crown each with lemon cream and a fold of salmon.",
    "steps": [
      "Warm the blinis in a dry pan for a minute per side, in two batches. Cool on a rack.",
      "Stir lemon into the crème fraîche. Divide between the pancakes, keeping a narrow rim clear.",
      "Cut the fish into twelve ribbons, fold loosely and finish each with dill."
    ],
    "technique": "Cool the base before dressing so the cream holds its shape.",
    "expect": "A soft little pancake with cold lemon cream and a smoky finish.",
    "storage": "Keep the fish refrigerated until assembly. For higher-risk guests use canned salmon instead of refrigerated smoked fish.",
    "note": "A twist of dill makes a very fine feather in a cap.",
    "source": "https://www.waitrose.com/ecom/recipe/smoked-salmon-blinis",
    "image": "images/smoked-salmon-blinis.png"
  },
  {
    "id": "devilled-eggs",
    "name": "Devilled Eggs",
    "category": "Cold canapés",
    "serves": "12 halves",
    "time": "15 min prep · 11 min cooking",
    "tags": [
      "Creamy",
      "Tangy"
    ],
    "ingredients": [
      "6 eggs",
      "35 g mayonnaise",
      "5 g Dijon mustard",
      "5 ml cider vinegar",
      "¼ tsp paprika"
    ],
    "ritual": "Fill firm egg whites with a mustard yolk cream and dust with paprika.",
    "steps": [
      "Lower the eggs into gently boiling water and cook 11 minutes until the yolks are firm. Cool in ice water and peel.",
      "Halve lengthwise. Mash the yolks with mayonnaise, mustard and vinegar until smooth.",
      "Spoon into the twelve whites and shake paprika lightly over the tops."
    ],
    "technique": "Pass the yolks through a sieve for a silkier filling.",
    "expect": "Cool whites give way to a sharp, velvety centre.",
    "storage": "Cover and chill until serving.",
    "note": "A little mustard keeps polite company interesting.",
    "source": "https://www.bbcgoodfood.com/recipes/devilled-eggs",
    "image": "images/devilled-eggs.png"
  },
  {
    "id": "pate-crostini",
    "name": "Pâté Crostini",
    "category": "Cold canapés",
    "serves": "12 crostini",
    "time": "10 min prep · 8 min baking",
    "tags": [
      "Crunchy",
      "Tangy"
    ],
    "ingredients": [
      "12 baguette slices",
      "10 ml olive oil",
      "120 g ready-to-eat pâté",
      "4 cornichons",
      "5 g parsley"
    ],
    "ritual": "Toast the bread, cool it, then layer with pâté and slivers of pickle.",
    "steps": [
      "Brush bread with oil and toast at 190°C for 6–8 minutes until the edges brown.",
      "Slice cornichons into thin fans and pat dry. Cool the bread fully.",
      "Spread pâté to the edges and finish with pickle and torn parsley."
    ],
    "technique": "Shelf-stable tinned pâté is a convenient alternative to chilled pâté. Chill after opening.",
    "expect": "A brittle toast with rich pâté and a bright pickle snap.",
    "storage": "Assemble just before serving and refrigerate the pâté promptly.",
    "note": "The cornichon earns its place at the table.",
    "source": "https://www.bbcgoodfood.com/recipes/chicken-liver-pate",
    "image": "images/pate-crostini.png"
  },
  {
    "id": "whipped-feta-honey-toasts",
    "name": "Whipped Feta & Honey Toasts",
    "category": "Cold canapés",
    "serves": "12 toasts",
    "time": "12 min prep · 8 min baking",
    "tags": [
      "Tangy",
      "Sweet-salty"
    ],
    "ingredients": [
      "12 baguette slices",
      "120 g feta",
      "45 g Greek yoghurt",
      "10 ml olive oil",
      "15 ml honey",
      "1 tsp thyme leaves"
    ],
    "ritual": "Whip feta with yoghurt, spoon onto toast and thread with honey.",
    "steps": [
      "Brush bread with half the oil and bake at 190°C for 8 minutes. Cool.",
      "Blend feta, yoghurt and the remaining oil until thick and smooth, scraping down the bowl.",
      "Spoon onto the toasts, drizzle honey in fine lines and scatter thyme."
    ],
    "technique": "Drain the feta well so the topping stays spoonable.",
    "expect": "Briny cheese and fragrant honey meet on a crisp edge.",
    "storage": "Chill the spread separately and dress the bread at the last minute.",
    "note": "Honey is best dealt with a light hand.",
    "source": "https://www.aedairy.com/recipes/whipped-feta/",
    "image": "images/whipped-feta-honey-toasts.png"
  },
  {
    "id": "caprese-skewers",
    "name": "Caprese Skewers",
    "category": "Cold canapés",
    "serves": "12 picks",
    "time": "12 min prep · no cooking",
    "tags": [
      "Fresh",
      "Herbal"
    ],
    "ingredients": [
      "12 cherry tomatoes",
      "12 small mozzarella balls",
      "12 basil leaves",
      "10 ml olive oil",
      "10 ml balsamic glaze"
    ],
    "ritual": "Thread tomato, basil and mozzarella onto picks and finish with oil and balsamic.",
    "steps": [
      "Drain the cheese, wash the tomatoes and dry both well.",
      "Fold each basil leaf around a mozzarella ball. Pierce through the leaf and cheese, then add a tomato.",
      "Arrange on a shallow dish. Dress lightly with oil and glaze just before serving."
    ],
    "technique": "Fold basil loosely to avoid bruising it.",
    "expect": "Juicy tomato, milky cheese and a fragrant green bite.",
    "storage": "Keep covered and chilled until needed.",
    "note": "Three colours suffice for this house flag.",
    "source": "https://www.thekitchn.com/caprese-skewers-recipe-23667362",
    "image": "images/caprese-skewers.png"
  },
  {
    "id": "mini-sausage-rolls",
    "name": "Mini Sausage Rolls",
    "category": "Warm savouries",
    "serves": "16 rolls",
    "time": "15 min prep · 22 min baking",
    "tags": [
      "Pastry",
      "Meaty"
    ],
    "ingredients": [
      "250 g puff pastry",
      "250 g raw pork sausage meat",
      "10 g Dijon mustard",
      "1 beaten egg"
    ],
    "ritual": "Wrap seasoned sausage in cold pastry, cut short and bake until golden.",
    "steps": [
      "Heat the oven to 200°C. Roll pastry to a 30 × 24 cm rectangle and split lengthways.",
      "Brush with mustard. Form two 30 cm sausage logs and place one on each strip. Seal pastry around the meat with egg.",
      "Place seam down, cut each log into eight and brush with egg. Bake 20–25 minutes until the pork centre reaches 72°C."
    ],
    "technique": "Chill soft pastry before cutting for cleaner edges.",
    "expect": "Flaky layers crackle around a juicy mustard-scented centre.",
    "storage": "Serve warm. Refrigerate leftovers within two hours.",
    "note": "One for each hand would spoil your aim.",
    "source": "https://www.bbcgoodfood.com/recipes/mini-sausage-rolls",
    "image": "images/mini-sausage-rolls.png"
  },
  {
    "id": "gruyere-gougeres",
    "name": "Gruyère Gougères",
    "category": "Warm savouries",
    "serves": "16 puffs",
    "time": "20 min prep · 25 min baking",
    "tags": [
      "Cheesy",
      "Baked"
    ],
    "ingredients": [
      "100 ml water",
      "40 g butter",
      "60 g plain flour",
      "2 eggs",
      "55 g grated Gruyère"
    ],
    "ritual": "Beat cheese into choux paste and bake small mounds until hollow and gold.",
    "steps": [
      "Bring butter and water to a boil. Add flour at once and beat over low heat until the paste leaves a film on the pan.",
      "Cool 5 minutes. Beat eggs together and add gradually until the paste falls slowly from the spoon. Fold in the cheese.",
      "Spoon sixteen mounds onto baking paper. Bake at 200°C for 20–25 minutes until golden and firm."
    ],
    "technique": "Reserve the last spoonful of egg if the paste already drops in a thick V. Mature cheddar also works.",
    "expect": "A light shell with a warm, nutty cheese aroma.",
    "storage": "Serve fresh or re-crisp briefly in a hot oven.",
    "note": "A remarkably airy use of excellent cheese.",
    "source": "https://www.greatbritishchefs.com/recipes/gruyere-gougeres-recipe",
    "image": "images/gruyere-gougeres.png"
  },
  {
    "id": "mushroom-tartlets",
    "name": "Mushroom Tartlets",
    "category": "Warm savouries",
    "serves": "12 tartlets",
    "time": "15 min prep · 28 min cooking",
    "tags": [
      "Earthy",
      "Pastry"
    ],
    "ingredients": [
      "240 g puff pastry",
      "200 g sliced mushrooms",
      "15 g butter",
      "1 tsp thyme",
      "40 g cream cheese"
    ],
    "ritual": "Brown mushrooms with thyme and bake on small pastry squares.",
    "steps": [
      "Heat oven to 200°C. Fry mushrooms in butter for 8–10 minutes until their liquid evaporates. Stir in thyme and cool.",
      "Roll pastry into a 24 × 18 cm rectangle. Cut twelve 6 cm squares, score a shallow rim and prick each centre.",
      "Divide cheese and mushrooms inside the rims. Bake on parchment 16–20 minutes until crisp underneath."
    ],
    "technique": "Dry filling lets the layers rise around the edges.",
    "expect": "Brown mushroom and thyme sit inside a buttery frame.",
    "storage": "Serve warm on a rack-lined tray to preserve the bases.",
    "note": "The parlour has a soft spot for a crisp corner.",
    "source": "https://www.bbcgoodfood.com/recipes/wild-mushroom-tartlets",
    "image": "images/mushroom-tartlets.svg"
  },
  {
    "id": "parmesan-arancini",
    "name": "Parmesan Arancini",
    "category": "Warm savouries",
    "serves": "12 balls",
    "time": "20 min prep · 12 min frying",
    "tags": [
      "Cheesy",
      "Crunchy"
    ],
    "ingredients": [
      "360 g cold cooked risotto",
      "45 g grated Parmesan",
      "30 g flour",
      "1 beaten egg",
      "70 g breadcrumbs",
      "600 ml frying oil"
    ],
    "ritual": "Roll cold risotto with Parmesan, crumb and fry in small batches.",
    "steps": [
      "Use risotto that was cooled within one hour and refrigerated. Mix with Parmesan, divide into twelve and compress each portion into a ball.",
      "Coat in flour, then egg, then crumbs. Press gently to seal.",
      "Heat oil to 175°C in a small deep pan, no more than half full. Fry three batches for about 4 minutes each until golden and piping hot inside."
    ],
    "technique": "Use soft, starchy risotto. Loose steamed rice will fall apart.",
    "expect": "A crisp shell breaks into creamy Parmesan rice.",
    "storage": "Use chilled rice within one day and reheat only once. Serve immediately.",
    "note": "A golden sphere is always welcome at the oche.",
    "source": "https://www.nestleprofessional.com.au/recipe/pea-and-parmesan-arancini",
    "image": "images/parmesan-arancini.svg"
  },
  {
    "id": "ham-cheese-croquettes",
    "name": "Ham & Cheese Croquettes",
    "category": "Warm savouries",
    "serves": "12 croquettes",
    "time": "25 min prep · 18 min cooking · 2 h chilling",
    "tags": [
      "Creamy",
      "Meaty"
    ],
    "ingredients": [
      "35 g butter",
      "75 g plain flour",
      "200 ml milk",
      "65 g finely chopped cooked ham",
      "45 g grated cheddar",
      "1 egg",
      "70 g breadcrumbs",
      "600 ml frying oil"
    ],
    "ritual": "Cook a thick cheese and ham filling, chill until firm, then crumb and fry.",
    "steps": [
      "Melt butter and stir in 40 g flour. Cook one minute, then beat in milk gradually. Stir until very thick, about 5 minutes.",
      "Fold in ham and cheese. Spread thinly in a shallow dish, cover and chill promptly for 2 hours.",
      "Shape twelve logs. Coat in remaining flour, beaten egg and crumbs. Fry in three batches at 175°C for 3–4 minutes until the centres are hot."
    ],
    "technique": "An overnight chill makes the soft filling easier to roll.",
    "expect": "A fine golden crust gives way to molten cheddar and little pieces of ham.",
    "storage": "Serve warm after a brief rest. Keep the uncooked filling chilled.",
    "note": "Let the first one cool while you chalk the score.",
    "source": "https://www.bbcgoodfood.com/recipes/ham-croquetas",
    "image": "images/ham-cheese-croquettes.svg"
  },
  {
    "id": "rosemary-sea-salt-nuts",
    "name": "Rosemary & Sea Salt Nuts",
    "category": "Salty nibbles",
    "serves": "6 small servings",
    "time": "5 min prep · 12 min roasting",
    "tags": [
      "Herbal",
      "Crunchy"
    ],
    "ingredients": [
      "240 g unsalted mixed nuts",
      "12 g butter",
      "2 tsp chopped rosemary",
      "½ tsp flaky sea salt"
    ],
    "ritual": "Roast the nuts and toss warm with rosemary butter and crushed sea salt.",
    "steps": [
      "Spread nuts in one layer and roast at 165°C for 10–12 minutes, stirring halfway.",
      "Melt butter in a small pan. Add rosemary and warm gently for 30 seconds.",
      "Toss the hot nuts in the butter and crush the salt over them. Cool in a single layer."
    ],
    "technique": "Chop rosemary fine so it clings instead of collecting beneath the nuts.",
    "expect": "Toasty, fragrant handfuls with a delicate salt crunch.",
    "storage": "Cool before sealing airtight. Label the nuts when sharing.",
    "note": "Set a second bowl at the far end of the table.",
    "source": "https://www.foodnetwork.com/recipes/marc-murphy/spiced-rosemary-nuts-3364839",
    "image": "images/rosemary-sea-salt-nuts.svg"
  },
  {
    "id": "parmesan-twists",
    "name": "Parmesan Twists",
    "category": "Salty nibbles",
    "serves": "12 twists",
    "time": "10 min prep · 15 min baking",
    "tags": [
      "Pastry",
      "Cheesy"
    ],
    "ingredients": [
      "240 g puff pastry",
      "45 g finely grated Parmesan",
      "1 beaten egg",
      "½ tsp cracked pepper"
    ],
    "ritual": "Press Parmesan into pastry strips, twist and bake until crisp.",
    "steps": [
      "Roll cold pastry into a 24 × 20 cm rectangle. Brush with egg and scatter with Parmesan and pepper.",
      "Fold in half to make a 24 × 10 cm strip and press lightly. Cut twelve 2 cm strips.",
      "Twist twice, press ends to a lined tray, brush with remaining egg and bake at 200°C for 13–16 minutes."
    ],
    "technique": "Cold pastry keeps the twists open as the butter steams.",
    "expect": "Pepper and toasted cheese run through each flaky turn.",
    "storage": "Cool uncovered on a rack and serve the same day.",
    "note": "Turn twice and leave the rest to the oven.",
    "source": "https://www.foodnetwork.com/recipes/parmesan-cheese-twists-recipe-2271088",
    "image": "images/parmesan-twists.svg"
  },
  {
    "id": "marinated-olives",
    "name": "Marinated Olives",
    "category": "Salty nibbles",
    "serves": "6 small servings",
    "time": "8 min prep · 2 min warming · 30 min resting",
    "tags": [
      "Briny",
      "Citrusy"
    ],
    "ingredients": [
      "240 g drained olives",
      "30 ml olive oil",
      "3 strips orange zest",
      "1 tsp fennel seeds",
      "2 sprigs thyme"
    ],
    "ritual": "Warm citrus and herbs in oil and let the olives absorb their perfume.",
    "steps": [
      "Crush the fennel lightly. Combine with oil, zest and thyme in a small pan.",
      "Heat gently for two minutes until fragrant without browning the peel. Remove from heat and add the olives.",
      "Rest for 30 minutes. Lift into a serving bowl with a little of the oil."
    ],
    "technique": "Peel only the orange surface to keep bitterness low.",
    "expect": "A briny bite followed by orange and anise.",
    "storage": "Refrigerate covered after marinating and use within three days. Set out a pit bowl for unpitted olives.",
    "note": "Leave a little orange peel above the tide.",
    "source": "https://www.foodnetwork.com/recipes/marinated-olives-recipe-1970272",
    "image": "images/marinated-olives.svg"
  },
  {
    "id": "soft-pretzel-bites",
    "name": "Soft Pretzel Bites",
    "category": "Salty nibbles",
    "serves": "24 bites",
    "time": "20 min prep · 18 min cooking · 1 h rising",
    "tags": [
      "Baked",
      "Salty"
    ],
    "ingredients": [
      "250 g bread flour",
      "150 ml warm water",
      "4 g instant yeast",
      "5 g sugar",
      "4 g fine salt",
      "1000 ml water for bathing",
      "30 g baking soda",
      "½ tsp coarse salt"
    ],
    "ritual": "Raise a simple dough, briefly bathe the pieces in soda water and bake.",
    "steps": [
      "Knead flour, warm water, yeast, sugar and fine salt for 7 minutes until elastic. Cover and rise about an hour until puffy.",
      "Heat oven to 220°C. Divide dough into four ropes, then cut six pieces from each.",
      "Bring bath water to a simmer. Add soda slowly and dip the pieces in batches for 20 seconds. Drain, sprinkle with coarse salt and bake on lined trays 12–15 minutes."
    ],
    "technique": "The short alkaline bath gives the crust its characteristic dark colour.",
    "expect": "Chestnut crust and a chewy, soft middle.",
    "storage": "Best warm with grainy mustard.",
    "note": "Mustard belongs on the side of the board.",
    "source": "https://www.kingarthurbaking.com/recipes/soft-chewy-pretzel-bites-recipe",
    "image": "images/soft-pretzel-bites.svg"
  },
  {
    "id": "paprika-parmesan-popcorn",
    "name": "Paprika & Parmesan Popcorn",
    "category": "Salty nibbles",
    "serves": "4 bowls",
    "time": "5 min prep · 5 min popping",
    "tags": [
      "Smoky",
      "Cheesy"
    ],
    "ingredients": [
      "60 g popping corn",
      "15 ml neutral oil",
      "20 g melted butter",
      "20 g finely grated Parmesan",
      "1 tsp smoked paprika"
    ],
    "ritual": "Pop the kernels under a lid and tumble with smoky cheese butter.",
    "steps": [
      "Warm oil and three kernels in a lidded heavy pan over medium heat. When they pop, add the remaining corn.",
      "Cover and shake occasionally until popping slows to several seconds between pops. Remove from heat.",
      "Tip into a wide bowl, leaving unpopped kernels behind. Drizzle with butter while tossing, then add cheese and paprika."
    ],
    "technique": "Grate cheese as finely as possible to coat the corn evenly.",
    "expect": "Feathery crunch with smoky red flecks and a savoury finish.",
    "storage": "Serve immediately in small dry bowls.",
    "note": "The quietest throw deserves the loudest snack.",
    "source": "https://www.foodnetwork.com/recipes/ellie-krieger/parmesan-paprika-popcorn-recipe-1973673",
    "image": "images/paprika-parmesan-popcorn.svg"
  },
  {
    "id": "mini-beef-wellington-bites",
    "name": "Mini Beef Wellington Bites",
    "category": "House specialties",
    "serves": "12 parcels",
    "time": "30 min prep · 30 min cooking",
    "tags": [
      "Meaty",
      "Pastry"
    ],
    "ingredients": [
      "240 g beef fillet",
      "160 g mushrooms",
      "15 g butter",
      "240 g puff pastry",
      "10 g Dijon mustard",
      "1 beaten egg"
    ],
    "ritual": "Enclose beef and dry mushroom paste in pastry and bake to a deep gold.",
    "steps": [
      "Finely chop mushrooms and fry in half the butter until dry, about 8 minutes. Spread out to cool.",
      "Cut beef into twelve cubes. Sear briefly in remaining hot butter, wipe dry, coat in mustard and cool.",
      "Roll pastry thin and cut twelve 8 cm squares. Top each with mushrooms and beef. Brush edges with egg and pinch shut.",
      "Place seam down, egg-wash and bake at 210°C for 15–20 minutes until golden and the beef reaches at least 63°C. Rest three minutes."
    ],
    "technique": "A dry mushroom layer keeps the underside crisp. Tender sirloin can replace fillet.",
    "expect": "Peppery mustard and earthy mushroom tuck into a rich pastry parcel.",
    "storage": "Serve after resting. Refrigerate leftovers within two hours.",
    "note": "The grand Wellington has slipped into evening dress.",
    "source": "https://www.bbcgoodfood.com/recipes/beef-wellington",
    "image": "images/mini-beef-wellington-bites.svg"
  },
  {
    "id": "devils-on-horseback",
    "name": "Devils on Horseback",
    "category": "House specialties",
    "serves": "12 bites",
    "time": "10 min prep · 22 min baking",
    "tags": [
      "Sweet-salty",
      "Smoky"
    ],
    "ingredients": [
      "12 pitted prunes",
      "6 thin rashers smoked streaky bacon",
      "12 whole almonds"
    ],
    "ritual": "Slip an almond inside each prune, wrap with bacon and roast.",
    "steps": [
      "Heat oven to 200°C and line a rimmed tray. Check every prune for stray stone fragments.",
      "Insert one almond into each prune. Halve the bacon crosswise and wrap each fruit with a half rasher.",
      "Secure with picks and roast for 18–22 minutes, turning halfway, until bacon is cooked and crisp."
    ],
    "technique": "Stretch thin bacon gently so the ends overlap beneath each prune.",
    "expect": "Soft dark fruit, a nutty centre and a crisp smoky band.",
    "storage": "Rest briefly before serving and point out the almonds and picks.",
    "note": "Of all the house devils these are the best behaved.",
    "source": "https://www.marthastewart.com/346586/devils-on-horseback",
    "image": "images/devils-on-horseback.svg"
  },
  {
    "id": "garlic-butter-prawn-skewers",
    "name": "Garlic Butter Prawn Skewers",
    "category": "House specialties",
    "serves": "8 skewers",
    "time": "15 min prep · 6 min cooking",
    "tags": [
      "Garlicky",
      "Citrusy"
    ],
    "ingredients": [
      "24 peeled raw medium prawns",
      "25 g butter",
      "2 minced garlic cloves",
      "10 ml lemon juice",
      "5 g chopped parsley",
      "5 ml oil"
    ],
    "ritual": "Sear short skewers of prawns and gloss with lemon garlic butter.",
    "steps": [
      "Pat prawns dry and thread three onto each of eight short skewers. Brush lightly with oil.",
      "Heat a wide pan over medium-high heat. Cook the skewers 2–3 minutes per side, in batches if needed, until flesh is pearly and opaque throughout.",
      "Lower heat. Melt butter with garlic in the pan for 30 seconds. Stir in lemon and parsley and spoon over the cooked prawns on a clean platter."
    ],
    "technique": "Add garlic at the end so the hot sear cannot scorch it.",
    "expect": "Sweet, springy prawns with fragrant butter and a bright squeeze of lemon.",
    "storage": "Keep raw prawns chilled and use separate utensils for serving. Eat hot.",
    "note": "A squeeze of lemon brings the table to attention.",
    "source": "https://heas.health.vic.gov.au/recipes/garlic-and-chilli-prawn-kebabs/download/",
    "image": "images/garlic-butter-prawn-skewers.svg"
  },
  {
    "id": "stuffed-mushrooms",
    "name": "Stuffed Mushrooms",
    "category": "House specialties",
    "serves": "12 mushrooms",
    "time": "15 min prep · 23 min cooking",
    "tags": [
      "Earthy",
      "Cheesy"
    ],
    "ingredients": [
      "12 large button mushrooms",
      "15 g butter",
      "1 garlic clove",
      "45 g breadcrumbs",
      "40 g cream cheese",
      "25 g Parmesan",
      "5 g parsley"
    ],
    "ritual": "Fill mushroom caps with their sautéed stems and a garlicky cheese crumb.",
    "steps": [
      "Heat oven to 195°C. Twist out the stems, trim the dry ends and chop finely.",
      "Fry stems in butter for 4 minutes until dry. Add minced garlic for 30 seconds. Off heat, fold in crumbs, cream cheese and chopped parsley.",
      "Pack into caps, scatter with Parmesan and bake for 16–20 minutes until tender and browned."
    ],
    "technique": "Arrange the caps snugly in a shallow tin to keep the filling upright.",
    "expect": "Juicy mushroom beneath a toasted, savoury crown.",
    "storage": "Serve warm in a shallow dish to catch the juices.",
    "note": "Every cap gets its own little crown.",
    "source": "https://www.bbcgoodfood.com/recipes/stuffed-mushrooms",
    "image": "images/stuffed-mushrooms.svg"
  },
  {
    "id": "mini-scotch-eggs",
    "name": "Mini Scotch Eggs",
    "category": "House specialties",
    "serves": "12 eggs",
    "time": "25 min prep · 25 min cooking",
    "tags": [
      "Meaty",
      "Crunchy"
    ],
    "ingredients": [
      "12 quail eggs",
      "300 g pork sausage meat",
      "25 g plain flour",
      "1 beaten hen egg",
      "65 g breadcrumbs",
      "10 ml oil"
    ],
    "ritual": "Wrap firm quail eggs in sausage, crumb them and bake until crisp.",
    "steps": [
      "Boil quail eggs for 4 minutes until firm. Cool in ice water and peel carefully. Heat oven to 200°C.",
      "Divide sausage meat into twelve discs. Dust each egg lightly with flour and seal a disc around it, leaving no gaps.",
      "Coat in remaining flour, beaten hen egg and crumbs. Brush with oil and bake 18–22 minutes, turning halfway, until the sausage reaches 72°C."
    ],
    "technique": "If quail eggs are unavailable, use six hard-boiled small hen eggs and divide the meat into six. Allow longer baking and check the sausage temperature.",
    "expect": "A crisp crumb opens onto spiced pork and a neat golden yolk.",
    "storage": "Serve warm or cool promptly and refrigerate. Keep chilled for a cold spread.",
    "note": "Cut one in half for the ceremonial first throw.",
    "source": "https://www.bbcgoodfood.com/recipes/scotch-eggs",
    "image": "images/mini-scotch-eggs.svg"
  }
];

