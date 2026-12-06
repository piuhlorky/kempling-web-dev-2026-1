// ХРАНЕНИЕ ВЫБРАННЫХ БЛЮД
// selectedDishes - наш объект заказа, null означает, что выбора ещё нет
const selectedDishes = {
    soup: null,
    main: null,
    starter: null,
    drink: null,
    dessert: null
};

// inputIds - наш объект с id скрытых полей формы
const inputIds = {
    soup: "soup",
    main: "main-dish",
    starter: "starter",
    drink: "drink",
    dessert: "dessert"
};

// ОТОБРАЖЕНИЕ ВЫБРАННЫХ БЛЮД
// updateOrder - наша функция для обновления заказа
function updateOrder() {
    // let позволяет менять сумму и отметку о наличии выбора
    let total = 0;
    let hasSelection = false;

    // Object.keys - метод для получения списка категорий заказа
    Object.keys(selectedDishes).forEach(function (category) {
        const dish = selectedDishes[category];
        const text = document.getElementById("selected-" + category);
        const input = document.getElementById(inputIds[category]);

        if (dish) {
            text.textContent = dish.name + " " + dish.price + " ₽";

            // ПЕРЕДАЧА КОДА БЛЮДА В ФОРМУ
            // value - свойство поля, keyword - наш код блюда
            input.value = dish.keyword;

            // ПОДСЧЁТ СТОИМОСТИ ЗАКАЗА
            total = total + dish.price;
            hasSelection = true;
        } else {
            text.textContent = "Блюдо не выбрано";
            if (category === "drink") {
                text.textContent = "Напиток не выбран";
            }
            input.value = "";
        }
    });

    // hidden скрывает блок при true, знак ! переворачивает значение
    document.getElementById("empty-order").hidden = hasSelection;
    document.getElementById("selected-dishes").hidden = !hasSelection;
    document.getElementById("order-total").hidden = !hasSelection;
    document.getElementById("total-price").textContent = total + " ₽";

    // РАМКА ВЫБРАННОГО БЛЮДА
    document.querySelectorAll(".dish-card").forEach(function (card) {
        // find - метод массива, ищет блюдо по отметке data-dish на карточке
        const dish = dishes.find(function (item) {
            return item.keyword === card.dataset.dish;
        });
        const selected = selectedDishes[dish.category] === dish;
        card.classList.toggle("selected", selected);
    });
}

// form - наша переменная с формой заказа
const form = document.querySelector(".order-section form");

function setupOrder() {
    // ОБРАБОТКА НАЖАТИЯ НА КНОПКУ «ДОБАВИТЬ»
    document.querySelectorAll(".dish-card").forEach(function (card) {
        // querySelector - метод браузера, находит кнопку внутри карточки
        const button = card.querySelector("button");
        button.addEventListener("click", function () {
            const dish = dishes.find(function (item) {
                return item.keyword === card.dataset.dish;
            });

            // новый выбор заменяет прежний только в своей категории
            selectedDishes[dish.category] = dish;
            updateOrder();
        });
    });

    // СБРОС ЗАКАЗА
    // reset - событие кнопки «Сбросить»
    form.addEventListener("reset", function () {
        Object.keys(selectedDishes).forEach(function (category) {
            selectedDishes[category] = null;
        });
        updateOrder();
    });

    // при открытии страницы показываем пустой заказ
    updateOrder();
}
