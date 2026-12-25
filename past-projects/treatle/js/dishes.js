//One obj per dish
// name: dish name
//difficulty: correlates with the selected difficulty and randomizer
//answers: possible answers, algorithm adjusts and accepts minor spelling errors
//image: image link, stored in /images/
//zoom: adjusted zoom on image
//focus: x,y adjusted spot of zoom
//hints: 5 hints, with last being close up image, each has decrimental points
const DISHES = [

//Easy Dishes

  {
    name: "Croissant",
    difficulty: "easy",
    answers: ["croissant", "butter croissant", "plain croissant"],
    image: "images/croissant.jpg",
    zoom: 2.5,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Bread Flour, Sugar, Salt, Yeast, Water, Whole Milk, Butter, Egg Wash"],
      ["When You’d Have It", "Breakfast/Brunch; With a coffee or as a snack"],
      ["Flavor Profile", "Crispy, Buttery, Flakey, Rich"],
      ["Country of Origin", "France"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Chocolate Chip Cookie",
    difficulty: "easy",
    answers: ["chocolate chip cookie", "choc chip cookie", "chocolate chip"],
    image: "images/chocolate_chip_cookie.jpg",
    zoom: 2,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Flour, Sugar, Eggs, Chocolate Chips, Vanilla, Butter, Salt"],
      ["When You’d Have It", "Dessert; Often at parties, very common"],
      ["Flavor Profile", "Chocolatey, Crispy, Crumbly, Buttery"],
      ["Country of Origin", "Debated, but mainly United States of America"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Glazed Donut",
    difficulty: "easy",
    answers: ["donut", "doughnut", "glazed donut"],
    image: "images/donut.jpg",
    zoom: 4,
    focus: "50% 70%",
    hints: [
      ["Ingredients", "Milk, Yeast, Sugar, Eggs, Butter, Flour, Oil, Sugar Glaze"],
      ["When You’d Have It", "Breakfast; Often with coffee, quick snack for cops"],
      ["Flavor Profile", "Sugary, Flakey, Moist, Glazed"],
      ["Country of Origin", "Netherlands, but popularized in the United States of America"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Bagel",
    difficulty: "easy",
    answers: ["bagel", "plain bagel", "new york bagel"],
    image: "images/bagel.jpg",
    zoom: 2.5,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Bread Flour, Water, Yeast, Salt, Sometimes Sesame/Poppyseed"],
      ["When You’d Have It", "Breakfast; Often as a sandwich or with something savory"],
      ["Flavor Profile", "Yeasty, Bready, Malty, Slightly Sweet and Savory"],
      ["Country of Origin", "Poland, originated in the Jewish communities"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Lemon Meringue Pie",
    difficulty: "easy",
    answers: ["lemon meringue pie", "lemon meringue", "lemon meringue tart"],
    image: "images/lemonmeringue.jpg",
    zoom: 3,
    focus: "50% 70%",
    hints: [
      ["Ingredients", "Graham Crackers, Sugar, Lemons, Butter, Egg Whites, Salt, Sugar"],
      ["When You’d Have It", "Dessert; Popular in diners"],
      ["Flavor Profile", "Moist, Light, Tangy, Tart"],
      ["Country of Origin", "Debated, mainly Europe and popularized in the United States of America, Philly specifically"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Key Lime Pie",
    difficulty: "easy",
    answers: ["key lime pie", "key lime", "key lime tart"],
    image: "images/keylimepie.jpg",
    zoom: 3,
    focus: "80% 40%",
    hints: [
      ["Ingredients", "Graham Crackers, Sugar, Butter, Condensed Milk, Key Lime, Egg Yolks"],
      ["When You’d Have It", "Dessert; Shareable and tropical"],
      ["Flavor Profile", "Tart, Tangy, Sour, Sweet, Moist"],
      ["Country of Origin", "The United States of America, specifically Florida"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Red Velvet Cake",
    difficulty: "easy",
    answers: ["red velvet cake", "red velvet", "red velvet layer cake"],
    image: "images/red_velvet.jpg",
    zoom: 2,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Butter, Baking Soda, Flour, Salt, Sugar, Cocoa Powder, Red Food Coloring, Cream Cheese, Vinegar"],
      ["When You’d Have It", "Dessert; Visually appealing and fairly heavy"],
      ["Flavor Profile", "Sweet, Tangy, Moist, Cheesey"],
      ["Country of Origin", "United States of America/Canada"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Mochi",
    difficulty: "easy",
    answers: ["mochi", "mochi ice cream", "mocchi"],
    image: "images/mochi.jpg",
    zoom: 2.5,
    focus: "40% 70%",
    hints: [
      ["Ingredients", "Rice Flour, Water, Sugar"],
      ["When You’d Have It", "Dessert/Snack; Many different flavors are readily available"],
      ["Flavor Profile", "Sweet, Earthy, Textured, Flavored"],
      ["Country of Origin", "Japan"],
      ["Close-Up", null]
    ]
  },
 
//Medium DISHES

    {
  name: "Vanilla Cupcake",
    difficulty: "medium",
    answers: ["vanilla cupcake", "cupcake", "frosted cupcake"],
    image: "images/cupcake.jpg",
    zoom: 4,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Flour, Sugar, Baking Powder, Salt, Milk, Oil, Vanilla, Eggs, Water, Frosting"],
      ["When You’d Have It", "Dessert; Usually at a celebration like a party, great to share"],
      ["Flavor Profile", "Vanilla, Sweet, Cakey, Moist"],
      ["Country of Origin", "Debated, but mainly United States of America"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Brownie",
    difficulty: "medium",
    answers: ["brownie", "chocolate brownie", "fudge brownie"],
    image: "images/brownie.jpg",
    zoom: 2,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Flour, Sugar, Eggs, Chocolate Chips, Cocoa Powder, Vanilla, Butter, Salt"],
      ["When You’d Have It", "Dessert; Baked in sheets to be shared"],
      ["Flavor Profile", "Chocolatey, Crispy, Crumbly, Fudgey"],
      ["Country of Origin", "Debated, but mainly United States of America"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Chocolate Cake",
    difficulty: "medium",
    answers: ["chocolate cake", "chocolate layer cake", "chocolate fudge cake"],
    image: "images/chocolate_cake.jpg",
    zoom: 3,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Flour, Sugar, Cocoa Powder, Baking Powder, Baking Soda, Salt, Milk, Oil, Eggs, Vanilla"],
      ["When You’d Have It", "Dessert; Usually cut up for a party and to share"],
      ["Flavor Profile", "Sweet, Rich, Chocolatey"],
      ["Country of Origin", "Many Places, but the Americas and Europe mainly"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Gingerbread Cookie",
    difficulty: "medium",
    answers: ["gingerbread cookie", "gingerbread", "gingerbread man"],
    image: "images/gingerbread.jpg",
    zoom: 2.5,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Flour, Molasses, Ginger, Allspice, Cinnamon, Cloves, Butter, Eggs, Brown Sugar, Salt"],
      ["When You’d Have It", "Dessert; Shareable and festive"],
      ["Flavor Profile", "Sweet, Spicy, Gingery, Cinnamony"],
      ["Country of Origin", "All over, but stylized in their festive shapes in England and the United States of America"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Carrot Cake",
    difficulty: "medium",
    answers: ["carrot cake", "carrot layer cake", "carrot sheet cake"],
    image: "images/carrotcake.jpg",
    zoom: 3,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Flour, Baking Soda, Sugar, Cream Cheese, Oil, Cinnamon, Salt, Eggs, Carrots, Pecans"],
      ["When You’d Have It", "Dessert; Jokingly healthy alternative"],
      ["Flavor Profile", "Rich, Spiced, Nutty, Tangy"],
      ["Country of Origin", "Debated, mainly Europe and popularized in the United States of America"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Macaron",
    difficulty: "medium",
    answers: ["macaron", "macarons", "parisian macaron"],
    image: "images/macaron.jpg",
    zoom: 4,
    focus: "80% 50%",
    hints: [
      ["Ingredients", "Egg Whites, Vanilla, Sugar, Food Coloring, Filling, Almond Flour"],
      ["When You’d Have It", "Dessert/Snack; Colorful assortments usually as gifts"],
      ["Flavor Profile", "Sweet, Rich, Nutty, Delicate, Flavored"],
      ["Country of Origin", "Italy and France, but usually accredited to France"],
      ["Close-Up", null]
    ]
  },

//Hard Dishes

  {
  name: "Creme Brulee",
    difficulty: "hard",
    answers: ["creme brulee", "cream brulee", "creme brule"],
    image: "images/cremebrulee.jpg",
    zoom: 4,
    focus: "50% 50%",
    hints: [
      ["Ingredients", "Vanilla, Sugar, Egg Yolks, Salt, Cream"],
      ["When You’d Have It", "Dessert; Very simple and popular to crack into"],
      ["Flavor Profile", "Sweet, Rich, Vanilla, Sugary, Crunchy, Soft"],
      ["Country of Origin", "France, but argued to be from Spain or England originally"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Macaroon",
    difficulty: "hard",
    answers: ["macaroon", "coconut macaroon", "almond macaroon"],
    image: "images/macaroon.jpg",
    zoom: 2.5,
    focus: "50% 60%",
    hints: [
      ["Ingredients", "Coconut, Sweetened Condensed Milk, Vanilla, Egg Whites, Salt, Chocolate"],
      ["When You’d Have It", "Dessert/Snack; Not to be confused with their unrelated, similar-sounding cousin!"],
      ["Flavor Profile", "Coconutty, Chocolatey, Crispy, Crunchy, Flakey"],
      ["Country of Origin", "Italy, then coconut flavor popularized in the US"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Profiteroles",
    difficulty: "hard",
    answers: ["profiteroles", "profiterolle", "profitirole"],
    image: "images/profiteroles.jpg",
    zoom: 3,
    focus: "50% 40%",
    hints: [
      ["Ingredients", "Vanilla Custard, Cream, Chocolate Sauce, Choux Pastry"],
      ["When You’d Have It", "Dessert/Snack; Shareable and bite sized, messy and popular in bakeries"],
      ["Flavor Profile", "Light, Buttery, Vanilla, Chocolate, Rich"],
      ["Country of Origin", "France, but precursors from Italy. Related to eclairs"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Eclair",
    difficulty: "hard",
    answers: ["chocolate eclair", "eclair", "eclare"],
    image: "images/eclair.jpg",
    zoom: 4,
    focus: "50% 30%",
    hints: [
      ["Ingredients", "Vanilla Custard, Cream, Chocolate Sauce, Choux Pastry"],
      ["When You’d Have It", "Dessert/Snack; Individual serving and very popular in bakeries"],
      ["Flavor Profile", "Light, Buttery, Vanilla, Chocolate, Rich"],
      ["Country of Origin", "France. Related to profiteroles"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Napoleon Cake",
    difficulty: "hard",
    answers: ["napoleon", "napoleon cake", "napoleon pastry"],
    image: "images/napoleon.jpg",
    zoom: 3,
    focus: "50% 45%",
    hints: [
      ["Ingredients", "Flour, Butter, Eggs, Vinegar, Vanilla, Milk, Egg Yolks, Sugar, Cornstarch, Vodka"],
      ["When You’d Have It", "Dessert; An ironic and flakey twist on a cake"],
      ["Flavor Profile", "Light, Flakey, Buttery, Creamy, Sweet"],
      ["Country of Origin", "France and Russia, an ironic combination"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Tres Leches Cake",
    difficulty: "hard",
    answers: ["tres leches cake", "tres leches", "leches cake"],
    image: "images/tresleches.jpg",
    zoom: 2.5,
    focus: "50% 60%",
    hints: [
      ["Ingredients", "Flour, Baking Powder, Salt, Eggs, Sugar, Milk, Evaporated Milk, Sweetened Condensed Milk, Cream, Vanilla, Cinnamon"],
      ["When You’d Have It", "Dessert; A three way tie in popularity"],
      ["Flavor Profile", "Moist, Soaking, Sweet, Rich, Creamy"],
      ["Country of Origin", "Latin America, mainly Nicaragua and Mexico, sometimes Europe"],
      ["Close-Up", null]
    ]
  },
  {
  name: "Flan",
    difficulty: "hard",
    answers: ["flan", "spanish flan", "spanish pudding"],
    image: "images/flan.jpg",
    zoom: 4,
    focus: "70% 60%",
    hints: [
      ["Ingredients", "Flour, Baking Powder, Salt, Eggs, Sugar, Milk, Evaporated Milk, Sweetened Condensed Milk, Cream, Vanilla, Cinnamon"],
      ["When You’d Have It", "Dessert; Scoop into this creamy and uniquely textured dessert"],
      ["Flavor Profile", "Creamy, Sweet, Caramel. Gooey"],
      ["Country of Origin", "Ancient Rome oddly, but modern version from Spain and then Latin America"],
      ["Close-Up", null]
    ]
  }

];
