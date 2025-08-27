// INITIAL CASH REGISTER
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
    { value: 0.2, quantity: 0 },
    { value: 0.1, quantity: 1 },
    { value: 0.05, quantity: 2 },
    { value: 0.02, quantity: 3 },
    { value: 0.01, quantity: 1 }
];

// HELPER FUNCTION: TOTAL
function totalMoney(array) {
    return array.reduce((acc, elem) => acc + elem.value * elem.quantity, 0);
}

// FUNCTION TO SHOW CASH TOTAL
function showCashTotal(array) {
    const total = totalMoney(array).toFixed(2);
    console.log("Total in cash register: €" + total);
}

// MAIN FUNCTION: PROCESS PAYMENT
function processPayment(price, payment) {
    console.log("=== START SALE ===");
    console.log("Price of product: €" + price.toFixed(2));
    console.log("Cash before sale:");
    console.table(cash);
    showCashTotal(cash);

    const amountPaid = totalMoney(payment);
    console.log("Customer payment:");
    console.table(payment);
    console.log("Total given by customer: €" + amountPaid.toFixed(2));

    let difference = +(amountPaid - price).toFixed(2);

    if (difference < 0) {
        console.log(`Missing €${Math.abs(difference).toFixed(2)} to complete the payment.`);
        return;
    }

    // Add payment to temporary cash
    let tempCash = cash.map((e, i) => ({
        value: e.value,
        quantity: e.quantity + payment[i].quantity
    }));

    if (difference === 0) {
        cash = tempCash;
        console.log("Exact payment. No change needed.");
        console.log("Cash after sale:");
        console.table(cash);
        showCashTotal(cash);
        return;
    }

    // Calculate change
    let change = difference;
    let changeBreakdown = tempCash.map(e => ({ value: e.value, quantity: 0 }));

    for (let i = 0; i < tempCash.length; i++) {
        if (change >= tempCash[i].value && tempCash[i].quantity > 0) {
            let needed = Math.floor(change / tempCash[i].value);
            let use = Math.min(needed, tempCash[i].quantity);

            change = +(change - use * tempCash[i].value).toFixed(2);

            tempCash[i].quantity -= use;
            changeBreakdown[i].quantity += use;
        }
    }

    if (change > 0) {
        console.log("Unable to give exact change.");
        return;
    }

    // Update cash register
    cash = tempCash;

    console.log("Change to return: €" + difference.toFixed(2));
    console.log("Change breakdown:");
    console.table(changeBreakdown.filter(e => e.quantity > 0));
    console.log("Cash after sale:");
    console.table(cash);
    showCashTotal(cash);

    console.log("=== SALE COMPLETED ===");
}

// EXAMPLE PAYMENT
const price = 124.73;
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
    { value: 0.2, quantity: 0 },
    { value: 0.1, quantity: 1 },
    { value: 0.05, quantity: 0 },
    { value: 0.02, quantity: 0 },
    { value: 0.01, quantity: 0 }
];

// RUN PAYMENT
processPayment(price, payment);
