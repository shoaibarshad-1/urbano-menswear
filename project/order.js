const randomNumber = Math.floor(100000 + Math.random() * 900000);
const trackingId = `URB-${randomNumber}`;
document.getElementById('tracking-id').textContent = trackingId;

const payment = new URLSearchParams(window.location.search).get('payment');
if (payment) {
    document.getElementById('payment-method').textContent = payment;
    localStorage.setItem('cart', JSON.stringify([]));
}