// One object per dish.
// difficulty : "easy", "medium" or "hard"
// name    : shown at the reveal
// answers : accepted guesses (lowercase)
// image   : path relative to index.html (case-sensitive on most web servers)
// zoom    : close-up strength for the last hint (default 5)
// focus   : part of the photo to zoom into, "x% y%" (default "50% 50%")
// hints   : four text hints; the fifth has null text and shows the close-up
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
  name: "Vanilla Cupcake",
    difficulty: "easy",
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
  name: "Chocolate Cake",
    difficulty: "easy",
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
  name: "Brownie",
    difficulty: "easy",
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
 
//Medium DISHES

{
  name: "Red Velvet Cake",
    difficulty: "medium",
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
  name: "Lemon Meringue Pie",
    difficulty: "medium",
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
    difficulty: "medium",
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
  }

];
