// Source of truth
let loot = [];

// Rounds to cents to prevent drift
function toCents(amount) {
    return Math.round(amount * 100);
}

// Formats money in 2 decimal places
function formatMoney(amount) {
    return amount.toFixed(2);
}

// Error handling message function
function setMessage(element, text, isError) {
    element.textContent = text;
    element.classList.toggle("error", Boolean(isError));
    element.classList.toggle("success", !isError && text !== "");
}

function updateUI() {
    const totalEl = document.getElementById("lootTotal");
    const lootList = document.getElementById("lootList");


    // 1. Calculate totals
    let totalCents = 0;
    for (let i = 0; i < loot.length; i++) {
        totalCents += loot[i].value;
    }
    totalEl.textContent = formatMoney(totalCents);

    // 2. Render loot list

    lootList.innerHTML = "";

    for (let i = 0; i < loot.length; i++) {
        const item = loot[i];
        const li = document.createElement("li");
        li.className = "loot-row";
        li.textContent = `${item.name} - $${formatMoney(item.value)}`;
        lootList.appendChild(li);

    }

}

// Adding loot gets the name and value as well as running guard conditions using setMessage to deliver input validation.
function addLoot() {
    const nameInput = document.getElementById("lootName");
    const valueInput = document.getElementById("lootValue");
    const message = document.getElementById("lootMessage");

    const name = nameInput.value.trim();
    const rawValue = valueInput.value.trim();

    if (name === "") {
        setMessage(message, "Enter a loot name before adding the item.", true);
        nameInput.focus();
        return;
    }
    if (rawValue === "") {
        setMessage(message, "Enter a loot value. For example: 5.5", true);
        valueInput.focus();
        return;
    }
    const value = Number(rawValue);
    if (!Number.isFinite(value)) {
        setMessage(message, "\"" + rawValue + "\" is not a valid number. Use digits only. For example: 5.50.", true);
        valueInput.focus();
        return;
    }
    if (value < 0) {
        setMessage(message, "Loot value cannot be negative. Enter 0 or more.", true);
        valueInput.focus();
        return;
    }

    // Converts using toCents and pushing the value as a dollar instead of cents
    const valueCents = toCents(value);
    loot.push({name: name, value: valueCents/100});

    nameInput.value = "";
    valueInput.value= "";
    nameInput.focus();

    setMessage(message, "Added " + name + " at " + "$" + formatMoney(valueCents / 100) + " total", false);

    updateUI();
}

// Events
function handleLootEnter(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addLoot();
    }
}

document.getElementById("addLoot").addEventListener("click", addLoot);
document.getElementById("lootName").addEventListener("keydown", handleLootEnter);
document.getElementById("lootValue").addEventListener("keydown", handleLootEnter);

updateUI();

// Before an item is added, the array is holding nothing, then after it's added it holds both the name and value.
// The interface updates immediately after the item is added due to addLoot() triggering updateUI() at the end.