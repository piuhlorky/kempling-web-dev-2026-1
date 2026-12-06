const universityApi = "https://edu.std-900.ist.mospolytech.ru";
const apiKeyStorage = "kempling-lunch-api-key";
let apiDescription;

// КЛЮЧ УЧЕБНОГО API ХРАНИТСЯ В ТЕКУЩЕЙ ВКЛАДКЕ
// sessionStorage - хранилище браузера на время работы вкладки
function readApiKey() {
    return sessionStorage.getItem(apiKeyStorage) || "";
}

// FETCH И ПРОВЕРКА ОТВЕТА СЕРВЕРА
async function readJson(url, options) {
    // response - ответ, ok означает успешный статус
    let response;
    try {
        response = await fetch(url, options);
    } catch (error) {
        throw new Error("Сервер не ответил. Проверьте подключение.");
    }
    const data = await response.json().catch(function () {
        return null;
    });

    if (!response.ok) {
        const message = data && data.error;
        throw new Error(message || "Сервер вернул ошибку " + response.status +
            ".");
    }

    return data;
}

// apiDescription - наша переменная, храним описание после первого запроса
async function loadApiDescription() {
    if (!apiDescription) {
        apiDescription = await readJson("api.json");
    }

    return apiDescription;
}

// СОПОСТАВЛЕНИЕ КАТЕГОРИЙ API С РАЗДЕЛАМИ МЕНЮ
function normalizeDish(dish) {
    const categories = {
        "main-course": "main",
        main_course: "main",
        salad: "starter",
        salads: "starter",
        "salad-starter": "starter",
        salads_starters: "starter",
        beverage: "drink",
        beverages: "drink",
        desert: "dessert"
    };
    dish.category = categories[dish.category] || dish.category;
    dish.id = Number(dish.id);

    // в учебном каталоге пути к фото уже относительные
    if (readApiKey() && dish.image) {
        const image = new URL(dish.image, universityApi);
        // url со старого хостинга открываем через защищённый адрес курса
        if (image.protocol === "http:") {
            dish.image = universityApi + image.pathname;
        } else {
            dish.image = image.href;
        }
    }

    return dish;
}

// ЗАГРУЗКА МЕНЮ ЧЕРЕЗ FETCH
async function loadDishes() {
    const api = await loadApiDescription();
    const endpoint = api.endpoints.find(function (item) {
        return item.method === "GET" && item.path.endsWith("/dishes");
    });
    let url = endpoint.path.slice(1) + ".json";

    // реальные заказы используют только идентификаторы реального каталога
    if (readApiKey()) {
        url = universityApi + endpoint.path;
    }

    const dishes = await readJson(url);
    if (!Array.isArray(dishes)) {
        throw new Error("Каталог пришёл в неверном формате.");
    }

    // map - метод массива, применяет нашу функцию к каждому блюду
    return dishes.map(normalizeDish);
}

// ПОДКЛЮЧЕНИЕ УЧЕБНОГО ЭМУЛЯТОРА ДЛЯ GITHUB PAGES
async function connectDemoApi() {
    const worker = navigator.serviceWorker;
    if (!worker) {
        throw new Error("Откройте сайт через HTTPS или локальный сервер.");
    }

    // register подключает обработчик учебных запросов в этой папке
    await worker.register("demo-api.js");
    if (!worker.controller) {
        // promise ждёт, пока браузер подключит обработчик к странице
        await new Promise(function (resolve) {
            worker.addEventListener("controllerchange", resolve, {once: true});
        });
    }
}

// ЗАПРОСЫ К API ЗАКАЗОВ
// method - способ запроса, orderId - номер заказа, values - данные формы
async function requestOrder(method, orderId, values) {
    const api = await loadApiDescription();
    const ending = orderId ? "/orders/{id}" : "/orders";
    const endpoint = api.endpoints.find(function (item) {
        return item.method === method && item.path.endsWith(ending);
    });
    const path = endpoint.path.replace("{id}", String(orderId));
    const key = readApiKey();
    let url;

    if (key) {
        url = new URL(path, universityApi);
    } else {
        await connectDemoApi();
        url = new URL("demo" + path, document.baseURI);
    }

    // searchParams - параметры адреса, set добавляет api_key
    url.searchParams.set(api.authorization.parameter, key || "local-demo");

    const options = {method: method};
    if (values) {
        // stringify - метод JSON, превращает наш объект в текст запроса
        options.headers = {"Content-Type": "application/json"};
        options.body = JSON.stringify(values);
    }

    return readJson(url, options);
}

// ПЕРЕКЛЮЧЕНИЕ МЕЖДУ УЧЕБНЫМ И УНИВЕРСИТЕТСКИМ РЕЖИМАМИ
function setupApiSettings() {
    const settings = document.getElementById("api-settings");
    const status = document.getElementById("api-mode");
    const demoButton = document.getElementById("use-demo-api");

    if (readApiKey()) {
        status.textContent = "Подключён API Политеха.";
    } else {
        status.textContent = "Учебный режим: заказы хранятся в этом браузере.";
        demoButton.hidden = true;
    }

    settings.addEventListener("submit", function (event) {
        event.preventDefault();
        const key = document.getElementById("api-key").value.trim();
        if (key) {
            sessionStorage.setItem(apiKeyStorage, key);
            location.reload();
        }
    });

    demoButton.addEventListener("click", function () {
        sessionStorage.removeItem(apiKeyStorage);
        location.reload();
    });
}
