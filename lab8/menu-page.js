// СУММА И ДОСТУПНОСТЬ ССЫЛКИ НА ОФОРМЛЕНИЕ
function updateCheckoutPanel() {
    const panel = document.getElementById("checkout-panel");
    const link = document.getElementById("checkout-link");
    const complete = getOrderError() === "";

    panel.hidden = getSelectedDishes().length === 0;
    document.getElementById("checkout-total").textContent =
        getOrderTotal() + " ₽";

    // setAttribute и removeAttribute - методы браузера для атрибутов
    // без href перейти по ссылке нельзя даже с клавиатуры
    if (complete) {
        link.setAttribute("href", "checkout.html");
        link.removeAttribute("aria-disabled");
    } else {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
    }

    // selected - класс рамки для карточек, сохранённых в заказе
    document.querySelectorAll(".dish-card").forEach(function (card) {
        const dish = selectedDishes[card.dataset.category];
        const selected = dish !== null && String(dish.id) === card.dataset.id;
        card.classList.toggle("selected", selected);
    });
}

// ДОБАВЛЕНИЕ БЛЮДА И ОБНОВЛЕНИЕ СОХРАНЁННОГО ЗАКАЗА
function setupCartButtons(dishes) {
    document.querySelectorAll(".dish-card").forEach(function (card) {
        const dish = dishes.find(function (item) {
            return String(item.id) === card.dataset.id;
        });

        card.querySelector("button").addEventListener("click", function () {
            selectedDishes[dish.category] = dish;
            saveCart();
            updateCheckoutPanel();
        });
    });
}

// ИНИЦИАЛИЗАЦИЯ МЕНЮ ПОСЛЕ ЗАГРУЗКИ ДАННЫХ
async function startMenu() {
    const status = document.getElementById("menu-status");
    try {
        const dishes = await loadDishes();
        restoreCart(dishes);
        renderMenu(dishes);
        setupFilters();
        setupCartButtons(dishes);
        updateCheckoutPanel();
        status.hidden = true;
    } catch (error) {
        status.textContent = "Не удалось загрузить меню. ";
        status.append(error.message + " ");
        if (readApiKey()) {
            const link = document.createElement("a");
            link.href = "checkout.html#api-mode";
            link.textContent = "Настройки подключения";
            status.append(link);
        }
    }
}

startMenu();
