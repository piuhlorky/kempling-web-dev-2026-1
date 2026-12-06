// СОХРАНЕНИЕ В LOCALSTORAGE ТОЛЬКО ИДЕНТИФИКАТОРОВ
// localStorage - хранилище браузера, данные остаются после обновления
const cartMode = readApiKey() ? "university" : "demo";
const cartKey = "kempling-lunch-cart-" + cartMode;

// selectedDishes - наш объект с блюдами, null означает отсутствие выбора
const selectedDishes = {
    soup: null,
    main: null,
    starter: null,
    drink: null,
    dessert: null
};

// orderDishFields - соответствие категорий полям запроса
const orderDishFields = {
    soup: "soup_id",
    main: "main_course_id",
    starter: "salad_id",
    drink: "drink_id",
    dessert: "dessert_id"
};

function getSelectedDishes() {
    // values - значения объекта, filter убирает пустые категории
    return Object.values(selectedDishes).filter(function (dish) {
        return dish !== null;
    });
}

function getOrderTotal() {
    let total = 0;
    getSelectedDishes().forEach(function (dish) {
        total += Number(dish.price);
    });
    return total;
}

function saveCart() {
    // map оставляет из каждого блюда только его id
    const ids = getSelectedDishes().map(function (dish) {
        return dish.id;
    });

    if (ids.length) {
        localStorage.setItem(cartKey, JSON.stringify(ids));
    } else {
        localStorage.removeItem(cartKey);
    }
}

// ВОССТАНОВЛЕНИЕ ЗАКАЗА ПОСЛЕ ЗАГРУЗКИ КАТАЛОГА
function restoreCart(dishes) {
    // parse превращает строку из хранилища обратно в массив
    let ids;
    try {
        ids = JSON.parse(localStorage.getItem(cartKey) || "[]");
    } catch (error) {
        ids = [];
    }
    if (!Array.isArray(ids)) {
        ids = [];
    }

    dishes.forEach(function (dish) {
        if (ids.includes(dish.id) && dish.category in selectedDishes) {
            selectedDishes[dish.category] = dish;
        }
    });
}

function clearCart() {
    Object.keys(selectedDishes).forEach(function (category) {
        selectedDishes[category] = null;
    });
    localStorage.removeItem(cartKey);
}
