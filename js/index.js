function calcularDescuento() {
    const purchaseAmount = parseFloat(document.getElementById("purchaseAmount").value);
    const hasCoupon = document.getElementById("hasCoupon").checked;

    let discount = 0;

    if (isNaN(purchaseAmount)) {
        document.getElementById("resultado").innerText = "Ingresa un monto válido.";
        return;
    }

    // Descuento por monto
    if (purchaseAmount > 100) {
        discount = 0.20;
    } else if (purchaseAmount > 50) {
        discount = 0.10;
    }

    // Descuento adicional por cupón
    if (hasCoupon) {
        discount += 0.05; // 5% adicional
    }

    const finalPrice = purchaseAmount - (purchaseAmount * discount);

    document.getElementById("resultado").innerText =
        `Precio final: $${finalPrice.toFixed(2)}`;
}