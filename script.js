
// 1. Масив "Список покупок"

const shoppingList = [
    {
        name: "Milk",
        quantity: 2,
        isPurchased: false,
        price: 35.50, // грн за одиницю
        sum: 71.00 // quantity * price
    },
    {
        name: "Bread",
        quantity: 1,
        isPurchased: false,
        price: 25.00,
        sum: 25.00
    },
    {
        name: "Eggs",
        quantity: 10,
        isPurchased: true,
        price: 4.50,
        sum: 45.00
    },
    {
        name: "Cheese",
        quantity: 0.5,
        isPurchased: false,
        price: 300.00,
        sum: 150.00
    },
    {
        name: "Coffee",
        quantity: 1,
        isPurchased: true,
        price: 180.00,
        sum: 180.00
    }
];

// 2. Функція виведення відсортованого списку

/**
 * Сортує список так, щоб спочатку йшли некуплені товари (false), а потім - куплені (true).
 * Виводить результат в HTML-контейнер.
 */
function displayShoppingList() {
    const listContainer = document.getElementById('shopping-list-output');
    if (!listContainer) return;

    // Сортування: некуплені (false) < куплених (true).
    // (a.isPurchased - b.isPurchased) дасть:
    // 0 - якщо обидва true/false (порядок не змінюється)
    // -1 - якщо a=false, b=true (a йде раніше b)
    // 1 - якщо a=true, b=false (a йде після b)
    const sortedList = [...shoppingList].sort((a, b) => a.isPurchased - b.isPurchased);

    let html = '';
    let totalCost = 0;

    sortedList.forEach(item => {
        const statusText = item.isPurchased ? 'Purchased ✅' : 'Not Purchased ❌';
        const className = item.isPurchased ? 'purchased' : 'not-purchased';
        totalCost += item.sum;

        html += `
            <div class="product-item ${className}">
                <div class="product-details">
                    <span class="product-name">${item.name}</span>
                    <p>${item.quantity} шт. x ${item.price.toFixed(2)} grn</p>
                </div>
                <div class="status">
                    <div>${statusText}</div>
                    <strong>${item.sum.toFixed(2)} grn</strong>
                </div>
            </div>
        `;
    });
    
    // Додаємо підсумок
    html += `<div class="product-item" style="font-size: 1.2em; border-top: 2px solid #333;">
                <strong>Total:</strong>
                <strong>${totalCost.toFixed(2)} grn</strong>
            </div>`;


    listContainer.innerHTML = html;
    console.log("Shopping list updated and sorted. Total cost:", totalCost.toFixed(2), "grn");
}

// 3. Функція покупки продукту

/**
 * Приймає назву продукту та позначає його як придбаний.
 * @param {string} productName - Назва продукту, який потрібно купити.
 */
function purchaseProduct(productName) {
    const nameToFind = productName.trim();
    if (!nameToFind) return;

    // Шукаємо продукт за назвою (реєстр не враховується)
    const product = shoppingList.find(item => 
        item.name.toLowerCase() === nameToFind.toLowerCase()
    );

    const messageElement = document.getElementById('purchase-message');
    
    if (product) {
        if (!product.isPurchased) {
            product.isPurchased = true;
            // Оновлюємо відображення списку після зміни
            displayShoppingList(); 
            messageElement.innerText = `✅ Product "${product.name}" marked as purchased.`;
            messageElement.style.color = 'green';
            console.log(`Product "${product.name}" purchased.`);
        } else {
            messageElement.innerText = `⚠️ Product "${product.name}" has already been purchased.`;
            messageElement.style.color = 'orange';
        }
    } else {
        messageElement.innerText = `❌ Product with name "${productName}" not found in the list.`;
        messageElement.style.color = 'red';
        console.warn(`Product "${productName}" not found.`);
    }
}

// 4. Обробник події для кнопки

function handlePurchase() {
    const inputElement = document.getElementById('product-name-input');
    const productName = inputElement.value;
    purchaseProduct(productName);
    inputElement.value = ''; // Очищаємо поле вводу
}

// Первинне завантаження списку при старті
document.addEventListener('DOMContentLoaded', displayShoppingList);