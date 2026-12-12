// WHERE APP
// Shared across all pages

const ITEMS_KEY = "where_items";
const PLACES_KEY = "where_places";

// =======================
// STORAGE
// =======================

function getItems() {
    return JSON.parse(localStorage.getItem(ITEMS_KEY)) || [];
}

function saveItems(items) {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
}

function getPlaces() {
    return JSON.parse(localStorage.getItem(PLACES_KEY)) || [];
}

function savePlaces(places) {
    localStorage.setItem(PLACES_KEY, JSON.stringify(places));
}

// =======================
// IDS
// =======================

function makeId() {
    return Date.now().toString() +
        Math.random().toString(36).substring(2, 8);
}

// =======================
// URL PARAMS
// =======================

function getUrlParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

// =======================
// PLACE HELPERS
// =======================

function getPlace(placeId) {
    const places = getPlaces();
    return places.find(p => p.id === placeId);
}

function addPlace(name) {

    const places = getPlaces();

    const place = {
        id: makeId(),
        name: name.trim()
    };

    places.push(place);

    savePlaces(places);

    return place;
}

function deletePlace(placeId) {

    let places = getPlaces();
    let items = getItems();

    places = places.filter(
        place => place.id !== placeId
    );

    items = items.filter(
        item => item.placeId !== placeId
    );

    savePlaces(places);
    saveItems(items);
}

// =======================
// ITEM HELPERS
// =======================

function getItem(itemId) {
    const items = getItems();

    return items.find(
        item => item.id === itemId
    );
}

function addItem(name, image, placeId) {

    const items = getItems();

    const item = {

        id: makeId(),

        name: name.trim(),

        image: image,

        placeId: placeId,

        lastSeen: new Date().toLocaleString()
    };

    items.push(item);

    saveItems(items);

    return item;
}

function deleteItem(itemId) {

    const items = getItems().filter(
        item => item.id !== itemId
    );

    saveItems(items);
}

function moveItem(itemId, placeId) {

    const items = getItems();

    const item = items.find(
        item => item.id === itemId
    );

    if (!item) return;

    item.placeId = placeId;
    item.lastSeen = new Date().toLocaleString();

    saveItems(items);
}

// =======================
// SEARCH
// =======================

function searchItems(text) {

    const items = getItems();

    if (!text) return items;

    return items.filter(item =>
        item.name
            .toLowerCase()
            .includes(text.toLowerCase())
    );
}

// =======================
// FILE TO BASE64
// =======================

function fileToBase64(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => {
            resolve(reader.result);
        };

        reader.onerror = reject;

        reader.readAsDataURL(file);

    });
}

// =======================
// PAGE BUILDERS
// =======================

function renderItemsGrid(containerId, items) {

    const container =
        document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    if (items.length === 0) {

        container.innerHTML = `
            <div class="empty-message">
                No Items Yet
            </div>
        `;

        return;
    }

    items.forEach(item => {

        container.innerHTML += `
            <div
                class="item-card"
                onclick="location.href='item.html?id=${item.id}'"
            >

                <img src="${item.image}" />

                <h3>${item.name}</h3>

            </div>
        `;
    });
}

function renderPlaces(containerId) {

    const container =
        document.getElementById(containerId);

    if (!container) return;

    const places = getPlaces();
    const items = getItems();

    container.innerHTML = "";

    if (places.length === 0) {

        container.innerHTML = `
            <div class="empty-message">
                No Places Yet
            </div>
        `;

        return;
    }

    places.forEach(place => {

        const count = items.filter(
            item => item.placeId === place.id
        ).length;

        container.innerHTML += `
            <div
                class="place-card"
                onclick="location.href='placethings.html?id=${place.id}'"
            >

                <h3>${place.name}</h3>

                <div class="place-count">
                    ${count} item(s)
                </div>

            </div>
        `;
    });
}

// =======================
// SAFE START
// =======================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        if (!localStorage.getItem(ITEMS_KEY)) {
            saveItems([]);
        }

        if (!localStorage.getItem(PLACES_KEY)) {
            savePlaces([]);
        }

    }
);
