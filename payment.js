document.addEventListener('DOMContentLoaded', () => {
    const finalAmountDisplay = document.getElementById('final-amount');
    const paymentForm = document.getElementById('payment-form');
    const successMessage = document.getElementById('success-message');
    const submitBtn = document.getElementById('submit-btn');

    // 1. Pobierz dane z localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // 2. Oblicz sumę
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // 3. Wyświetl sumę
    finalAmountDisplay.innerText = new Intl.NumberFormat('pl-PL', { 
        style: 'currency', 
        currency: 'PLN' 
    }).format(total);

    // 4. Prosta walidacja numeru karty (dodawanie spacji)
    document.getElementById('cardnumber').addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^\d]/g, '').replace(/(.{4})/g, '$1 ').trim();
    });

    // 5. Obsługa wysyłki formularza
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Symulacja ładowania
        submitBtn.innerText = "Przetwarzanie...";
        submitBtn.style.opacity = "0.7";
        submitBtn.disabled = true;

        setTimeout(() => {
            // Ukryj formularz, pokaż sukces
            paymentForm.classList.add('hidden');
            document.querySelector('.order-total-display').classList.add('hidden');
            document.querySelector('h1').innerText = "Dziękujemy!";
            successMessage.classList.remove('hidden');

            // Wyczyść koszyk po udanej płatności
            localStorage.removeItem('cart');
        }, 2000);
    });
});