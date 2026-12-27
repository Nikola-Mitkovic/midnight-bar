'use strict';
const boardCollections = {
  solid: 'The Club Sandwich Collection',
  stripe: 'The Grill Collection',
  black: 'The House Signatures'
};
const sandwiches = [
  {
    "id": "classic-triple-decker-club",
    "name": "Classic Triple-Decker Club",
    "ball": 1,
    "region": "solid",
    "category": "Club",
    "serves": "Serves 1",
    "time": "10 min prep · 8 min cooking",
    "tags": [
      "Chicken",
      "Bacon"
    ],
    "ingredients": [
      "3 slices white toast bread",
      "90 g cooked chicken breast",
      "2 smoked bacon rashers",
      "20 g mayonnaise",
      "2 lettuce leaves",
      "60 g tomato"
    ],
    "ritual": "Crisp the bacon and build two tiers on warm toast.",
    "steps": [
      "Fry bacon until cooked through and crisp, about 6–8 minutes. Drain on paper.",
      "Toast all three slices. Spread mayonnaise over the inside faces, including both sides of the middle slice.",
      "Layer sliced chicken and lettuce below the middle slice, then add tomato and bacon. Cap, pin and quarter."
    ],
    "technique": "Blot the tomato so the centre slice keeps its crunch.",
    "expect": "Crisp bacon and cool lettuce around tender chicken.",
    "storage": "Serve in triangles with pickles. Keep the chicken separate until assembly. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "Four corners, four little clubs.",
    "source": null,
    "master": "images/classic-triple-decker-club.png"
  },
  {
    "id": "chicken-caesar-sandwich",
    "name": "Chicken Caesar Sandwich",
    "ball": 1,
    "region": "solid",
    "category": "Club",
    "serves": "Serves 1",
    "time": "12 min prep · 12 min cooking",
    "tags": [
      "Chicken",
      "Parmesan"
    ],
    "ingredients": [
      "1 ciabatta roll",
      "140 g chicken breast",
      "5 ml olive oil",
      "25 g mayonnaise",
      "1 anchovy fillet",
      "5 ml lemon juice",
      "10 g grated Parmesan",
      "2 romaine leaves"
    ],
    "ritual": "Grill chicken and tuck it into ciabatta with dressed romaine.",
    "steps": [
      "Flatten the chicken to an even thickness and rub with oil. Grill about 5 minutes per side to 74°C in the centre.",
      "Mash the anchovy with lemon, mayonnaise and Parmesan. Toss the torn romaine in half.",
      "Toast the cut roll. Slice the chicken across the grain and layer with the lettuce and remaining sauce."
    ],
    "technique": "Dress the leaves at the last minute to preserve the snap.",
    "expect": "Salty Parmesan and lemon cut through a creamy dressing.",
    "storage": "Serve warm with extra romaine. Store the dressing separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A salad you can hold in one hand.",
    "source": null,
    "master": "images/chicken-caesar-sandwich.png"
  },
  {
    "id": "classic-blt",
    "name": "Classic BLT",
    "ball": 2,
    "region": "solid",
    "category": "Club",
    "serves": "Serves 1",
    "time": "5 min prep · 8 min cooking",
    "tags": [
      "Bacon",
      "Tomato"
    ],
    "ingredients": [
      "2 slices white bread",
      "3 bacon rashers",
      "100 g ripe tomato",
      "2 lettuce leaves",
      "18 g mayonnaise",
      "1 pinch black pepper"
    ],
    "ritual": "Toast the bread and stack crisp bacon, lettuce and peppered tomato.",
    "steps": [
      "Fry bacon over medium heat until cooked and crisp, then drain.",
      "Slice the tomato thickly and season with pepper. Wash and dry the lettuce.",
      "Toast the bread, spread with mayonnaise and sandwich the tomato between lettuce and bacon."
    ],
    "technique": "Let the toast steam off on a rack before spreading.",
    "expect": "Juicy tomato and salty bacon with a clean crunch.",
    "storage": "Cut across the middle and eat straight away. Store any extra bacon chilled. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "Best when tomatoes smell like summer.",
    "source": null,
    "master": "images/classic-blt.png"
  },
  {
    "id": "turkey-bacon-avocado",
    "name": "Turkey, Bacon & Avocado",
    "ball": 2,
    "region": "solid",
    "category": "Club",
    "serves": "Serves 1",
    "time": "8 min prep · 8 min cooking",
    "tags": [
      "Turkey",
      "Bacon",
      "Avocado"
    ],
    "ingredients": [
      "1 seeded roll",
      "90 g roast turkey",
      "2 bacon rashers",
      "70 g avocado flesh",
      "5 ml lemon juice",
      "15 g mayonnaise",
      "15 g rocket"
    ],
    "ritual": "Pair roast turkey with lemony avocado and crisp bacon.",
    "steps": [
      "Fry bacon until cooked and crisp. Drain, then toast the split roll.",
      "Crush avocado loosely with lemon. Spread mayonnaise on one side of the roll and avocado on the other.",
      "Fold turkey loosely onto the base. Add bacon and rocket and close gently."
    ],
    "technique": "Leave a few big pieces of avocado for texture.",
    "expect": "Buttery avocado with peppery leaves and smoke.",
    "storage": "Serve with lemon wedges. Mash avocado only when ready to eat. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The green is as important as the baize.",
    "source": null,
    "master": "images/turkey-bacon-avocado.png"
  },
  {
    "id": "italian-mortadella-pistachio",
    "name": "Italian Mortadella & Pistachio",
    "ball": 3,
    "region": "solid",
    "category": "Deli",
    "serves": "Serves 1",
    "time": "8 min prep · 3 min cooking",
    "tags": [
      "Pork",
      "Nuts",
      "Ricotta"
    ],
    "ingredients": [
      "1 focaccia square",
      "80 g sliced mortadella",
      "50 g ricotta",
      "15 g shelled pistachios",
      "5 ml olive oil",
      "1 pinch lemon zest"
    ],
    "ritual": "Fold mortadella over pistachio ricotta in warm focaccia.",
    "steps": [
      "Lightly toast the nuts in a dry pan for 2 minutes and chop.",
      "Beat ricotta with oil, zest and half the pistachios.",
      "Warm and split the focaccia. Spread with ricotta and add loose folds of mortadella and the remaining nuts."
    ],
    "technique": "Fold each thin slice separately to trap air.",
    "expect": "Sweet pork, milky ricotta and toasted pistachio.",
    "storage": "Serve at once. Refrigerate the ricotta mixture separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A little Bologna between games.",
    "source": null,
    "master": "images/italian-mortadella-pistachio.png"
  },
  {
    "id": "prosciutto-mozzarella-focaccia",
    "name": "Prosciutto & Mozzarella Focaccia",
    "ball": 3,
    "region": "solid",
    "category": "Deli",
    "serves": "Serves 1",
    "time": "8 min prep · 3 min cooking",
    "tags": [
      "Pork",
      "Mozzarella"
    ],
    "ingredients": [
      "1 focaccia square",
      "55 g prosciutto",
      "80 g fresh mozzarella",
      "20 g rocket",
      "5 ml olive oil",
      "5 ml balsamic vinegar"
    ],
    "ritual": "Warm the bread and fill with prosciutto, mozzarella and dressed rocket.",
    "steps": [
      "Slice the mozzarella and pat dry. Split focaccia and warm the cut sides in a pan.",
      "Toss rocket in the vinegar and oil.",
      "Layer mozzarella and prosciutto, add the leaves and close without pressing."
    ],
    "technique": "Warm only the bread to keep cured ham supple.",
    "expect": "Salty ham softened by fresh cheese and sweet vinegar.",
    "storage": "Serve with olives. Keep the cheese chilled until needed. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The bread does the warming.",
    "source": null,
    "master": "images/prosciutto-mozzarella-focaccia.png"
  },
  {
    "id": "roast-beef-horseradish",
    "name": "Roast Beef & Horseradish",
    "ball": 4,
    "region": "solid",
    "category": "Deli",
    "serves": "Serves 1",
    "time": "7 min prep · 3 min cooking",
    "tags": [
      "Beef",
      "Horseradish"
    ],
    "ingredients": [
      "2 slices rye bread",
      "100 g cold roast beef",
      "25 g sour cream",
      "8 g prepared horseradish",
      "20 g pickled cucumber",
      "10 g rocket"
    ],
    "ritual": "Spread sharp horseradish cream on rye and pile on thin beef.",
    "steps": [
      "Toast rye lightly and allow it to cool.",
      "Stir horseradish into sour cream. Slice and drain the cucumber.",
      "Spread both slices and layer folded beef, cucumber and rocket inside."
    ],
    "technique": "Cut beef across its grain as thinly as possible.",
    "expect": "Cool beef with a sharp, clean nose of horseradish.",
    "storage": "Serve with gherkins. Refrigerate sliced beef until assembly. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A quiet opening with a sharp finish.",
    "source": null,
    "master": "images/roast-beef-horseradish.png"
  },
  {
    "id": "french-dip-sandwich",
    "name": "French Dip Sandwich",
    "ball": 4,
    "region": "solid",
    "category": "Deli",
    "serves": "Serves 1",
    "time": "8 min prep · 12 min cooking",
    "tags": [
      "Beef",
      "Onion"
    ],
    "ingredients": [
      "1 crusty baguette roll",
      "120 g sliced roast beef",
      "180 ml beef stock",
      "40 g onion",
      "8 g butter",
      "5 ml Worcestershire sauce"
    ],
    "ritual": "Warm shaved beef in onion jus and serve the broth alongside.",
    "steps": [
      "Soften sliced onion in butter for 6 minutes. Add stock and Worcestershire and simmer for 4 minutes.",
      "Split and toast the roll. Heat the beef in the simmering jus to 74°C.",
      "Lift beef and onions into the roll. Bring the jus back to a boil and pour into a small cup."
    ],
    "technique": "Keep the crust intact on one long edge to hold the juices.",
    "expect": "Deep beef flavour with a broth-soaked edge and crisp crust.",
    "storage": "Dip each bite as you go. Cool and chill leftover jus separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The little cup is part of the sandwich.",
    "source": null,
    "master": "images/french-dip-sandwich.png"
  },
  {
    "id": "smoked-salmon-cream-cheese-bagel",
    "name": "Smoked Salmon & Cream Cheese Bagel",
    "ball": 5,
    "region": "solid",
    "category": "Deli",
    "serves": "Serves 1",
    "time": "7 min prep · 3 min cooking",
    "tags": [
      "Fish",
      "Cream cheese"
    ],
    "ingredients": [
      "1 bagel",
      "65 g smoked salmon",
      "40 g cream cheese",
      "10 g red onion",
      "5 g capers",
      "2 g dill",
      "5 ml lemon juice"
    ],
    "ritual": "Toast a bagel and finish the salmon with capers and dill.",
    "steps": [
      "Split and toast the bagel. Let it cool slightly.",
      "Chop half the dill into the cheese and spread over both halves.",
      "Add salmon folds, paper-thin onion, drained capers, lemon and the remaining dill."
    ],
    "technique": "Dry the capers so the cream cheese holds them.",
    "expect": "Briny salmon and lemon against a chewy toasted crumb.",
    "storage": "Serve straight away. Keep salmon refrigerated until serving. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A late breakfast counts as supper.",
    "source": null,
    "master": "images/smoked-salmon-cream-cheese-bagel.png"
  },
  {
    "id": "tuna-salad-sandwich",
    "name": "Tuna Salad Sandwich",
    "ball": 5,
    "region": "solid",
    "category": "Deli",
    "serves": "Serves 1",
    "time": "10 min prep · 0 min cooking",
    "tags": [
      "Fish",
      "Pickles"
    ],
    "ingredients": [
      "2 slices wholemeal bread",
      "100 g drained canned tuna",
      "20 g mayonnaise",
      "20 g celery",
      "15 g gherkin",
      "5 ml lemon juice",
      "2 lettuce leaves"
    ],
    "ritual": "Fold tuna with chopped pickles and celery and spoon onto lettuce.",
    "steps": [
      "Drain the tuna well and separate into flakes.",
      "Dice celery and gherkin finely. Stir them into mayonnaise and lemon, then fold through the fish.",
      "Line bread with dried lettuce, spoon on the filling and close."
    ],
    "technique": "Mix the dressing first to avoid crushing the flakes.",
    "expect": "Creamy tuna with a bright pickle crunch.",
    "storage": "Serve cool. Store extra salad chilled in a covered tub. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A small crunch goes a long way.",
    "source": null,
    "master": "images/tuna-salad-sandwich.png"
  },
  {
    "id": "caprese-panini",
    "name": "Caprese Panini",
    "ball": 6,
    "region": "solid",
    "category": "Pressed",
    "serves": "Serves 1",
    "time": "8 min prep · 6 min cooking",
    "tags": [
      "Vegetarian",
      "Mozzarella",
      "Tomato"
    ],
    "ingredients": [
      "1 ciabatta roll",
      "90 g mozzarella",
      "80 g tomato",
      "6 basil leaves",
      "10 ml olive oil",
      "1 pinch salt"
    ],
    "ritual": "Press tomato, basil and mozzarella in olive-oiled ciabatta.",
    "steps": [
      "Slice and dry the cheese. Salt sliced tomatoes and blot off the juice.",
      "Split the roll and layer cheese, basil and tomato. Brush the outside with oil.",
      "Press over medium heat for 3 minutes each side until crisp and melting."
    ],
    "technique": "A weighted frying pan makes a good sandwich press.",
    "expect": "Sweet tomato and fragrant basil under a crackling crust.",
    "storage": "Rest one minute before cutting. Chill unused mozzarella in its liquid. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "Three colours under a golden lid.",
    "source": null,
    "master": "images/caprese-panini.png"
  },
  {
    "id": "grilled-mediterranean-vegetable-sandwich",
    "name": "Grilled Mediterranean Vegetable Sandwich",
    "ball": 6,
    "region": "solid",
    "category": "Pressed",
    "serves": "Serves 1",
    "time": "12 min prep · 16 min cooking",
    "tags": [
      "Vegetarian",
      "Aubergine",
      "Pepper"
    ],
    "ingredients": [
      "1 ciabatta roll",
      "70 g aubergine",
      "60 g courgette",
      "60 g red pepper",
      "15 ml olive oil",
      "35 g hummus",
      "5 ml lemon juice"
    ],
    "ritual": "Char thin vegetables and layer over hummus with lemon.",
    "steps": [
      "Slice vegetables lengthwise and brush with oil.",
      "Grill in batches for 3–4 minutes per side until tender. Dress with lemon.",
      "Toast split ciabatta and spread with hummus. Fold in the vegetables and press briefly in the hot pan."
    ],
    "technique": "Cook in a single layer for dark marks and a tender middle.",
    "expect": "Sweet charred pepper and silky aubergine with tangy chickpea cream.",
    "storage": "Serve warm. Refrigerate extra vegetables separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The garden takes the evening shift.",
    "source": null,
    "master": "images/grilled-mediterranean-vegetable-sandwich.png"
  },
  {
    "id": "serbian-komplet-lepinja",
    "name": "Serbian Komplet Lepinja",
    "ball": 7,
    "region": "solid",
    "category": "Flatbread",
    "serves": "Serves 1",
    "time": "5 min prep · 15 min cooking",
    "tags": [
      "Kajmak",
      "Egg",
      "Serbian"
    ],
    "ingredients": [
      "1 round lepinja",
      "1 egg",
      "40 g mature kajmak",
      "45 ml pretop (roast lamb or pork pan juices and fat)"
    ],
    "ritual": "Bake egg and kajmak inside lepinja, then soak with hot pretop.",
    "steps": [
      "Heat the oven to 200°C. Cut a shallow circular lid from the bread and press the soft crumb into a well.",
      "Beat the egg and kajmak together in the hollow without piercing the base. Replace the lid and bake 10–15 minutes until set to 72°C.",
      "Bring the pretop to a boil, stir together and spoon over the hot filling. Replace the lid loosely."
    ],
    "technique": "In this Užice-style preparation the roast juices season the crumb. Save both the fat and the dark juices.",
    "expect": "A crisp lid above a rich, savoury, custardy centre.",
    "storage": "Tear the lid into dipping pieces and serve with yoghurt. Chill saved roast juices promptly. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The lid is the first spoon.",
    "source": "https://recepti.zena.blic.rs/35098",
    "master": "images/serbian-komplet-lepinja.png"
  },
  {
    "id": "grilled-chicken-kajmak-sandwich",
    "name": "Grilled Chicken & Kajmak Sandwich",
    "ball": 7,
    "region": "solid",
    "category": "Flatbread",
    "serves": "Serves 1",
    "time": "10 min prep · 14 min cooking",
    "tags": [
      "Chicken",
      "Kajmak",
      "Serbian"
    ],
    "ingredients": [
      "1 lepinja",
      "150 g boneless chicken thigh",
      "5 ml sunflower oil",
      "½ tsp sweet paprika",
      "1 pinch salt",
      "35 g kajmak",
      "25 g ajvar",
      "15 g onion"
    ],
    "ritual": "Grill paprika chicken and tuck into lepinja with kajmak and ajvar.",
    "steps": [
      "Flatten the thigh, coat with oil, paprika and salt and grill 6–7 minutes per side to 74°C.",
      "Warm split lepinja on the grill and slice the rested chicken.",
      "Spread ajvar on the base, add chicken and sliced onion and spoon kajmak over the meat."
    ],
    "technique": "Let the heat of the chicken soften the kajmak gradually.",
    "expect": "Smoky pepper, juicy grilled chicken and rich dairy.",
    "storage": "Serve with cabbage salad. Chill extra chicken separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "Our grill-room take on a Serbian favourite.",
    "source": null,
    "master": "images/grilled-chicken-kajmak-sandwich.png"
  },
  {
    "id": "classic-cheeseburger-sliders",
    "name": "Classic Cheeseburger Sliders",
    "ball": 9,
    "region": "stripe",
    "category": "Sliders",
    "serves": "2 sliders",
    "time": "10 min prep · 8 min cooking",
    "tags": [
      "Beef",
      "Cheddar",
      "Pickles"
    ],
    "ingredients": [
      "2 mini buns",
      "140 g minced beef",
      "30 g cheddar",
      "20 g gherkins",
      "10 g mustard",
      "1 pinch salt"
    ],
    "ritual": "Sear two little beef patties and melt cheddar over them.",
    "steps": [
      "Form two loose discs slightly wider than the buns and salt just before frying.",
      "Sear in a hot pan for 3–4 minutes each side to 72°C. Add cheddar and cover until softened.",
      "Toast buns and fill with mustard, patties and sliced gherkins."
    ],
    "technique": "Press a shallow dimple in the centres so the patties cook flat.",
    "expect": "Juicy beef with sharp mustard and a salty crunch.",
    "storage": "Serve the pair hot. Refrigerate spare cooked patties separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "Two small victories.",
    "source": null,
    "master": "images/classic-cheeseburger-sliders.png"
  },
  {
    "id": "bacon-cheddar-sliders",
    "name": "Bacon & Cheddar Sliders",
    "ball": 9,
    "region": "stripe",
    "category": "Sliders",
    "serves": "2 sliders",
    "time": "10 min prep · 14 min cooking",
    "tags": [
      "Beef",
      "Bacon",
      "Cheddar"
    ],
    "ingredients": [
      "2 mini buns",
      "140 g minced beef",
      "2 bacon rashers",
      "35 g mature cheddar",
      "15 g mayonnaise",
      "10 g onion relish"
    ],
    "ritual": "Top seared patties with cheddar, bacon and onion relish.",
    "steps": [
      "Fry the bacon until cooked and crisp. Drain off excess fat.",
      "Divide the beef into two thin patties. Sear about 3 minutes a side to 72°C, adding cheese for the final minute.",
      "Warm the buns, spread with mayo and relish and stack with beef and folded bacon."
    ],
    "technique": "Break the rashers to the width of each bun.",
    "expect": "Smoky bacon with sharp cheddar and sweet onion.",
    "storage": "Serve hot with pickles. Chill leftover patties within two hours. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A double act in miniature.",
    "source": null,
    "master": "images/bacon-cheddar-sliders.png"
  },
  {
    "id": "pulled-pork-sliders",
    "name": "Pulled Pork Sliders",
    "ball": 10,
    "region": "stripe",
    "category": "Sliders",
    "serves": "2 sliders",
    "time": "10 min prep · 10 min cooking",
    "tags": [
      "Pork",
      "BBQ",
      "Cabbage"
    ],
    "ingredients": [
      "2 mini buns",
      "140 g cooked pulled pork",
      "30 g barbecue sauce",
      "20 ml water",
      "45 g shredded cabbage",
      "12 g mayonnaise",
      "5 ml cider vinegar"
    ],
    "ritual": "Glaze shredded roast pork and top with a sharp slaw.",
    "steps": [
      "Stir cabbage with mayonnaise and cider vinegar and set aside.",
      "Warm pork in a covered pan with sauce and water until 74°C, about 7 minutes. Uncover to thicken.",
      "Toast the buns and divide the pork between them. Finish with drained slaw."
    ],
    "technique": "Use fork-tender slow-roasted shoulder and pull it along the grain.",
    "expect": "Soft saucy pork and cool, crisp cabbage.",
    "storage": "Serve immediately. Refrigerate slaw and pork separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A long roast makes a quick supper.",
    "source": null,
    "master": "images/pulled-pork-sliders.png"
  },
  {
    "id": "bbq-chicken-sliders",
    "name": "BBQ Chicken Sliders",
    "ball": 10,
    "region": "stripe",
    "category": "Sliders",
    "serves": "2 sliders",
    "time": "8 min prep · 10 min cooking",
    "tags": [
      "Chicken",
      "BBQ",
      "Pickles"
    ],
    "ingredients": [
      "2 mini buns",
      "130 g cooked chicken thigh",
      "30 g barbecue sauce",
      "15 ml water",
      "20 g pickled onion",
      "25 g cabbage",
      "10 g mayonnaise"
    ],
    "ritual": "Warm chicken in barbecue glaze and finish with pickled onion.",
    "steps": [
      "Shred the chicken and mix with the sauce and water.",
      "Heat covered over medium heat to 74°C. Uncover and reduce until the glaze clings.",
      "Toast buns. Spread with mayo and fill with cabbage, chicken and drained onion."
    ],
    "technique": "A spoonful of water keeps the glaze from catching while the chicken heats.",
    "expect": "Sticky smoky chicken balanced by tart onion.",
    "storage": "Eat while hot. Keep unused chicken covered and chilled. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A little smoke for the last frame.",
    "source": null,
    "master": "images/bbq-chicken-sliders.png"
  },
  {
    "id": "philly-cheesesteak",
    "name": "Philly Cheesesteak",
    "ball": 11,
    "region": "stripe",
    "category": "Grill",
    "serves": "Serves 1",
    "time": "12 min prep · 12 min cooking",
    "tags": [
      "Beef",
      "Onion",
      "Provolone"
    ],
    "ingredients": [
      "1 soft long roll",
      "150 g very thin rib-eye slices",
      "55 g onion",
      "40 g provolone",
      "10 ml oil",
      "1 pinch salt"
    ],
    "ritual": "Sear shaved rib-eye with onions and scoop under melted provolone.",
    "steps": [
      "Soften diced onion in half the oil for 6 minutes. Push to one side.",
      "Spread the beef in the remaining hot oil. Salt, turn and chop with a spatula until browned and cooked through.",
      "Mix with onions, shape into a line and melt provolone on top. Lay the split roll over it and lift everything together."
    ],
    "technique": "Chill the steak until firm to cut fine slices across the grain.",
    "expect": "Beef juices and melted provolone soak the inside of a soft roll.",
    "storage": "Serve in paper. Chill leftover beef separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "No fork required, though a napkin helps.",
    "source": null,
    "master": "images/philly-cheesesteak.png"
  },
  {
    "id": "patty-melt",
    "name": "Patty Melt",
    "ball": 11,
    "region": "stripe",
    "category": "Grill",
    "serves": "Serves 1",
    "time": "10 min prep · 28 min cooking",
    "tags": [
      "Beef",
      "Onion",
      "Cheese"
    ],
    "ingredients": [
      "2 rye slices",
      "140 g minced beef",
      "100 g onion",
      "40 g Emmental",
      "15 g butter",
      "1 pinch salt"
    ],
    "ritual": "Griddle a thin beef patty with sweet onions and Swiss cheese on rye.",
    "steps": [
      "Soften thin onion slices in half the butter over medium-low heat for 16 minutes.",
      "Shape beef to fit the bread, salt and fry for 3–4 minutes a side to 72°C.",
      "Sandwich the patty and onions between layers of Emmental. Butter the outside and grill 2 minutes per side."
    ],
    "technique": "Shape the patty a little wider than the rye to allow for shrinkage.",
    "expect": "A crisp rye shell around buttery onions and beef.",
    "storage": "Rest one minute and slice. Refrigerate any spare filling. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A burger in evening dress.",
    "source": null,
    "master": "images/patty-melt.png"
  },
  {
    "id": "croque-monsieur",
    "name": "Croque Monsieur",
    "ball": 12,
    "region": "stripe",
    "category": "Pressed",
    "serves": "Serves 1",
    "time": "10 min prep · 15 min cooking",
    "tags": [
      "Ham",
      "Gruyère",
      "Milk"
    ],
    "ingredients": [
      "2 slices white bread",
      "60 g cooked ham",
      "50 g Gruyère",
      "10 g butter",
      "10 g flour",
      "100 ml milk",
      "5 g Dijon mustard",
      "1 pinch nutmeg"
    ],
    "ritual": "Blanket a ham and cheese toastie in nutmeg béchamel and brown the top.",
    "steps": [
      "Melt butter, stir in flour and cook 1 minute. Whisk in milk gradually and simmer until thick. Add nutmeg.",
      "Toast bread lightly. Spread mustard inside and layer ham with half the grated cheese.",
      "Cover the closed sandwich with béchamel and remaining cheese. Bake at 220°C for 8–10 minutes until bubbling."
    ],
    "technique": "Whisk the first splash of milk to a smooth paste before adding more.",
    "expect": "A crisp edge and a silky savoury sauce.",
    "storage": "Serve with bitter leaves. Refrigerate spare sauce promptly. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A Parisian invitation to stay awhile.",
    "source": null,
    "master": "images/croque-monsieur.png"
  },
  {
    "id": "croque-madame",
    "name": "Croque Madame",
    "ball": 12,
    "region": "stripe",
    "category": "Pressed",
    "serves": "Serves 1",
    "time": "10 min prep · 17 min cooking",
    "tags": [
      "Ham",
      "Gruyère",
      "Egg"
    ],
    "ingredients": [
      "2 slices white bread",
      "60 g cooked ham",
      "45 g Gruyère",
      "15 g butter",
      "8 g flour",
      "90 ml milk",
      "1 egg",
      "5 g Dijon mustard"
    ],
    "ritual": "Bake a sauced ham toastie and crown with a fried egg.",
    "steps": [
      "Cook flour in 10 g butter for 1 minute. Whisk in milk and simmer until thick.",
      "Toast bread and sandwich mustard, ham and half the cheese. Cover with sauce and remaining cheese. Bake at 220°C for 8–10 minutes.",
      "Fry the egg in remaining butter over medium-low heat, covered until white and yolk are firm. Slide onto the bubbling toast."
    ],
    "technique": "Start the egg when the edges of the sauce begin to brown.",
    "expect": "Rich egg and nutty cheese with a mustard tang.",
    "storage": "Serve at once. Keep leftover sauce covered and chilled. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The house hat is a fried egg.",
    "source": null,
    "master": "images/croque-madame.png"
  },
  {
    "id": "cuban-sandwich",
    "name": "Cuban Sandwich",
    "ball": 13,
    "region": "stripe",
    "category": "Pressed",
    "serves": "Serves 1",
    "time": "10 min prep · 12 min cooking",
    "tags": [
      "Pork",
      "Ham",
      "Pickles"
    ],
    "ingredients": [
      "1 long white roll",
      "80 g sliced roast pork",
      "50 g cooked ham",
      "35 g Emmental",
      "30 g dill pickles",
      "10 g yellow mustard",
      "10 g butter"
    ],
    "ritual": "Press pork, ham, cheese and pickles into a crisp golden roll.",
    "steps": [
      "Warm roast pork with a splash of water in a covered pan to 74°C.",
      "Split the roll and spread mustard. Layer ham, pork, pickles and cheese.",
      "Butter the outside. Press in a medium skillet beneath another pan for 3–4 minutes per side."
    ],
    "technique": "A soft white roll stands in for Cuban bread in this house version.",
    "expect": "Tangy pickles and mustard lift two layers of pork.",
    "storage": "Slice diagonally and serve hot. Chill any leftover meats separately. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A little pressure brings it together.",
    "source": null,
    "master": "images/cuban-sandwich.png"
  },
  {
    "id": "reuben-sandwich",
    "name": "Reuben Sandwich",
    "ball": 13,
    "region": "stripe",
    "category": "Pressed",
    "serves": "Serves 1",
    "time": "10 min prep · 10 min cooking",
    "tags": [
      "Beef",
      "Sauerkraut",
      "Cheese"
    ],
    "ingredients": [
      "2 rye slices",
      "110 g sliced corned beef",
      "45 g Emmental",
      "55 g sauerkraut",
      "18 g mayonnaise",
      "8 g ketchup",
      "4 g horseradish",
      "10 g butter"
    ],
    "ritual": "Griddle rye around hot corned beef, sauerkraut and Swiss cheese.",
    "steps": [
      "Combine mayonnaise, ketchup and horseradish. Squeeze sauerkraut dry.",
      "Warm the beef and kraut separately until steaming. Spread dressing on the bread and layer cheese on both sides of the filling.",
      "Butter the outer faces and cook over medium-low heat about 4 minutes a side until melted and hot."
    ],
    "technique": "Keep the cheese against the rye to protect it from the kraut.",
    "expect": "Sour cabbage and peppery dressing balance the cured beef.",
    "storage": "Serve with a dill pickle. Refrigerate spare dressing in a closed jar. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The sharpest corner of the deli counter.",
    "source": null,
    "master": "images/reuben-sandwich.png"
  },
  {
    "id": "brie-cranberry-grilled-cheese",
    "name": "Brie & Cranberry Grilled Cheese",
    "ball": 14,
    "region": "stripe",
    "category": "Pressed",
    "serves": "Serves 1",
    "time": "5 min prep · 8 min cooking",
    "tags": [
      "Brie",
      "Fruit"
    ],
    "ingredients": [
      "2 sourdough slices",
      "80 g Brie",
      "25 g cranberry sauce",
      "10 g butter",
      "½ tsp thyme leaves"
    ],
    "ritual": "Melt Brie and cranberry between buttered sourdough slices.",
    "steps": [
      "Slice the cold Brie with its rind. Butter one face of each bread slice.",
      "On the plain sides layer Brie, cranberry and thyme. Close with butter outside.",
      "Cook gently for 3–4 minutes each side until the middle softens."
    ],
    "technique": "Leave a narrow rim around the cranberry so it stays inside.",
    "expect": "Creamy Brie and a bright tart berry finish.",
    "storage": "Rest briefly and slice. Keep remaining Brie refrigerated. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "A winter evening between two slices.",
    "source": null,
    "master": "images/brie-cranberry-grilled-cheese.png"
  },
  {
    "id": "mushroom-gruyere-melt",
    "name": "Mushroom & Gruyère Melt",
    "ball": 14,
    "region": "stripe",
    "category": "Pressed",
    "serves": "Serves 1",
    "time": "8 min prep · 16 min cooking",
    "tags": [
      "Mushrooms",
      "Gruyère",
      "Thyme"
    ],
    "ingredients": [
      "2 country bread slices",
      "150 g mushrooms",
      "55 g Gruyère",
      "15 g butter",
      "1 garlic clove",
      "½ tsp thyme leaves"
    ],
    "ritual": "Brown mushrooms with garlic and press under melting Gruyère.",
    "steps": [
      "Slice mushrooms and brown in half the butter for 8 minutes until the pan is dry.",
      "Cook the minced garlic and thyme with them for 30 seconds.",
      "Enclose the mushrooms between layers of grated Gruyère and bread. Butter the outside and grill for 3 minutes per side."
    ],
    "technique": "Give the mushrooms space so their edges caramelise.",
    "expect": "Earthy mushrooms, toasted butter and nutty cheese.",
    "storage": "Serve hot with salad. Chill extra mushrooms in a shallow container. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The woodland table is ready.",
    "source": null,
    "master": "images/mushroom-gruyere-melt.png"
  },
  {
    "id": "mini-pljeskavica-burgers",
    "name": "Mini Pljeskavica Burgers",
    "ball": 15,
    "region": "stripe",
    "category": "Sliders",
    "serves": "2 sliders",
    "time": "15 min prep · 10 min cooking · 1 h chill",
    "tags": [
      "Beef",
      "Pork",
      "Serbian"
    ],
    "ingredients": [
      "2 small lepinje",
      "100 g minced beef",
      "60 g minced pork",
      "25 g finely chopped onion",
      "2 g salt",
      "½ tsp sweet paprika",
      "30 g ajvar",
      "20 g kajmak"
    ],
    "ritual": "Grill broad, thin onion-seasoned patties and serve in miniature lepinje.",
    "steps": [
      "Knead beef, pork, half the onion, salt and paprika until tacky. Chill covered for 1 hour.",
      "With damp hands flatten into two wide, thin discs. Grill over high heat for about 4 minutes a side to 72°C.",
      "Warm split lepinje and tuck in the meat with remaining onion, ajvar and kajmak."
    ],
    "technique": "The wide, hand-flattened patty keeps the character of pljeskavica in this small house version.",
    "expect": "Charred edges, sweet paprika and cool onion.",
    "storage": "Serve from the grill. Refrigerate the raw mixture during its rest. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "Small enough for a rematch.",
    "source": "https://www.196flavors.com/pljeskavica/",
    "master": "images/mini-pljeskavica-burgers.png"
  },
  {
    "id": "cevapi-flatbread",
    "name": "Ćevapi Flatbread",
    "ball": 15,
    "region": "stripe",
    "category": "Flatbread",
    "serves": "Serves 1",
    "time": "15 min prep · 12 min cooking · 2 h chill",
    "tags": [
      "Beef",
      "Serbian",
      "Kajmak"
    ],
    "ingredients": [
      "1 lepinja",
      "130 g minced beef",
      "50 g minced pork",
      "2 g salt",
      "1 small garlic clove",
      "15 ml sparkling water",
      "35 g onion",
      "35 g kajmak"
    ],
    "ritual": "Grill hand-shaped ćevapi and fold into warm lepinja with onion and kajmak.",
    "steps": [
      "Knead the meats, salt, crushed garlic and water until sticky. Cover and refrigerate for 2 hours.",
      "Roll into six short finger-thick cylinders. Grill 8–10 minutes, turning for an even char, to 72°C.",
      "Warm the split bread briefly on the grill. Add the ćevapi, finely chopped raw onion and kajmak."
    ],
    "technique": "Work the meat until it binds without breadcrumbs. This mixed-meat version follows Serbian grill practice.",
    "expect": "Juicy grilled meat, raw onion bite and the richness of kajmak.",
    "storage": "Serve straight off the grill. Keep the meat cold until cooking. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "Let the bread catch every drop.",
    "source": "https://www.serbiancookbook.com/food-recipes/main-dishes/meat-meals/skinless-sausages-in-flat-bread-with-kaymak-cevapi-u-lepinji-sa-kajmakom-recipe/",
    "master": "images/cevapi-flatbread.png"
  },
  {
    "id": "the-eight-ball-steak-sandwich",
    "name": "The Eight-Ball Steak Sandwich",
    "ball": 8,
    "region": "black",
    "category": "House special",
    "serves": "Serves 1",
    "time": "15 min prep · 38 min cooking",
    "tags": [
      "Beef",
      "Gruyère",
      "Horseradish"
    ],
    "ingredients": [
      "2 thick sourdough slices",
      "170 g sirloin steak",
      "120 g onion",
      "15 g butter",
      "5 ml olive oil",
      "5 ml balsamic vinegar",
      "40 g Gruyère",
      "15 g rocket",
      "25 g sour cream",
      "10 g prepared horseradish",
      "2 g salt",
      "1 pinch black pepper"
    ],
    "ritual": "Set rosy sirloin on Gruyère toast with slow onions, peppery rocket and cold horseradish cream.",
    "steps": [
      "Slice onion into fine half-moons. Cook in butter with a pinch of the salt over low heat for 25–30 minutes, stirring often. Glaze with balsamic and let the pan dry.",
      "Fold horseradish and pepper into the sour cream. Refrigerate while the steak cooks.",
      "Dry the steak, season with remaining salt and rub with oil. Sear in a very hot pan about 3–4 minutes per side to at least 63°C. Rest 5 minutes on a board.",
      "Toast both slices. Melt grated Gruyère over one under the grill, then spread onions over the cheese. Slice steak thinly across the grain and spoon its resting juices over the onions.",
      "Shingle the slices loosely over the onions, add dry rocket and spread the cool cream on the lid. Close and cut once on the diagonal."
    ],
    "technique": "Allow a dry crust to form before turning the sirloin. Resting gives the juices time to redistribute, and the cheese seals the lower toast.",
    "expect": "Sweet dark onions meet sharp horseradish and peppery leaves. The thin slices give way cleanly with each bite.",
    "storage": "Serve on a warm board with a little extra rocket. Chill leftover beef and cream separately and slice the beef cold the next day. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "The black goes down. The best knife comes out.",
    "source": null,
    "master": "images/the-eight-ball-steak-sandwich.png"
  },
  {
    "id": "the-midnight-grand-club",
    "name": "The Midnight Grand Club",
    "ball": 8,
    "region": "black",
    "category": "House special",
    "serves": "Serves 2",
    "time": "15 min prep · 20 min cooking",
    "tags": [
      "Chicken",
      "Bacon",
      "Egg"
    ],
    "ingredients": [
      "3 thick white toast slices",
      "140 g chicken breast",
      "2 smoked bacon rashers",
      "1 egg",
      "30 g cheddar",
      "2 crisp lettuce leaves",
      "60 g tomato",
      "25 g cucumber",
      "25 g mayonnaise",
      "6 g Dijon mustard",
      "5 ml lemon juice",
      "¼ tsp smoked paprika",
      "5 ml oil"
    ],
    "ritual": "Stack grilled chicken and melted cheddar below a second tier of smoked bacon, fried egg and crisp salad.",
    "steps": [
      "Stir mayonnaise, mustard, lemon and smoked paprika into a copper-coloured house dressing. Slice and blot tomato and cucumber.",
      "Cook the bacon until crisp and cooked through. Drain on paper. In a separate hot grill pan cook the evenly flattened, oiled chicken about 5–6 minutes a side to 74°C.",
      "Lay cheddar over the chicken, cover briefly and rest off the heat. Fry the egg in the bacon pan until both yolk and white are firm.",
      "Toast all three slices and cool upright for a minute. Dress the inside faces and both sides of the middle toast. Layer lettuce, sliced chicken and cheese under the middle slice.",
      "Stack cucumber, bacon, tomato and egg above it. Cap gently, pin the four quarters and cut diagonally twice with a serrated knife."
    ],
    "technique": "Cut the chicken on a bias and stagger the slices. Keep slippery tomato between textured layers so the upper deck stays put.",
    "expect": "A smoky lemon dressing ties the cool salad to warm chicken, crisp bacon and a rich egg.",
    "storage": "Serve immediately and remove picks before eating. Refrigerate extra chicken and dressing separately and fry the egg fresh. Refrigerate perishables within 2 hours at 4°C or colder.",
    "note": "For the last two players at the table.",
    "source": null,
    "master": "images/the-midnight-grand-club.png"
  }
];
for (const recipe of sandwiches) {
  const registered = ArtworkImage.sources.has('lounge/' + recipe.master);
  recipe.image = registered ? recipe.master : 'images/' + recipe.region + '.svg#ball-' + recipe.ball;
}
for (const category of new Set(sandwiches.map(recipe=>recipe.category))) {
  document.querySelector('#category').add(new Option(category, category));
}
function sketch(recipe) {
  return counter(recipe.ball);
}
function loungeCredit(recipe,source) {
  const credit = recipe.ball === 8 ? 'Midnight Lounge original.' : 'Midnight Lounge house adaptation.';
  const link = source ? ` Base method · <a href="${source[1]}" target="_blank" rel="noopener noreferrer">${escapeText(source[0])} ↗</a>.` : '';
  return credit + link + ' Check doneness with a thermometer. These recipes have not been kitchen-tested.';
}
