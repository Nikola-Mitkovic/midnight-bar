'use strict';
// Menu order within a collection is also its opening assignment on the board.
const boardCollections = {
  single: 'Club Classics',
  double: 'Continental Selection',
  triple: 'House Reserve',
  bull: 'Bullseye Special'
};
for (const classic of bites) classic.region = 'single';
bites.push(...[
  {
    "id": "patatas-bravas",
    "name": "Patatas Bravas",
    "region": "double",
    "category": "Warm savouries",
    "serves": "4 small bowls",
    "time": "10 min prep · 35 min cooking",
    "tags": [
      "Crunchy",
      "Smoky"
    ],
    "ingredients": [
      "500 g potatoes",
      "25 ml olive oil",
      "1 garlic clove",
      "2 tsp smoked paprika",
      "150 g passata",
      "10 ml sherry vinegar",
      "¼ tsp chilli flakes",
      "½ tsp salt"
    ],
    "ritual": "Roast cubes of potato and spoon smoky bravas sauce across them.",
    "steps": [
      "Cut potatoes into 2 cm cubes. Toss with salt and 20 ml oil and roast at 220°C for 30–35 minutes, turning halfway.",
      "Soften crushed garlic in the remaining oil. Stir in paprika and chilli, then immediately add passata. Simmer 8 minutes and finish with vinegar.",
      "Taste the sauce and spoon a stripe over the hot potatoes just before serving."
    ],
    "technique": "Give the cubes space so their edges roast dry.",
    "expect": "Crisp edges under a ribbon of smoky, sharp tomato.",
    "storage": "Pass the remaining sauce separately.",
    "note": "Keep one corner of the bowl gloriously crisp.",
    "source": "https://www.bbcgoodfood.com/recipes/patatas-bravas-0",
    "image": "images/patatas-bravas.png"
  },
  {
    "id": "chorizo-in-red-wine",
    "name": "Chorizo in Red Wine",
    "region": "double",
    "category": "Warm savouries",
    "serves": "4 portions",
    "time": "5 min prep · 18 min cooking",
    "tags": [
      "Smoky",
      "Meaty"
    ],
    "ingredients": [
      "240 g fully cooked Spanish chorizo",
      "150 ml dry red wine",
      "1 bay leaf",
      "1 garlic clove"
    ],
    "ritual": "Simmer thick coins of chorizo in wine until glossy.",
    "steps": [
      "Slice sausage into thick coins. Brown the cut faces in a dry pan for 3 minutes.",
      "Add the wine, crushed garlic and bay. Simmer uncovered for 12–15 minutes until the liquid lightly coats a spoon.",
      "Discard bay and pour sausage and juices into a warm bowl with picks."
    ],
    "technique": "Lift out the coins while reducing the sauce if they begin to wrinkle.",
    "expect": "Paprika-rich sausage with a dark, wine-scented glaze.",
    "storage": "Serve hot with bread for the juices.",
    "note": "Bread is the unofficial final ingredient.",
    "source": "https://www.epicurious.com/recipes/food/views/chorizo-in-red-wine-385643",
    "image": "images/chorizo-in-red-wine.png"
  },
  {
    "id": "spanish-tortilla-bites",
    "name": "Spanish Tortilla Bites",
    "region": "double",
    "category": "Warm savouries",
    "serves": "16 squares",
    "time": "15 min prep · 30 min cooking",
    "tags": [
      "Eggs",
      "Soft"
    ],
    "ingredients": [
      "350 g waxy potatoes",
      "100 g onion",
      "30 ml olive oil",
      "5 eggs",
      "½ tsp salt"
    ],
    "ritual": "Set tender potato and onion into a thick omelette and cut for picks.",
    "steps": [
      "Thinly slice peeled potatoes and onion. Cover and soften in oil over low heat for 18 minutes, turning gently.",
      "Beat eggs with salt. Fold in cooked vegetables and return to a lightly oiled 20 cm ovenproof pan.",
      "Cook gently for 6 minutes and finish under a medium grill until the centre is set. Rest 10 minutes before cutting into sixteen squares."
    ],
    "technique": "Use a thin knife wiped between cuts.",
    "expect": "Silky potato leaves held by soft golden egg.",
    "storage": "Chill within two hours if serving cold.",
    "note": "The corner piece comes with extra golden edge.",
    "source": "https://www.foodnetwork.com/recipes/spanish-tortilla-12342952",
    "image": "images/spanish-tortilla-bites.png"
  },
  {
    "id": "manchego-quince-canapes",
    "name": "Manchego & Quince Canapés",
    "region": "double",
    "category": "Cold canapés",
    "serves": "12 canapés",
    "time": "10 min prep · no cooking",
    "tags": [
      "Sweet-salty",
      "Cheesy"
    ],
    "ingredients": [
      "120 g Manchego",
      "60 g quince paste",
      "12 plain crackers",
      "12 thyme tips"
    ],
    "ritual": "Top each cracker with aged cheese, quince and a thyme tip.",
    "steps": [
      "Cut cheese into twelve slim triangles. Slice quince paste into twelve smaller tiles.",
      "Lay cheese on crackers, then angle the quince across one edge. Finish with thyme."
    ],
    "technique": "Wet the knife before slicing the sticky paste.",
    "expect": "Nutty sheep’s cheese meets the floral sweetness of quince.",
    "storage": "Assemble shortly before serving to keep crackers crisp.",
    "note": "A little quince goes a long way down the bar.",
    "source": "https://www.bbcgoodfood.com/recipes/manchego-cheese-triangles-quince-preserve",
    "image": "images/manchego-quince-canapes.png"
  },
  {
    "id": "garlic-paprika-almonds",
    "name": "Garlic & Paprika Almonds",
    "region": "double",
    "category": "Salty nibbles",
    "serves": "6 handfuls",
    "time": "5 min prep · 14 min roasting",
    "tags": [
      "Smoky",
      "Crunchy"
    ],
    "ingredients": [
      "240 g plain almonds",
      "12 ml olive oil",
      "1 tsp sweet paprika",
      "½ tsp garlic powder",
      "½ tsp fine salt"
    ],
    "ritual": "Roast almonds, then coat with warm garlic and paprika oil.",
    "steps": [
      "Spread almonds on a tray and roast at 165°C for 12–14 minutes, stirring halfway.",
      "Mix oil, paprika, garlic and salt in a bowl. Add hot nuts and toss thoroughly.",
      "Spread out again to cool before transferring to a bowl."
    ],
    "technique": "Season after roasting to keep paprika sweet.",
    "expect": "A dry crunch with a warm pepper finish.",
    "storage": "Store cooled nuts airtight and identify the almonds when sharing.",
    "note": "A sound accompaniment to a quiet game.",
    "source": "https://nikkivegan.com/garlic-paprika-almonds/",
    "image": "images/garlic-paprika-almonds.png"
  },
  {
    "id": "classic-tomato-bruschetta",
    "name": "Classic Tomato Bruschetta",
    "region": "double",
    "category": "Cold canapés",
    "serves": "12 toasts",
    "time": "12 min prep · 6 min toasting",
    "tags": [
      "Fresh",
      "Herbal"
    ],
    "ingredients": [
      "12 baguette slices",
      "260 g ripe tomatoes",
      "15 ml olive oil",
      "1 garlic clove",
      "8 basil leaves",
      "¼ tsp salt"
    ],
    "ritual": "Rub grilled bread with garlic and top with dressed tomatoes.",
    "steps": [
      "Dice tomatoes and toss with salt. Let drain in a sieve for 5 minutes.",
      "Toast bread at 200°C for 6 minutes. Rub one side with the cut garlic.",
      "Fold torn basil and oil through the tomato. Spoon onto toast and serve."
    ],
    "technique": "Catch the tomato juice for another dressing.",
    "expect": "Warm garlic toast under cool, juicy tomato.",
    "storage": "Dress the bread at the last moment.",
    "note": "Only the ripest tomatoes get a seat.",
    "source": "https://www.cuisinart.com/recipes/appetizers/classic-tomato-bruschetta-recipe.html",
    "image": "images/classic-tomato-bruschetta.png"
  },
  {
    "id": "prosciutto-melon-skewers",
    "name": "Prosciutto & Melon Skewers",
    "region": "double",
    "category": "Cold canapés",
    "serves": "12 skewers",
    "time": "12 min prep · no cooking",
    "tags": [
      "Fresh",
      "Sweet-salty"
    ],
    "ingredients": [
      "240 g peeled melon",
      "6 slices prosciutto",
      "12 mint leaves",
      "5 ml lemon juice"
    ],
    "ritual": "Fold ribbons of ham around melon and pin with mint.",
    "steps": [
      "Cut melon into twelve generous cubes and pat dry. Toss lightly with lemon.",
      "Halve ham slices lengthways. Loosely fold each around melon and secure with mint and a pick."
    ],
    "technique": "Leave a little air in the ribbon of ham.",
    "expect": "Cool melon offsets silky salt-cured pork.",
    "storage": "Keep covered and chilled until serving.",
    "note": "Give the mint leaf the top berth.",
    "source": "https://www.farmanddairy.com/recipes/prosciutto-and-melon-skewers",
    "image": "images/prosciutto-melon-skewers.png"
  },
  {
    "id": "mozzarella-in-carrozza-bites",
    "name": "Mozzarella in Carrozza Bites",
    "region": "double",
    "category": "Warm savouries",
    "serves": "12 bites",
    "time": "15 min prep · 8 min frying",
    "tags": [
      "Cheesy",
      "Crunchy"
    ],
    "ingredients": [
      "6 slices white sandwich bread",
      "120 g drained mozzarella",
      "25 g flour",
      "2 eggs",
      "25 ml milk",
      "60 ml olive oil"
    ],
    "ritual": "Crumb-free little cheese sandwiches take a quick egg dip and a golden fry.",
    "steps": [
      "Pat mozzarella dry, slice and enclose between three pairs of bread slices. Press firmly and quarter.",
      "Dust each piece with flour. Beat eggs with milk and dip each sandwich briefly, coating the edges.",
      "Fry in oil over medium heat in two batches, about 2 minutes per side. Drain and serve warm."
    ],
    "technique": "Keep cheese back from the edge for a tidy seal.",
    "expect": "A crisp egg crust with a stretchy centre.",
    "storage": "Rest a minute before serving.",
    "note": "Pull a corner slowly for the full effect.",
    "source": "https://www.nigella.com/recipes/mozzarella-in-carrozza",
    "image": "images/mozzarella-in-carrozza-bites.png"
  },
  {
    "id": "olive-ascolane",
    "name": "Olive Ascolane",
    "region": "double",
    "category": "Warm savouries",
    "serves": "20 olives",
    "time": "25 min prep · 12 min cooking",
    "tags": [
      "Briny",
      "Crunchy"
    ],
    "ingredients": [
      "20 large pitted green olives",
      "65 g minced pork",
      "10 g Parmesan",
      "1 pinch nutmeg",
      "20 g flour",
      "1 egg",
      "45 g breadcrumbs",
      "400 ml frying oil"
    ],
    "ritual": "Fill olives with a finely chopped pork mixture, crumb and fry.",
    "steps": [
      "Brown pork in a nonstick pan, breaking it small, until cooked to 72°C. Cool and chop finely with Parmesan and nutmeg.",
      "Slit olives down one side. Pinch a small amount of filling into each and close. Dust with flour, dip in beaten egg and coat in crumbs.",
      "Heat oil to 175°C in a small pan less than half full. Fry in small batches until golden and hot inside, about 2 minutes each."
    ],
    "technique": "Large firm olives make stuffing easier. Serve any excess filling separately, heated through.",
    "expect": "Salty olive around a savoury centre with a fine crunch.",
    "storage": "Serve warm while the crumbs are crisp.",
    "note": "A whole antipasto in one olive.",
    "source": "https://www.lucaciano.com/recipes/olive-ascolane-fried-stuffed-olives/",
    "image": "images/olive-ascolane.png"
  },
  {
    "id": "ricotta-spinach-puff-pastry-bites",
    "name": "Ricotta & Spinach Puff Pastry Bites",
    "region": "double",
    "category": "Warm savouries",
    "serves": "12 parcels",
    "time": "20 min prep · 20 min baking",
    "tags": [
      "Pastry",
      "Cheesy"
    ],
    "ingredients": [
      "240 g puff pastry",
      "120 g thawed frozen spinach",
      "120 g ricotta",
      "25 g Parmesan",
      "1 egg"
    ],
    "ritual": "Fold spinach and ricotta into pastry triangles and bake.",
    "steps": [
      "Squeeze spinach in a clean cloth until dry. Chop and mix with ricotta and Parmesan.",
      "Roll pastry thin, cut twelve 8 cm squares and divide filling between them. Brush rims with beaten egg, fold and press closed.",
      "Brush tops with egg and bake at 200°C for 18–22 minutes until puffed and golden."
    ],
    "technique": "Dry spinach keeps the seams sealed.",
    "expect": "Buttery corners frame a soft green filling.",
    "storage": "Serve warm or chill promptly for later.",
    "note": "Leave the crimp of a fork as your signature.",
    "source": "https://www.recipetineats.com/spinach-ricotta-puffs/",
    "image": "images/ricotta-spinach-puff-pastry-bites.png"
  },
  {
    "id": "mini-quiche-lorraine",
    "name": "Mini Quiche Lorraine",
    "region": "double",
    "category": "Warm savouries",
    "serves": "12 mini quiches",
    "time": "20 min prep · 25 min cooking",
    "tags": [
      "Creamy",
      "Meaty"
    ],
    "ingredients": [
      "220 g shortcrust pastry",
      "80 g bacon",
      "2 eggs",
      "90 ml cream",
      "1 pinch nutmeg"
    ],
    "ritual": "Bake little bacon custards in thin pastry shells.",
    "steps": [
      "Dice bacon and fry for 5 minutes until cooked. Drain. Roll pastry thin and cut twelve rounds to line mini muffin wells.",
      "Whisk eggs with cream and nutmeg. Divide bacon between shells and pour custard just below the rims.",
      "Bake at 190°C for 18–22 minutes until puffed and set in the centre."
    ],
    "technique": "Set the tin on a hot sheet for crisp bases.",
    "expect": "Smoky bacon beneath a delicate custard.",
    "storage": "Rest in the tin 5 minutes before lifting out.",
    "note": "Give the custard a moment to collect itself.",
    "source": "https://www.enviedebienmanger.fr/fiche-recette/recette-mini-quiches-lorraine",
    "image": "images/mini-quiche-lorraine.png"
  },
  {
    "id": "savoury-cheese-palmiers",
    "name": "Savoury Cheese Palmiers",
    "region": "double",
    "category": "Salty nibbles",
    "serves": "16 palmiers",
    "time": "12 min prep · 15 min chilling · 16 min baking",
    "tags": [
      "Cheesy",
      "Pastry"
    ],
    "ingredients": [
      "240 g puff pastry",
      "45 g finely grated cheddar",
      "8 g Dijon mustard",
      "½ tsp thyme"
    ],
    "ritual": "Roll both long edges of cheese-covered pastry inward and slice.",
    "steps": [
      "Roll pastry to a 24 × 20 cm rectangle. Spread mustard thinly and scatter cheese and thyme.",
      "Roll both long sides inward until they meet. Chill 15 minutes. Cut into sixteen slices.",
      "Bake cut-side up at 200°C for 14–17 minutes until crisp on both faces."
    ],
    "technique": "Leave room around each spiral for expansion.",
    "expect": "Twin scrolls of mustard, butter and toasted cheese.",
    "storage": "Cool on a rack and serve the same day.",
    "note": "Two scrolls make a rather fine moustache.",
    "source": "https://www.foodnetwork.com/recipes/sandra-lee/savory-cheese-palmiers-recipe-1960868",
    "image": "images/savoury-cheese-palmiers.png"
  },
  {
    "id": "baked-camembert-bites",
    "name": "Baked Camembert Bites",
    "region": "double",
    "category": "Warm savouries",
    "serves": "12 baskets",
    "time": "12 min prep · 15 min baking",
    "tags": [
      "Cheesy",
      "Pastry"
    ],
    "ingredients": [
      "200 g puff pastry",
      "120 g Camembert",
      "45 g cranberry chutney",
      "1 tsp thyme"
    ],
    "ritual": "Nestle cheese and chutney in pastry cups and bake.",
    "steps": [
      "Roll pastry thinly and cut twelve squares large enough to line a mini muffin tin.",
      "Add a small spoonful of chutney and a cube of cheese to each. Scatter thyme.",
      "Bake at 200°C for 14–17 minutes until the rims brown. Rest 3 minutes before lifting out."
    ],
    "technique": "Keep the rind on so the cheese softens in place.",
    "expect": "Mellow molten cheese above tart fruit.",
    "storage": "Serve warm while the centres are soft.",
    "note": "A spoonful of chutney wears the crown.",
    "source": "https://www.tastemade.com/recipes/baked-camembert-chutney-bites",
    "image": "images/baked-camembert-bites.png"
  },
  {
    "id": "cucumber-herbed-cream-cheese-canapes",
    "name": "Cucumber & Herbed Cream Cheese Canapés",
    "region": "double",
    "category": "Cold canapés",
    "serves": "16 rounds",
    "time": "15 min prep · no cooking",
    "tags": [
      "Creamy",
      "Herbal"
    ],
    "ingredients": [
      "1 large cucumber",
      "120 g cream cheese",
      "8 g chives",
      "5 g dill",
      "5 ml lemon juice"
    ],
    "ritual": "Spoon lemon herb cheese onto crisp cucumber coins.",
    "steps": [
      "Cut sixteen thick cucumber rounds and blot dry.",
      "Chop herbs, reserving a few sprigs. Beat cheese with lemon and chopped herbs until spreadable.",
      "Pipe or spoon a rosette on each round and finish with reserved herbs."
    ],
    "technique": "Dry the cucumber just before topping for good grip.",
    "expect": "Cold cucumber snaps beneath a soft herbal swirl.",
    "storage": "Cover and refrigerate until ready to pass.",
    "note": "These go first when the room grows warm.",
    "source": "https://www.food.com/recipe/herbed-cucumber-canapes-76640",
    "image": "images/cucumber-herbed-cream-cheese-canapes.png"
  },
  {
    "id": "french-onion-crostini",
    "name": "French Onion Crostini",
    "region": "double",
    "category": "Warm savouries",
    "serves": "12 crostini",
    "time": "12 min prep · 40 min cooking",
    "tags": [
      "Cheesy",
      "Sweet-salty"
    ],
    "ingredients": [
      "300 g onions",
      "20 g butter",
      "5 ml sherry vinegar",
      "12 baguette slices",
      "70 g Gruyère",
      "¼ tsp salt"
    ],
    "ritual": "Slowly brown onions, then grill on toast beneath grated Gruyère.",
    "steps": [
      "Slice onions thinly and soften with butter and salt over low heat for 30–35 minutes. Stir often, loosening browned bits with a splash of water.",
      "Add vinegar and cook off excess liquid. Toast bread under the grill.",
      "Pile onions onto toast and finish with cheese. Grill for 2–3 minutes until bubbling."
    ],
    "technique": "Brown slowly enough for the onions to turn sweet throughout.",
    "expect": "The dark sweetness of onion soup in a crisp bite.",
    "storage": "Serve straight from the grill.",
    "note": "Everything good about onion soup, minus the spoon.",
    "source": "https://dutchfarms.com/recipes/french-onion-crostini/",
    "image": "images/french-onion-crostini.png"
  },
  {
    "id": "mini-cheese-burek-spirals",
    "name": "Mini Cheese Burek Spirals",
    "region": "double",
    "category": "Warm savouries",
    "serves": "8 spirals",
    "time": "20 min prep · 25 min baking",
    "tags": [
      "Cheesy",
      "Pastry"
    ],
    "ingredients": [
      "8 filo sheets",
      "200 g feta",
      "100 g cottage cheese",
      "1 egg",
      "40 g melted butter"
    ],
    "ritual": "Coil thin cheese-filled filo ropes into spirals and bake.",
    "steps": [
      "Mash feta with drained cottage cheese and egg. Cover unused filo with a barely damp towel.",
      "Brush one sheet with butter and run one eighth of the filling along a long edge. Roll loosely and curl into a coil. Repeat.",
      "Set coils together on parchment, brush with remaining butter and bake at 190°C for 23–28 minutes until golden and hot throughout."
    ],
    "technique": "Leave slack in the roll so it curves without tearing.",
    "expect": "Shattering filo gives way to a tender, salty middle.",
    "storage": "Serve warm with plain yoghurt.",
    "note": "Every turn holds a little more cheese.",
    "source": "https://www.balkanbasics.com/blog/CheeseBurekSpirals",
    "image": "images/mini-cheese-burek-spirals.png"
  },
  {
    "id": "ajvar-kajmak-crostini",
    "name": "Ajvar & Kajmak Crostini",
    "region": "double",
    "category": "Cold canapés",
    "serves": "12 toasts",
    "time": "10 min prep · 7 min baking",
    "tags": [
      "Creamy",
      "Smoky"
    ],
    "ingredients": [
      "12 baguette slices",
      "10 ml olive oil",
      "100 g ajvar",
      "90 g kajmak",
      "5 g parsley"
    ],
    "ritual": "Spread pepper relish and cool kajmak over crisp toast.",
    "steps": [
      "Brush bread with oil and bake at 190°C for 6–8 minutes. Cool until just warm.",
      "Spread ajvar across each toast. Add a smaller spoon of kajmak, then scatter chopped parsley."
    ],
    "technique": "For a kajmak-style topping, blend equal weights of cream cheese and softened butter.",
    "expect": "Roasted pepper sweetness meets rich cultured cream.",
    "storage": "Keep toppings cold and toast separate until serving.",
    "note": "Leave a little red showing at the edges.",
    "source": "https://www.recipesfromeurope.com/ajvar-recipe/",
    "image": "images/ajvar-kajmak-crostini.png"
  },
  {
    "id": "feta-stuffed-cherry-peppers",
    "name": "Feta-Stuffed Cherry Peppers",
    "region": "double",
    "category": "Cold canapés",
    "serves": "16 peppers",
    "time": "15 min prep · no cooking",
    "tags": [
      "Tangy",
      "Briny"
    ],
    "ingredients": [
      "16 pickled cherry peppers",
      "100 g feta",
      "40 g cream cheese",
      "10 ml olive oil",
      "1 tsp dried oregano"
    ],
    "ritual": "Pipe whipped feta into drained pickled peppers.",
    "steps": [
      "Drain peppers, remove stems and seeds if needed and pat cavities dry.",
      "Mash feta with cream cheese, oil and oregano. Spoon into a small food bag and snip the corner.",
      "Fill peppers just to their rims. Arrange upright in a shallow dish."
    ],
    "technique": "Dry pepper cavities keep the cheese from slipping out.",
    "expect": "Brisk pickled pepper gives way to creamy saltiness.",
    "storage": "Keep refrigerated and serve chilled.",
    "note": "Tiny scarlet cups require no washing up.",
    "source": "https://www.food.com/recipe/cherry-peppers-stuffed-with-feta-12671",
    "image": "images/feta-stuffed-cherry-peppers.png"
  },
  {
    "id": "sesame-cheese-sticks",
    "name": "Sesame Cheese Sticks",
    "region": "double",
    "category": "Salty nibbles",
    "serves": "18 sticks",
    "time": "12 min prep · 15 min baking",
    "tags": [
      "Cheesy",
      "Crunchy"
    ],
    "ingredients": [
      "240 g puff pastry",
      "45 g grated mature cheese",
      "15 g sesame seeds",
      "1 beaten egg"
    ],
    "ritual": "Fold grated cheese into pastry and bake sesame-topped batons.",
    "steps": [
      "Roll pastry to a 30 × 20 cm sheet. Cover half with cheese, fold over and roll gently to seal.",
      "Brush with egg and press sesame into the surface. Cut eighteen narrow strips.",
      "Bake spaced apart at 200°C for 13–16 minutes, until deeply golden."
    ],
    "technique": "A brief chill makes neat straight cuts easier.",
    "expect": "Nutty seeds and caramelised cheese along a flaky stick.",
    "storage": "Cool fully before putting into an airtight tin.",
    "note": "Stand them upright for an edible set of darts.",
    "source": "https://www.bbcgoodfood.com/recipes/multi-seed-cheese-straws",
    "image": "images/sesame-cheese-sticks.png"
  },
  {
    "id": "crispy-breaded-kackavalj-bites",
    "name": "Crispy Breaded Kačkavalj Bites",
    "region": "double",
    "category": "Warm savouries",
    "serves": "12 bites",
    "time": "15 min prep · 20 min chilling · 6 min frying",
    "tags": [
      "Cheesy",
      "Crunchy"
    ],
    "ingredients": [
      "180 g kačkavalj",
      "25 g flour",
      "1 beaten egg",
      "65 g fine breadcrumbs",
      "400 ml frying oil"
    ],
    "ritual": "Double-crumb firm cheese cubes and fry briefly.",
    "steps": [
      "Cut cold cheese into twelve cubes. Coat with flour, egg and crumbs, then repeat the egg and crumb coat.",
      "Chill 20 minutes. Heat oil in a small deep pan to 175°C, keeping it less than half full.",
      "Fry small batches for 60–90 seconds until golden. Drain and rest briefly before eating."
    ],
    "technique": "Cover every corner to prevent leaks. Firm young provolone works in place of kačkavalj.",
    "expect": "A thin crisp jacket holds a warm yielding centre.",
    "storage": "Best passed warm in small batches.",
    "note": "A tidy jacket matters even at supper.",
    "source": "https://kulinaria.bg/recipes/kashkaval-pane",
    "image": "images/crispy-breaded-kackavalj-bites.png"
  },
  {
    "id": "steak-horseradish-crostini",
    "name": "Steak & Horseradish Crostini",
    "region": "triple",
    "category": "Cold canapés",
    "serves": "12 crostini",
    "time": "15 min prep · 10 min cooking · 3 min resting",
    "tags": [
      "Meaty",
      "Peppery"
    ],
    "ingredients": [
      "200 g sirloin steak",
      "12 baguette slices",
      "10 ml olive oil",
      "60 g sour cream",
      "12 g prepared horseradish",
      "¼ tsp salt"
    ],
    "ritual": "Sear sirloin and fold thin slices over horseradish toast.",
    "steps": [
      "Toast bread at 200°C for 6 minutes. Mix sour cream with horseradish.",
      "Salt steak and sear in hot oil, turning until its centre reaches 63°C. Rest at least 3 minutes.",
      "Slice thinly across the grain. Spread toast with cream and fold a ribbon of steak over each."
    ],
    "technique": "Cut across the visible muscle fibres to make bite-sized pieces tender.",
    "expect": "Warm beef and cool peppery cream on a crisp edge.",
    "storage": "Assemble just before serving.",
    "note": "Horseradish keeps the conversation lively.",
    "source": "https://www.williams-sonoma.com/recipe/crostini-with-steak-and-horseradish-cream.html",
    "image": "images/steak-horseradish-crostini.png"
  },
  {
    "id": "duck-confit-toasts",
    "name": "Duck Confit Toasts",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "12 toasts",
    "time": "12 min prep · 15 min cooking",
    "tags": [
      "Meaty",
      "Sweet-salty"
    ],
    "ingredients": [
      "1 cooked confit duck leg",
      "12 baguette slices",
      "45 g fig chutney",
      "2 tsp thyme leaves"
    ],
    "ritual": "Crisp shredded duck in its own fat and serve on fig-smeared toast.",
    "steps": [
      "Remove skin and bones. Shred meat and chop skin finely.",
      "Fry skin gently until crisp, then add meat and thyme. Stir until steaming hot throughout, at least 74°C for reheated duck.",
      "Toast bread, spread lightly with chutney and heap with duck and crisp skin."
    ],
    "technique": "Use a little reserved duck fat to toast the bread.",
    "expect": "Soft dark meat, crackling skin and a little fig sweetness.",
    "storage": "Keep cooked duck chilled until reheating.",
    "note": "Save a shard of crackling for each toast.",
    "source": "https://www.foodnetwork.com/recipes/duck-confit-on-country-toast-with-fig-chutney-recipe-1951529",
    "image": "images/duck-confit-toasts.png"
  },
  {
    "id": "bacon-wrapped-halloumi",
    "name": "Bacon-Wrapped Halloumi",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "12 batons",
    "time": "12 min prep · 20 min baking",
    "tags": [
      "Smoky",
      "Cheesy"
    ],
    "ingredients": [
      "200 g halloumi",
      "6 thin bacon rashers",
      "5 ml honey",
      "1 tsp lemon juice"
    ],
    "ritual": "Wrap halloumi in bacon and finish with lemon honey.",
    "steps": [
      "Cut cheese into twelve batons. Halve the rashers across and wrap each stick once, seam underneath.",
      "Roast on a lined tray at 205°C for 16–20 minutes, turning halfway, until bacon is cooked and crisp.",
      "Mix honey with lemon. Brush lightly on hot batons before serving."
    ],
    "technique": "Use thin bacon so it crisps before the cheese dries.",
    "expect": "Salty, springy cheese with a smoky shell.",
    "storage": "Serve warm with picks.",
    "note": "A touch of honey tips the balance.",
    "source": "https://www.dietdoctor.com/recipes/bacon-wrapped-halloumi-cheese",
    "image": "images/bacon-wrapped-halloumi.png"
  },
  {
    "id": "pear-blue-cheese-prosciutto-bites",
    "name": "Pear, Blue Cheese & Prosciutto Bites",
    "region": "triple",
    "category": "Cold canapés",
    "serves": "12 bites",
    "time": "12 min prep · no cooking",
    "tags": [
      "Sweet-salty",
      "Fresh"
    ],
    "ingredients": [
      "2 firm ripe pears",
      "75 g blue cheese",
      "6 slices prosciutto",
      "5 ml lemon juice"
    ],
    "ritual": "Wrap blue cheese and pear together in fine folds of ham.",
    "steps": [
      "Core pears and cut six wedges from each. Brush with lemon.",
      "Cut twelve slim pieces of cheese and press one against each wedge. Wrap with half a slice of ham.",
      "Secure with cocktail picks and arrange cut-side up."
    ],
    "technique": "Choose firm pears that hold a pick without splitting.",
    "expect": "Juicy pear mellows the sharp cheese and salty ham.",
    "storage": "Chill until serving, preferably within the hour.",
    "note": "Leave the pear skin on for evening colour.",
    "source": "https://www.kingstoncoop.org/prosciutto-wrapped-pear-blue-cheese-bites",
    "image": "images/pear-blue-cheese-prosciutto-bites.png"
  },
  {
    "id": "coronation-chicken-tartlets",
    "name": "Coronation Chicken Tartlets",
    "region": "triple",
    "category": "Cold canapés",
    "serves": "12 tartlets",
    "time": "15 min prep · 2 min cooking",
    "tags": [
      "Creamy",
      "Spiced"
    ],
    "ingredients": [
      "12 baked savoury tart shells",
      "150 g chilled cooked chicken",
      "35 g mayonnaise",
      "25 g plain yoghurt",
      "15 g mango chutney",
      "1 tsp curry powder",
      "5 ml oil",
      "5 ml lemon juice"
    ],
    "ritual": "Dress diced chicken with mild curry cream and spoon into crisp shells.",
    "steps": [
      "Warm curry powder in oil over low heat for 30 seconds. Cool completely.",
      "Whisk with mayonnaise, yoghurt, chutney and lemon. Fold in finely diced cooked chicken.",
      "Chill filling until needed, then divide among ready-baked shells."
    ],
    "technique": "Cut chicken smaller than the bowl of a teaspoon for an even filling.",
    "expect": "A buttery case with gentle spice and a sweet mango finish.",
    "storage": "Use thoroughly cooked, refrigerated chicken. Keep filling cold until service.",
    "note": "A small coronation deserves its own golden shell.",
    "source": "https://www.bbcgoodfood.com/recipes/ultimate-makeover-coronation-chicken",
    "image": "images/coronation-chicken-tartlets.png"
  },
  {
    "id": "mini-crab-cakes",
    "name": "Mini Crab Cakes",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "12 cakes",
    "time": "15 min prep · 20 min chilling · 10 min cooking",
    "tags": [
      "Seafood",
      "Crunchy"
    ],
    "ingredients": [
      "200 g cooked crabmeat",
      "45 g breadcrumbs",
      "1 small egg",
      "20 g mayonnaise",
      "5 g Dijon mustard",
      "10 g parsley",
      "20 ml oil"
    ],
    "ritual": "Bind crab lightly, chill the cakes and pan-fry to a golden crust.",
    "steps": [
      "Pick crab over for shell and drain well. Mix egg, mayonnaise, mustard and chopped parsley.",
      "Fold in crab and half the crumbs. Shape twelve patties, coat in remaining crumbs and chill 20 minutes.",
      "Fry in oil over medium heat for 3–4 minutes a side until browned and piping hot in the centre."
    ],
    "technique": "Fold rather than beat to keep little flakes of crab intact.",
    "expect": "A crisp shell yields to sweet, delicate crab.",
    "storage": "Serve immediately. Keep uncooked cakes refrigerated.",
    "note": "A little restraint with the crumbs rewards the cook.",
    "source": "https://www.bonappetit.com/recipe/mini-crab-cakes",
    "image": "images/mini-crab-cakes.png"
  },
  {
    "id": "smoked-trout-dill-rye-toasts",
    "name": "Smoked Trout & Dill Rye Toasts",
    "region": "triple",
    "category": "Cold canapés",
    "serves": "12 rye toasts",
    "time": "12 min prep · 5 min toasting",
    "tags": [
      "Seafood",
      "Smoky"
    ],
    "ingredients": [
      "6 rye bread slices",
      "140 g hot-smoked trout",
      "60 g crème fraîche",
      "10 ml lemon juice",
      "6 g dill"
    ],
    "ritual": "Top dark rye with lemon cream, flakes of trout and dill.",
    "steps": [
      "Halve rye slices and toast at 190°C for about 5 minutes. Cool.",
      "Check trout for bones and lift into flakes. Stir lemon and half the chopped dill into the cream.",
      "Spread rye with cream, lay trout on top and finish with remaining dill."
    ],
    "technique": "Hot-smoked trout lifts into firm petals without slicing.",
    "expect": "Malty rye, gentle smoke and a fresh dill finish.",
    "storage": "Keep fish refrigerated and assemble shortly before serving.",
    "note": "Dark rye sets the silver trout off nicely.",
    "source": "https://hr.umich.edu/benefits-wellness/health/mhealthy/physical-well-being/nutrition/mhealthy-recipes/smoked-trout-canapes",
    "image": "images/smoked-trout-dill-rye-toasts.png"
  },
  {
    "id": "sesame-prawn-toast",
    "name": "Sesame Prawn Toast",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "16 triangles",
    "time": "15 min prep · 12 min frying",
    "tags": [
      "Seafood",
      "Crunchy"
    ],
    "ingredients": [
      "4 sandwich bread slices",
      "180 g raw peeled prawns",
      "1 egg white",
      "5 g grated ginger",
      "5 ml soy sauce",
      "25 g sesame seeds",
      "100 ml frying oil"
    ],
    "ritual": "Spread prawn paste thinly onto bread, coat with sesame and fry.",
    "steps": [
      "Pat prawns dry and pulse with egg white, ginger and soy until sticky. Spread evenly to the edges of the bread in a thin layer.",
      "Press sesame into the paste. Cut each slice diagonally into four triangles.",
      "Shallow-fry in small batches at moderate heat, topping down first, about 2 minutes per side. Check that the prawn layer is opaque and reaches 63°C before draining."
    ],
    "technique": "A thin even layer cooks before the sesame becomes too dark.",
    "expect": "Toast crackles beneath a springy sesame-studded topping.",
    "storage": "Separate utensils that touch raw prawns from the serving plate.",
    "note": "Listen for the toast before you taste it.",
    "source": "https://www.tesco.com/recipes/en-GB/recipe/sesame-prawn-toast",
    "image": "images/sesame-prawn-toast.png"
  },
  {
    "id": "salmon-tartare-cucumber-cups",
    "name": "Salmon Tartare Cucumber Cups",
    "region": "triple",
    "category": "Cold canapés",
    "serves": "12 cucumber cups",
    "time": "15 min prep · no cooking",
    "tags": [
      "Seafood",
      "Fresh"
    ],
    "ingredients": [
      "1 large cucumber",
      "140 g hot-smoked salmon",
      "10 g capers",
      "10 ml lemon juice",
      "8 ml olive oil",
      "5 g dill"
    ],
    "ritual": "Spoon a tartare-style dice of hot-smoked salmon into crisp cucumber cups.",
    "steps": [
      "Cut twelve thick cucumber rounds. Scoop a shallow hollow from each, leaving the base intact. Blot dry.",
      "Remove skin and pin bones from salmon. Dice finely with a knife and fold with chopped capers, lemon, oil and dill.",
      "Fill cups just before serving and finish with any reserved dill tips."
    ],
    "technique": "Use cooked hot-smoked salmon for this house tartare. A knife keeps its texture distinct.",
    "expect": "Cool cucumber and a bright, briny filling with a wisp of smoke.",
    "storage": "Keep salmon and cups refrigerated until assembly.",
    "note": "A chilled little cup between throws.",
    "source": "https://www.bluecirclefoods.com/blogs/recipes/smoked-salmon-cucumber-cups",
    "image": "images/salmon-tartare-cucumber-cups.png"
  },
  {
    "id": "tuna-caper-crostini",
    "name": "Tuna & Caper Crostini",
    "region": "triple",
    "category": "Cold canapés",
    "serves": "12 crostini",
    "time": "12 min prep · 6 min toasting",
    "tags": [
      "Briny",
      "Seafood"
    ],
    "ingredients": [
      "12 baguette slices",
      "150 g drained canned tuna",
      "15 g capers",
      "15 ml olive oil",
      "10 ml lemon juice",
      "5 g parsley"
    ],
    "ritual": "Roughly mash tuna with capers and spoon onto warm toast.",
    "steps": [
      "Toast bread at 200°C for about 6 minutes.",
      "Chop capers and parsley. Flake tuna and fold with oil and lemon until just spreadable.",
      "Mix in capers and parsley, then divide between toasts."
    ],
    "technique": "Leave some larger tuna flakes for a more generous bite.",
    "expect": "Briny capers cut through rich tuna and olive oil.",
    "storage": "Store the topping chilled and toast separately.",
    "note": "Use the good oil here.",
    "source": "https://www.foodnetwork.com/recipes/dave-lieberman/tuna-caper-crostini-recipe-1945163",
    "image": "images/tuna-caper-crostini.png"
  },
  {
    "id": "caramelised-onion-goat-cheese-tartlets",
    "name": "Caramelised Onion & Goat Cheese Tartlets",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "12 tartlets",
    "time": "15 min prep · 50 min cooking",
    "tags": [
      "Pastry",
      "Tangy"
    ],
    "ingredients": [
      "240 g puff pastry",
      "300 g onions",
      "18 g butter",
      "8 ml balsamic vinegar",
      "80 g soft goat cheese",
      "1 tsp thyme"
    ],
    "ritual": "Bake pastry squares under jammy onion and tangy goat cheese.",
    "steps": [
      "Slice onions thinly. Cook in butter over low heat for about 30 minutes, stirring often. Stir in vinegar and cook dry.",
      "Cut pastry into twelve squares and lightly score a border on each. Prick the centres.",
      "Divide cooled onion and goat cheese between squares. Scatter thyme and bake at 200°C for 17–20 minutes until the bases are crisp."
    ],
    "technique": "Cool the onions before putting them on pastry.",
    "expect": "Dark onion sweetness against soft, tangy cheese.",
    "storage": "Serve just warm so the goat cheese stays creamy.",
    "note": "Slow onions reward a patient hand.",
    "source": "https://www.foodnetwork.com/recipes/trisha-yearwood/caramelized-vidalia-onion-and-goat-cheese-tartlets-4720242",
    "image": "images/caramelised-onion-goat-cheese-tartlets.png"
  },
  {
    "id": "crispy-polenta-with-mushroom-ragout",
    "name": "Crispy Polenta with Mushroom Ragout",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "12 squares",
    "time": "15 min prep · 22 min cooking · 1 h chilling",
    "tags": [
      "Earthy",
      "Herbal"
    ],
    "ingredients": [
      "90 g instant polenta",
      "400 ml vegetable stock",
      "220 g mushrooms",
      "20 g butter",
      "10 ml oil",
      "1 garlic clove",
      "1 tsp thyme"
    ],
    "ritual": "Crisp chilled polenta squares and top with buttery mushroom ragout.",
    "steps": [
      "Whisk polenta into simmering stock. Cook for the packet time until stiff. Spread in a shallow 18 × 12 cm tin and chill promptly for an hour.",
      "Chop mushrooms and fry in butter until browned. Add minced garlic, thyme and a spoonful of water and cook down to a glossy topping.",
      "Cut polenta into twelve. Pan-fry in oil until crisp on both sides and piping hot. Spoon mushrooms onto each square."
    ],
    "technique": "Dry the polenta surface before frying to build a good crust.",
    "expect": "Golden corn crust beneath a savoury mushroom gloss.",
    "storage": "Serve as soon as topped.",
    "note": "The little golden plinth is part of the pleasure.",
    "source": "https://www.epicurious.com/recipes/food/views/polenta-with-mushroom-ragout-366509",
    "image": "images/crispy-polenta-with-mushroom-ragout.png"
  },
  {
    "id": "truffle-parmesan-potato-bites",
    "name": "Truffle Parmesan Potato Bites",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "16 halves",
    "time": "10 min prep · 35 min cooking",
    "tags": [
      "Earthy",
      "Cheesy"
    ],
    "ingredients": [
      "8 small potatoes",
      "15 ml olive oil",
      "30 g Parmesan",
      "5 ml truffle oil",
      "¼ tsp salt",
      "5 g chives"
    ],
    "ritual": "Roast potatoes against Parmesan and perfume with truffle oil at the table.",
    "steps": [
      "Halve potatoes. Toss with olive oil and salt. Arrange sixteen small mounds of Parmesan on baking paper.",
      "Press a potato cut-side down into each mound. Roast at 200°C for 30–35 minutes until tender.",
      "Rest 3 minutes for the crust to firm. Lift with a palette knife and finish with truffle oil and snipped chives."
    ],
    "technique": "Add truffle oil drop by drop after roasting so its aroma survives.",
    "expect": "A crisp cheese lace and a soft earthy centre.",
    "storage": "Serve warm with the golden side showing.",
    "note": "Truffle should enter quietly.",
    "source": "https://www.mieleexperience.com.au/?recipepdf=2023",
    "image": "images/truffle-parmesan-potato-bites.png"
  },
  {
    "id": "mini-welsh-rarebit-toasts",
    "name": "Mini Welsh Rarebit Toasts",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "12 toasts",
    "time": "10 min prep · 9 min cooking",
    "tags": [
      "Cheesy",
      "Peppery"
    ],
    "ingredients": [
      "6 slices country bread",
      "15 g butter",
      "15 g flour",
      "70 ml dark ale",
      "90 g mature cheddar",
      "8 g Dijon mustard",
      "5 ml Worcestershire sauce"
    ],
    "ritual": "Make a thick ale-and-cheddar sauce and grill until blistered.",
    "steps": [
      "Toast bread on both sides and halve. Melt butter and stir in flour for a minute.",
      "Whisk in ale gradually and cook until thick. Off heat stir in grated cheddar, mustard and Worcestershire.",
      "Spread to the edges of each toast. Grill for 2–3 minutes until browned in spots."
    ],
    "technique": "Keep cheese off direct heat while melting for a smooth sauce.",
    "expect": "A malty, mustard-sharp cap on crisp toast.",
    "storage": "Eat while the cheese still bubbles.",
    "note": "A respectable destination for the last splash of ale.",
    "source": "https://www.wales.com/visit/food-and-drink/welsh-recipes/welsh-rarebit",
    "image": "images/mini-welsh-rarebit-toasts.png"
  },
  {
    "id": "parmesan-crisps-with-whipped-ricotta",
    "name": "Parmesan Crisps with Whipped Ricotta",
    "region": "triple",
    "category": "Salty nibbles",
    "serves": "12 crisps",
    "time": "12 min prep · 7 min baking",
    "tags": [
      "Cheesy",
      "Crunchy"
    ],
    "ingredients": [
      "75 g finely grated Parmesan",
      "100 g drained ricotta",
      "5 ml olive oil",
      "½ tsp lemon zest",
      "1 tsp thyme leaves"
    ],
    "ritual": "Bake lacy Parmesan discs and top with whipped lemon ricotta.",
    "steps": [
      "Make twelve thin, spaced circles of Parmesan on lined trays. Bake at 190°C for 5–7 minutes until golden.",
      "Leave to harden on the tray. Beat ricotta with oil and lemon zest until smooth.",
      "Pipe small dots of ricotta onto cold crisps and finish with thyme."
    ],
    "technique": "Use a restrained topping so the delicate wafers keep their snap.",
    "expect": "Toasted cheese lace against a cool milky centre.",
    "storage": "Fill at the last moment. Store crisps dry and ricotta chilled.",
    "note": "Thin enough to see the tablecloth through.",
    "source": "https://www.sbs.com.au/food/recipe/parmigiano-reggiano-sandwich-with-whipped-ricotta-and-prosciutto/5gq8go624",
    "image": "images/parmesan-crisps-with-whipped-ricotta.png"
  },
  {
    "id": "toasted-ravioli",
    "name": "Toasted Ravioli",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "16 ravioli",
    "time": "12 min prep · 15 min baking",
    "tags": [
      "Cheesy",
      "Crunchy"
    ],
    "ingredients": [
      "16 fresh small cheese ravioli",
      "1 egg",
      "15 ml milk",
      "55 g breadcrumbs",
      "20 g Parmesan",
      "10 ml olive oil",
      "100 g tomato pasta sauce"
    ],
    "ritual": "Bread fresh ravioli, bake to a crisp and serve with warm tomato sauce.",
    "steps": [
      "Heat oven to 205°C. Beat egg with milk. Mix crumbs and grated cheese.",
      "Dip fresh ravioli in egg and press into crumbs. Space on a lined tray and drizzle with oil.",
      "Bake 12–16 minutes, turning halfway, until crisp and the pasta is tender and filling steaming. Heat sauce in a small pan for dipping."
    ],
    "technique": "Use fresh refrigerated pasta for a tender centre.",
    "expect": "A toasted crumb gives way to a soft cheese pocket.",
    "storage": "Serve immediately with sauce alongside.",
    "note": "A sauce bowl at either end keeps the peace.",
    "source": "https://www.foodnetwork.com/recipes/jeff-mauro/toasted-ravioli-1-5388908",
    "image": "images/toasted-ravioli.png"
  },
  {
    "id": "jalapeno-cream-cheese-poppers",
    "name": "Jalapeño & Cream Cheese Poppers",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "16 halves",
    "time": "15 min prep · 20 min baking",
    "tags": [
      "Spicy",
      "Creamy"
    ],
    "ingredients": [
      "8 jalapeños",
      "120 g cream cheese",
      "45 g mature cheddar",
      "25 g breadcrumbs",
      "10 g butter"
    ],
    "ritual": "Fill pepper boats with cheese and bake beneath buttered crumbs.",
    "steps": [
      "Halve peppers lengthways and remove seeds and pale ribs with a teaspoon. Wash hands and board.",
      "Mix cream cheese and grated cheddar. Fill the pepper halves. Melt butter and toss with crumbs.",
      "Press crumbs onto the filling and bake at 195°C for 18–22 minutes until the peppers soften and the tops brown."
    ],
    "technique": "Wear gloves when handling hot peppers and keep hands away from eyes.",
    "expect": "Sweet heat gives way to cooling cheese.",
    "storage": "Rest a few minutes before serving as the filling stays hot.",
    "note": "A bold opening throw.",
    "source": "https://www.budgetbytes.com/jalapeno-poppers/",
    "image": "images/jalapeno-cream-cheese-poppers.png"
  },
  {
    "id": "tempura-vegetables",
    "name": "Tempura Vegetables",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "4 small servings",
    "time": "15 min prep · 12 min frying",
    "tags": [
      "Crunchy",
      "Fresh"
    ],
    "ingredients": [
      "120 g courgette",
      "100 g carrot",
      "100 g red pepper",
      "85 g plain flour",
      "25 g cornflour",
      "130 ml ice-cold sparkling water",
      "500 ml frying oil",
      "¼ tsp salt"
    ],
    "ritual": "Dip slim vegetables in cold batter and fry in small batches.",
    "steps": [
      "Slice carrot into thin sticks and other vegetables into narrow strips. Dry thoroughly. Heat oil to 175°C in a small pan no more than half full.",
      "Dust vegetables with a spoonful of the flour. Stir remaining flour and cornflour with cold water just until streaky.",
      "Dip individual pieces and fry in small batches for 2–3 minutes until tender and crisp. Drain on a rack and salt lightly."
    ],
    "technique": "Mix batter just before frying and leave small lumps alone.",
    "expect": "An airy, fragile crust around sweet vegetables.",
    "storage": "Serve each batch promptly while the next cooks.",
    "note": "The cook gets the first crisp sliver.",
    "source": "https://www.kikkoman.com/en/cookbook/recipe/00000946.html",
    "image": "images/tempura-vegetables.png"
  },
  {
    "id": "mini-chicken-satay-skewers",
    "name": "Mini Chicken Satay Skewers",
    "region": "triple",
    "category": "Warm savouries",
    "serves": "12 skewers",
    "time": "15 min prep · 20 min marinating · 12 min cooking",
    "tags": [
      "Nutty",
      "Spiced"
    ],
    "ingredients": [
      "300 g boneless chicken thigh",
      "15 ml soy sauce",
      "8 g curry powder",
      "10 ml oil",
      "40 g peanut butter",
      "60 ml coconut milk",
      "10 ml lime juice"
    ],
    "ritual": "Grill curry-marinated chicken strips and pass warm peanut sauce.",
    "steps": [
      "Cut chicken into twelve thin strips. Mix with half the soy, curry powder and oil. Refrigerate 20 minutes and thread onto skewers.",
      "Stir peanut butter, coconut milk and remaining soy over low heat until smooth. Finish with lime. Keep separate from the raw chicken.",
      "Grill skewers on a hot ridged pan, turning regularly for 8–12 minutes until chicken reaches 75°C. Transfer with clean tongs."
    ],
    "technique": "Keep the strips evenly thin so the tips stay tender.",
    "expect": "Charred edges with a mellow peanut and coconut dip.",
    "storage": "Serve hot and flag the peanuts for guests.",
    "note": "Reserve a clean spoon for the sauce.",
    "source": "https://www.bbcgoodfood.com/recipes/balinese-chicken-satay",
    "image": "images/mini-chicken-satay-skewers.png"
  },
  {
    "id": "gorgonzola-walnut-stuffed-dates",
    "name": "Gorgonzola & Walnut Stuffed Dates",
    "region": "triple",
    "category": "Cold canapés",
    "serves": "12 dates",
    "time": "12 min prep · 6 min toasting",
    "tags": [
      "Sweet-salty",
      "Nutty"
    ],
    "ingredients": [
      "12 Medjool dates",
      "75 g Gorgonzola",
      "30 g walnuts",
      "5 ml honey",
      "1 tsp orange zest"
    ],
    "ritual": "Stuff split dates with blue cheese and toasted walnut and finish with orange.",
    "steps": [
      "Toast walnuts at 175°C for 5–6 minutes, cool and break into twelve pieces.",
      "Slit dates lengthways, remove every stone and check the cavities. Divide cheese between them.",
      "Nestle a walnut into each and finish with a thread of honey and fine orange zest."
    ],
    "technique": "Choose a soft Gorgonzola dolce that can be spooned into the fruit.",
    "expect": "Deep fruit sweetness with sharp cheese and a toasted finish.",
    "storage": "Cover and refrigerate until shortly before serving.",
    "note": "An excellent reason to linger after the last round.",
    "source": "https://walnuts.org/recipe/cheese-stuffed-date-trio-with-walnuts/",
    "image": "images/gorgonzola-walnut-stuffed-dates.png"
  },
  {
    "id": "the-chairmans-board",
    "name": "The Chairman’s Board",
    "region": "bull",
    "category": "House specialties",
    "serves": "6 to share",
    "time": "25 min prep · 14 min cooking · 15 min cooling",
    "tags": [
      "Sharing",
      "Sweet-salty",
      "Briny"
    ],
    "ingredients": [
      "150 g aged cheddar",
      "120 g Manchego",
      "100 g cured salami",
      "80 g prosciutto",
      "100 g drained green olives",
      "30 ml olive oil",
      "3 strips orange zest",
      "1 tsp fennel seeds",
      "80 g almonds",
      "½ tsp smoked paprika",
      "¼ tsp sea salt",
      "80 g dried figs",
      "60 ml water",
      "10 ml sherry vinegar",
      "8 g honey",
      "18 crackers",
      "120 g grapes"
    ],
    "ritual": "Make a little fig conserve and warm-spiced almonds, then build a board around aged cheeses and folded charcuterie.",
    "steps": [
      "Chop figs and simmer with water, vinegar and honey for 10–12 minutes until soft and spoonable. Cool in a ramekin.",
      "Roast almonds at 165°C for 10–12 minutes. Toss with 5 ml oil, paprika and salt. Warm remaining oil, fennel and zest gently in a pan for a minute. Toss with the olives and cool.",
      "Cut cheddar into uneven shards and Manchego into slim triangles. Anchor opposite ends of a large board with the cheeses and place small bowls of fig conserve, olives and almonds between them.",
      "Fold prosciutto into ribbons, fan the salami beside it and fill gaps with grapes. Add crackers last. Give each cheese a knife and the conserve its own spoon."
    ],
    "technique": "Use separate bowls for juicy olives and almonds so the crackers stay dry and guests can identify the nuts.",
    "expect": "A leisurely progression from sharp cheese and citrus olives to dark figs and toasted spice.",
    "storage": "Keep meats and cheeses chilled until assembling. Refrigerate perishables within two hours and replenish crackers as needed.",
    "note": "The chairman passes the board clockwise.",
    "source": "https://ainttooproudtomeg.com/what-to-put-on-a-charcuterie-board/",
    "image": "images/the-chairmans-board.png"
  }
]);

