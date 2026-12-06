// ЧТЕНИЕ ОПИСАНИЯ УЧЕБНОГО API
// readJson - наша функция, fetch - встроенный запрос браузера
async function readJson(url, options) {
    // response - ответ, await ждёт его, а ok означает успешный статус
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error("Сервер вернул ошибку " + response.status + ".");
    }

    // json - метод ответа, превращает текст в данные
    return response.json();
}

// ЗАГРУЗКА МЕНЮ ЧЕРЕЗ FETCH
// в сдо указан api.json, берём из него путь к каталогу
async function loadDishes() {
    const api = await readJson("api.json");
    // find - метод массива, ищет описание запроса для списка блюд
    const endpoint = api.endpoints.find(function (item) {
        return item.method === "GET" && item.path.endsWith("/dishes");
    });

    // github pages отдаёт учебный каталог по этому пути в формате json
    // slice убирает начальный /, чтобы адрес был внутри папки лабораторной
    const catalogue = await readJson(endpoint.path.slice(1) + ".json");
    if (!Array.isArray(catalogue)) {
        throw new Error("Каталог пришёл в неверном формате.");
    }

    return catalogue;
}
