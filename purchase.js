// purchase.js

// 1. Inicjalizacja danych (Przykład danych, jeśli localStorage jest pusty)
const initMockData = () => {
    const mockProducts = [
        { id: 1, name: "Słuchawki Wireless Pro", price: 599.00, category: "Audio", quantity: 1, imgClass: "" },
        { id: 2, name: "Smartwatch Series X", price: 1249.00, category: "Wearables", quantity: 1, imgClass: "alt-img" }
    ];
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify(mockProducts));
    }
};

// 2. Pobieranie danych z localStorage
const getCart = () => JSON.parse(localStorage.getItem('cart')) || [];

// 3. Zapisywanie danych do localStorage
const saveCart = (cart) => localStorage.setItem('cart', JSON.stringify(cart));

// 4. Formatowanie waluty (PLN)
const formatCurrency = (value) => {
    return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(value);
};

// 5. Renderowanie koszyka
const renderCart = () => {
    const cart = getCart();
    const container = document.getElementById('cart-items-container');
    const itemsCountText = document.getElementById('items-count-text');
    
    container.innerHTML = ''; // Czyszczenie kontenera

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding: 20px;">Twój koszyk jest pusty.</p>';
        updateSummary(0);
        itemsCountText.innerText = '0 przedmiotów';
        return;
    }

    let total = 0;
    let itemCount = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        itemCount += item.quantity;

        const productHTML = `
            <div class="product-card">
                <div class="product-img ${item.imgClass}"></div>
                <div class="product-info">
                    <h3>${item.name}</h3>
                    <p>${item.category}</p>
                </div>
                <div class="quantity-control">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="price">${formatCurrency(item.price * item.quantity)}</div>
                <button class="remove-btn" onclick="removeItem(${item.id})">&times;</button>
            </div>
        `;
        container.innerHTML += productHTML;
    });

    itemsCountText.innerText = `${itemCount} ${itemCount === 1 ? 'przedmiot' : 'przedmioty'}`;
    updateSummary(total);
};

// 6. Zmiana ilości
window.changeQuantity = (id, delta) => {
    let cart = getCart();
    const item = cart.find(p => p.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeItem(id);
            return;
        }
        saveCart(cart);
        renderCart();
    }
};

// 7. Usuwanie produktu
window.removeItem = (id) => {
    let cart = getCart();
    cart = cart.filter(p => p.id !== id);
    saveCart(cart);
    renderCart();
};

// 8. Aktualizacja podsumowania
const updateSummary = (total) => {
    document.getElementById('subtotal-price').innerText = formatCurrency(total);
    document.getElementById('total-price').innerText = formatCurrency(total);
};

// 9. Obsługa płatności
window.checkout = () => {
    const cart = getCart();
    if (cart.length > 0) {
        alert('Dziękujemy za zakupy! Przekierowanie do bramki płatności...');
        // Tutaj logika przekierowania
    } else {
        alert('Koszyk jest pusty!');
    }
};

// Start aplikacji
document.addEventListener('DOMContentLoaded', () => {
    initMockData(); // Tylko do testów!
    renderCart();
});