// СОЗДАНИЕ КАРТОЧКИ БЛЮДА
// createDishCard - наша функция, dish - блюдо, buttonText - подпись кнопки
function createDishCard(dish, buttonText) {
    // card - наша карточка, createElement - метод браузера для создания тега
    const card = document.createElement("div");

    // ОФОРМЛЕНИЕ КАРТОЧКИ
    // className - свойство браузера, задаёт класс для стилей
    card.className = "dish-card";

    // ОТМЕТКИ КАРТОЧКИ ДЛЯ ЗАКАЗА И ФИЛЬТРА
    // dataset - свойство браузера для атрибутов data-dish и data-kind
    card.dataset.dish = dish.keyword;
    card.dataset.kind = dish.kind;
    // id и категория связывают карточку с сохранённым выбором
    card.dataset.id = dish.id;
    card.dataset.category = dish.category;

    // image - наша картинка, src задаёт путь, alt - описание
    const image = document.createElement("img");
    image.src = dish.image;
    image.alt = dish.name;

    // price - наш абзац с ценой, textContent задаёт текст внутри
    const price = document.createElement("p");
    price.className = "dish-price";
    price.textContent = dish.price + " ₽";

    // абзацы с названием и размером порции
    const dishName = document.createElement("p");
    dishName.className = "dish-name";
    dishName.textContent = dish.name;

    const weight = document.createElement("p");
    weight.className = "dish-weight";
    weight.textContent = dish.count;

    // обычная кнопка, которая сама не отправляет форму
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = buttonText;

    // append - метод браузера, добавляет части по порядку
    card.append(image, price, dishName, weight, button);
    return card;
}

// СОРТИРОВКА БЛЮД ПО АЛФАВИТУ
// sort и localeCompare - методы для сортировки и сравнения названий
function renderMenu(dishes) {
    dishes.sort(function (firstDish, secondDish) {
        return firstDish.name.localeCompare(secondDish.name, "ru");
    });

    // ВЫВОД МЕНЮ ИЗ МАССИВА
    // forEach - метод массива, dish - одно блюдо на каждом повторе
    dishes.forEach(function (dish) {
        const grid = document.getElementById(dish.category + "-grid");
        if (grid) {
            grid.append(createDishCard(dish, "Добавить"));
        }
    });
}
