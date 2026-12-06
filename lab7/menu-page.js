// ИНИЦИАЛИЗАЦИЯ МЕНЮ ПОСЛЕ ЗАГРУЗКИ ДАННЫХ
// dishes - наш массив, пока запрос не закончился, он пуст
let dishes = [];

async function startMenu() {
    const status = document.getElementById("menu-status");

    // try запускает наш код, catch получает возможную ошибку запроса
    try {
        dishes = await loadDishes();
        renderMenu(dishes);
        setupFilters();
        setupOrder();
        setupOrderValidation();
        status.hidden = true;
        form.querySelector('button[type="submit"]').disabled = false;
    } catch (error) {
        status.textContent = "Не удалось загрузить меню. Обновите страницу.";
    }
}

startMenu();
