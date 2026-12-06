let orders = [];
let orderCatalogue = [];
let currentOrder = null;
const historyStatus = document.getElementById("orders-status");
const editForm = document.getElementById("edit-order-form");
const viewDialog = document.getElementById("view-order");
const editDialog = document.getElementById("edit-order");
const deleteDialog = document.getElementById("delete-order");

const dishFields = {
    soup_id: "Суп",
    main_course_id: "Главное блюдо",
    salad_id: "Салат или стартер",
    drink_id: "Напиток",
    dessert_id: "Десерт"
};

function getOrderDate(date) {
    // replace делает строку даты понятной встроенному объекту Date
    return new Date(date.replace(" ", "T"));
}

function formatOrderDate(date) {
    return getOrderDate(date).toLocaleString("ru-RU", {
        timeZone: "Europe/Moscow",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function formatOrderDelivery(order) {
    if (order.delivery_type === "by_time") {
        return order.delivery_time ? order.delivery_time.slice(0, 5) : "—";
    }

    return "Как можно скорее (с 7:00 до 23:00)";
}

// ПОЛУЧЕНИЕ НАЗВАНИЙ И СТОИМОСТИ БЛЮД ПО ID
function getOrderedDishes(order) {
    const dishes = [];

    Object.keys(dishFields).forEach(function (field) {
        if (order[field]) {
            const id = Number(order[field]);
            const dish = orderCatalogue.find(function (item) {
                return item.id === id;
            });
            dishes.push({
                category: dishFields[field],
                name: dish ? dish.name : "Блюдо № " + id,
                price: dish ? Number(dish.price) : null
            });
        }
    });

    return dishes;
}

function formatOrderTotal(dishes) {
    let total = 0;
    for (const dish of dishes) {
        if (dish.price === null) {
            return "—";
        }
        total += dish.price;
    }

    return total + " ₽";
}

function addFact(list, label, value) {
    const term = document.createElement("dt");
    const text = document.createElement("dd");
    term.textContent = label;
    text.textContent = value || "—";
    list.append(term, text);
}

function showComposition(prefix, order) {
    const list = document.getElementById(prefix + "-dishes");
    const dishes = getOrderedDishes(order);
    list.replaceChildren();

    dishes.forEach(function (dish) {
        const price = dish.price === null ? "" : " (" + dish.price + " ₽)";
        addFact(list, dish.category, dish.name + price);
    });

    document.getElementById(prefix + "-cost").textContent =
        "Стоимость: " + formatOrderTotal(dishes);
}

// КРЕСТИК И КНОПКИ ЗАКРЫТИЯ МОДАЛЬНЫХ ОКОН
document.querySelectorAll("[data-close]").forEach(function (button) {
    button.addEventListener("click", function () {
        // closest - метод браузера, находит ближайший родительский диалог
        button.closest("dialog").close();
    });
});

// ПРОСМОТР ЗАКАЗА: ЗАГРУЗКА И ПОКАЗ ПОЛНЫХ ДАННЫХ
function fillView(order) {
    const list = document.getElementById("view-facts");
    list.replaceChildren();
    addFact(list, "Дата оформления", formatOrderDate(order.created_at));
    addFact(list, "Имя получателя", order.full_name);
    addFact(list, "Адрес доставки", order.delivery_address);
    addFact(list, "Время доставки", formatOrderDelivery(order));
    addFact(list, "Телефон", order.phone);
    addFact(list, "Email", order.email);
    document.getElementById("view-comment").textContent =
        order.comment || "Нет комментария";
    showComposition("view", order);
}

// ПРЕДЗАПОЛНЕНИЕ ПОЛЕЙ ПРИ РЕДАКТИРОВАНИИ
function fillEdit(order) {
    editForm.elements.full_name.value = order.full_name;
    editForm.elements.email.value = order.email;
    editForm.elements.phone.value = order.phone;
    editForm.elements.delivery_address.value = order.delivery_address;
    editForm.elements.delivery_type.value = order.delivery_type;
    editForm.elements.delivery_time.value =
        (order.delivery_time || "").slice(0, 5);
    editForm.elements.comment.value = order.comment || "";
    document.getElementById("edit-date").textContent =
        formatOrderDate(order.created_at);
    updateDeliveryInput(editForm);
    showComposition("edit", order);
}

async function openOrder(order, action, button) {
    if (action === "delete") {
        currentOrder = order;
        deleteDialog.showModal();
        return;
    }

    button.disabled = true;
    try {
        const detail = await requestOrder("GET", order.id);
        if (document.querySelector(".history-dialog[open]")) {
            return;
        }

        currentOrder = detail;
        if (action === "view") {
            fillView(detail);
            viewDialog.showModal();
        } else {
            fillEdit(detail);
            editDialog.showModal();
        }
    } catch (error) {
        showOrderNotice("Не удалось открыть заказ. " + error.message);
    } finally {
        button.disabled = false;
    }
}

function createOrderAction(order, label, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", function () {
        openOrder(order, action, button);
    });
    return button;
}

// ВЫВОД ИСТОРИИ: НОВЫЕ ЗАКАЗЫ СНАЧАЛА
function renderOrders(message) {
    const table = document.getElementById("orders-list");
    const body = document.getElementById("orders-body");
    body.replaceChildren();
    table.hidden = orders.length === 0;
    const emptyMessage = orders.length ? "" : "Заказов пока нет.";
    historyStatus.textContent = message || emptyMessage;
    historyStatus.hidden = !historyStatus.textContent;

    // sort получает разницу дат, чтобы более новые строки были выше
    orders.sort(function (first, second) {
        return getOrderDate(second.created_at) - getOrderDate(first.created_at);
    });

    orders.forEach(function (order, index) {
        const row = document.createElement("tr");
        const dishes = getOrderedDishes(order);
        const names = dishes.map(function (dish) {
            return dish.name;
        }).join(", ");
        const values = [
            index + 1,
            formatOrderDate(order.created_at),
            names,
            formatOrderTotal(dishes),
            formatOrderDelivery(order)
        ];
        values.forEach(function (value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.append(cell);
        });

        const cell = document.createElement("td");
        const actions = document.createElement("div");
        actions.className = "history-actions";
        actions.append(
            createOrderAction(order, "Подробнее", "view"),
            createOrderAction(order, "Редактирование", "edit"),
            createOrderAction(order, "Удаление", "delete")
        );
        cell.append(actions);
        row.append(cell);
        body.append(row);
    });
}

// PUT ОТПРАВЛЯЕТ ТОЛЬКО ИЗМЕНЁННЫЕ ПОЛЯ
function collectOrderChanges(values, order) {
    const changes = {};
    Object.keys(values).forEach(function (key) {
        let previous = order[key];
        if (key === "comment") {
            previous = previous || "";
        }
        if (key === "delivery_time") {
            previous = order.delivery_type === "by_time" ?
                (previous || "").slice(0, 5) : null;
        }
        if (values[key] !== previous) {
            changes[key] = values[key];
        }
    });
    return changes;
}

editForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const button = editForm.querySelector('button[type="submit"]');
    if (button.disabled) {
        return;
    }

    const order = currentOrder;
    const values = Object.fromEntries(new FormData(editForm));
    if (values.delivery_type === "now") {
        values.delivery_time = null;
    }
    const changes = collectOrderChanges(values, order);
    if (!Object.keys(changes).length) {
        editDialog.close();
        return;
    }

    if ("delivery_type" in changes || "delivery_time" in changes) {
        const timeError = getDeliveryError(values);
        if (timeError) {
            showOrderNotice(timeError);
            return;
        }
    }

    button.disabled = true;
    try {
        const updated = await requestOrder("PUT", order.id, changes);
        orders = orders.map(function (item) {
            return item.id === order.id ? updated : item;
        });
        editDialog.close();
        renderOrders("Заказ успешно изменён.");
    } catch (error) {
        showOrderNotice("Не удалось изменить заказ. " + error.message);
    } finally {
        button.disabled = false;
    }
});

// DELETE ВЫПОЛНЯЕТСЯ ТОЛЬКО ПОСЛЕ НАЖАТИЯ «ДА»
const deleteButton = document.getElementById("delete-confirm");
deleteButton.addEventListener("click", async function () {
    const order = currentOrder;
    deleteButton.disabled = true;
    try {
        await requestOrder("DELETE", order.id);
        orders = orders.filter(function (item) {
            return item.id !== order.id;
        });
        deleteDialog.close();
        renderOrders("Заказ успешно удалён.");
    } catch (error) {
        showOrderNotice("Не удалось удалить заказ. " + error.message);
    } finally {
        deleteButton.disabled = false;
    }
});

// GET ЗАГРУЖАЕТ ИСТОРИЮ ТЕКУЩЕГО ПОЛЬЗОВАТЕЛЯ
async function startOrders() {
    setupApiSettings();
    setupDelivery(editForm);

    try {
        orderCatalogue = await loadDishes();
        orders = await requestOrder("GET");
        renderOrders();
    } catch (error) {
        historyStatus.textContent = "Не удалось загрузить заказы. " +
            error.message;
    }
}

startOrders();
