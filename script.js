//Array inicial
let cash = [
    { value: 500, quantity: 0 },
    { value: 200, quantity: 0 },
    { value: 100, quantity: 0 },
    { value: 50, quantity: 1 },
    { value: 20, quantity: 4 },
    { value: 10, quantity: 8 },
    { value: 5, quantity: 2 },
    { value: 2, quantity: 5 },
    { value: 1, quantity: 4 },
    { value: 0.5, quantity: 0 },
    { value: 0.20, quantity: 0 },
    { value: 0.10, quantity: 1 },
    { value: 0.05, quantity: 2 },
    { value: 0.02, quantity: 3 },
    { value: 0.01, quantity: 1 }
];

function totalMoney(array) {
    return array.reduce((acc, elem) => acc + elem.valor * elem.cantidad, 0);
}

// Funcionalidad caja registradora
function processPayment(price, payment) {
    const amountPaid = totalMoney(payment);
    let difference = +(amountPaid - price).toFixed(2);

    if (difference < 0) {
        console.log(`Missing ${Math.abs(difference).toFixed(2)} € to complete the payment.`);
        return;
    }

    if (difference === 0) {
        cash = cash.map((e, i) => ({
            value: e.value,
            quantity: e.quantity + payment[i]
        }))
        console.log("Exact payment. No change needed.");
        console.log("New state of the cash register:", cash);
        return;
    }

    // si hay que devolver cambio
    let change = difference;
    let changeBreakdown = cash.map(e => ({ value: e.value, quantity: 0 }))

    // caja temporal (caja + entregado)
    let tempCash = cash.map((e, i) => ({
        value: e.value,
        quantity: e.quantity + payment[i].quantity
    }));

    for (let i = 0; i < tempCash.length; i++) {
        if (change >= tempCash[i].value && tempCash[i].quantity > 0) {
            // Máximo número de unidades que se podrían usar
            let needed = Math.floor(change / tempCash[i].value);

            // No podemos usar más de las que hay en caja
            let use = Math.min(needed, tempCash[i].quantity);

            // Restamos el valor usado
            change = +(change - use * tempCash[i].value).toFixed(2);

            // Actualizamos las cantidades
            tempCash[i].quantity -= use;
            changeBreakdown[i].quantity += use;
        }

        if (change > 0) {
            console.log("Unable to give exact change.");
            return;
        }

        // Update the cash register: add payment and subtract change
        cash = cash.map((e, i) => ({
            value: e.value,
            quantity: e.quantity + payment[i].quantity - changeBreakdown[i].quantity
        }));

        console.log(`Change to return: ${difference.toFixed(2)} €`);
        console.log("Change breakdown:", changeBreakdown.filter(e => e.quantity > 0));
        console.log("New state of the cash register:", cash);
    }

}


// Precio del artículo
const price = 124.73;

// Cliente entrega: 2 billetes de 100€, 1 de 50€, 1 moneda de 0.10€
const payment = [
    { value: 500, quantity: 0 },
    { value: 200, quantity: 0 },
    { value: 100, quantity: 2 },
    { value: 50, quantity: 1 },
    { value: 20, quantity: 0 },
    { value: 10, quantity: 0 },
    { value: 5, quantity: 0 },
    { value: 2, quantity: 0 },
    { value: 1, quantity: 0 },
    { value: 0.5, quantity: 0 },
    { value: 0.20, quantity: 0 },
    { value: 0.10, quantity: 1 },
    { value: 0.05, quantity: 0 },
    { value: 0.02, quantity: 0 },
    { value: 0.01, quantity: 0 }
];

// Llamamos a la función
processPayment(price, payment);