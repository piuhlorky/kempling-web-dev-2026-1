const checkoutForm = document.getElementById("checkout-form");
const checkoutButton = checkoutForm.querySelector('button[type="submit"]');

// СПИСОК ВЫБРАННЫХ БЛЮД И СТОИМОСТЬ В ФОРМЕ
function renderCheckout() {
    const grid = document.getElementById("checkout-grid");
    const empty = document.getElementById("checkout-empty");
    // replaceChildren - метод браузера, очищает список перед выводом
    grid.replaceChildren();
    empty.hidden = getSelectedDishes().length > 0;

    Object.keys(selectedDishes).forEach(function (category) {
        const dish = selectedDishes[category];
        const line = document.getElementById("selected-" + category);
        if (!dish) {
            line.textContent = category === "main" ? "Не выбрано" : "Не выбран";
            return;
        }

        line.textContent = dish.name + " " + dish.price + " ₽";
        const card = createDishCard(dish, "Удалить");

        // УДАЛЕНИЕ БЛЮДА И ПЕРЕСЧЁТ ЗАКАЗА
        card.querySelector("button").addEventListener("click", function () {
            selectedDishes[category] = null;
            saveCart();
            renderCheckout();
        });
        grid.append(card);
    });

    document.getElementById("total-price").textContent = getOrderTotal() + " ₽";
}

// ПОДГОТОВКА ДАННЫХ ЗАКАЗА ДЛЯ POST
function getCheckoutValues() {
    // FormData собирает поля, fromEntries превращает их в наш объект
    const fields = new FormData(checkoutForm);
    const values = Object.fromEntries(fields);
    values.subscribe = fields.has("subscribe") ? 1 : 0;

    Object.keys(selectedDishes).forEach(function (category) {
        const dish = selectedDishes[category];
        if (dish) {
            values[orderDishFields[category]] = dish.id;
        }
    });

    return values;
}

// ОТПРАВКА ЗАКАЗА И ОЧИСТКА ТОЛЬКО ПОСЛЕ УСПЕХА
checkoutForm.noValidate = true;
checkoutForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (checkoutButton.disabled) {
        return;
    }

    const message = getOrderError();
    if (message) {
        showOrderNotice(message);
        return;
    }
    if (!checkoutForm.reportValidity()) {
        return;
    }

    const values = getCheckoutValues();
    const timeError = getDeliveryError(values);
    if (timeError) {
        showOrderNotice(timeError);
        return;
    }

    checkoutButton.disabled = true;
    try {
        await requestOrder("POST", null, values);
        clearCart();
        checkoutForm.reset();
        renderCheckout();
        showOrderNotice("Заказ успешно оформлен.");
    } catch (error) {
        showOrderNotice("Не удалось оформить заказ. " + error.message);
    } finally {
        checkoutButton.disabled = false;
    }
});

checkoutForm.addEventListener("reset", function () {
    // reset сначала сбрасывает значения полей, затем обновляем доступность
    setTimeout(function () {
        updateDeliveryInput(checkoutForm);
    }, 0);
});

// ВОССТАНОВЛЕНИЕ СОСТАВА НА СТРАНИЦЕ ОФОРМЛЕНИЯ
async function startCheckout() {
    const status = document.getElementById("checkout-status");
    setupApiSettings();
    setupDelivery(checkoutForm);

    try {
        const dishes = await loadDishes();
        restoreCart(dishes);
        renderCheckout();
        status.hidden = true;
        checkoutButton.disabled = false;
    } catch (error) {
        status.textContent = "Не удалось загрузить состав заказа. " +
            error.message;
    }
}

startCheckout();
