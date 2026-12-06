// ДАННЫЕ МЕНЮ: 30 БЛЮД
// dishes - наш массив, category - раздел, kind - тип для фильтра
const dishes = [
    // супы
    {
        keyword: "mushroom-soup",
        name: "Грибной суп-пюре",
        price: 190,
        category: "soup",
        kind: "veg",
        count: "330 г",
        image: "soups/mushroom-cream-soup.jpg"
    },
    {
        keyword: "tomato-soup",
        name: "Томатный суп",
        price: 180,
        category: "soup",
        kind: "veg",
        count: "300 г",
        image: "soups/tomato-soup.jpg"
    },
    {
        keyword: "chicken-noodle-soup",
        name: "Куриный суп с лапшой",
        price: 210,
        category: "soup",
        kind: "meat",
        count: "350 г",
        image: "soups/chicken-noodle-soup.jpg"
    },
    {
        keyword: "norwegian-soup",
        name: "Норвежский суп",
        price: 270,
        category: "soup",
        kind: "fish",
        count: "330 г",
        image: "soups/norwegian_soup.jpg"
    },
    {
        keyword: "tom-yum",
        name: "Том ям с креветками",
        price: 650,
        category: "soup",
        kind: "fish",
        count: "500 г",
        image: "soups/tomyum.jpg"
    },
    {
        keyword: "ramen",
        name: "Рамен",
        price: 375,
        category: "soup",
        kind: "meat",
        count: "425 г",
        image: "soups/ramen.jpg"
    },

    // главные блюда
    {
        keyword: "chicken-with-rice",
        name: "Курица с рисом",
        price: 320,
        category: "main",
        kind: "meat",
        count: "300 г",
        image: "main_course/chicken-with-rice.jpg"
    },
    {
        keyword: "buckwheat-with-mushrooms",
        name: "Гречка с грибами",
        price: 250,
        category: "main",
        kind: "veg",
        count: "280 г",
        image: "main_course/buckwheat-with-mushrooms.jpg"
    },
    {
        keyword: "pasta-with-vegetables",
        name: "Паста с овощами",
        price: 290,
        category: "main",
        kind: "veg",
        count: "310 г",
        image: "main_course/pasta-with-vegetables.jpg"
    },
    {
        keyword: "shrimp-pasta",
        name: "Паста с креветками",
        price: 340,
        category: "main",
        kind: "fish",
        count: "280 г",
        image: "main_course/shrimppasta.jpg"
    },
    {
        keyword: "fish-with-rice",
        name: "Рыба с рисом",
        price: 420,
        category: "main",
        kind: "fish",
        count: "300 г",
        image: "main_course/fishrice.jpg"
    },
    {
        keyword: "chicken-cutlets",
        name: "Куриные котлеты с пюре",
        price: 290,
        category: "main",
        kind: "meat",
        count: "320 г",
        image: "main_course/chickencutletsandmashedpotatoes.jpg"
    },

    // салаты и стартеры
    {
        keyword: "tuna-salad",
        name: "Салат с тунцом",
        price: 480,
        category: "starter",
        kind: "fish",
        count: "250 г",
        image: "salads_starters/tunasalad.jpg"
    },
    {
        keyword: "caesar",
        name: "Цезарь с курицей",
        price: 370,
        category: "starter",
        kind: "meat",
        count: "220 г",
        image: "salads_starters/caesar.jpg"
    },
    {
        keyword: "caprese",
        name: "Капрезе",
        price: 350,
        category: "starter",
        kind: "veg",
        count: "200 г",
        image: "salads_starters/caprese.jpg"
    },
    {
        keyword: "egg-salad",
        name: "Салат с яйцом",
        price: 250,
        category: "starter",
        kind: "veg",
        count: "230 г",
        image: "salads_starters/saladwithegg.jpg"
    },
    {
        keyword: "small-fries",
        name: "Картофель фри с кетчупом",
        price: 170,
        category: "starter",
        kind: "veg",
        count: "170 г",
        image: "salads_starters/frenchfries2.jpg"
    },
    {
        keyword: "large-fries",
        name: "Картофель фри с соусом",
        price: 220,
        category: "starter",
        kind: "veg",
        count: "250 г",
        image: "salads_starters/frenchfries1.jpg"
    },

    // напитки
    {
        keyword: "berry-mors",
        name: "Ягодный морс",
        price: 110,
        category: "drink",
        kind: "cold",
        count: "250 мл",
        image: "beverages/berry-mors.jpg"
    },
    {
        keyword: "black-tea",
        name: "Чёрный чай",
        price: 90,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "beverages/black-tea.jpg"
    },
    {
        keyword: "homemade-lemonade",
        name: "Домашний лимонад",
        price: 130,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "beverages/homemade-lemonade.jpg"
    },
    {
        keyword: "orange-juice",
        name: "Апельсиновый сок",
        price: 150,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "beverages/orangejuice.jpg"
    },
    {
        keyword: "green-tea",
        name: "Зелёный чай",
        price: 100,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "beverages/greentea.jpg"
    },
    {
        keyword: "cappuccino",
        name: "Капучино",
        price: 170,
        category: "drink",
        kind: "hot",
        count: "250 мл",
        image: "beverages/cappuccino.jpg"
    },

    // десерты
    {
        keyword: "baklava",
        name: "Пахлава",
        price: 220,
        category: "dessert",
        kind: "medium",
        count: "300 г",
        image: "desserts/baklava.jpg"
    },
    {
        keyword: "cheesecake",
        name: "Чизкейк",
        price: 240,
        category: "dessert",
        kind: "small",
        count: "125 г",
        image: "desserts/checheesecake.jpg"
    },
    {
        keyword: "chocolate-cheesecake",
        name: "Шоколадный чизкейк",
        price: 260,
        category: "dessert",
        kind: "small",
        count: "125 г",
        image: "desserts/chocolatecheesecake.jpg"
    },
    {
        keyword: "six-donuts",
        name: "Пончики, 6 шт.",
        price: 650,
        category: "dessert",
        kind: "large",
        count: "700 г",
        image: "desserts/donuts.jpg"
    },
    {
        keyword: "three-donuts",
        name: "Пончики, 3 шт.",
        price: 410,
        category: "dessert",
        kind: "medium",
        count: "350 г",
        image: "desserts/donuts2.jpg"
    },
    {
        keyword: "chocolate-cake",
        name: "Шоколадный торт",
        price: 270,
        category: "dessert",
        kind: "small",
        count: "140 г",
        image: "desserts/chocolatecake.jpg"
    }
];
