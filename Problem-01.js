// Problem 1 start

function newPrice(currentPrice, discount) {
    if (
        typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100
    ) {
        return "Invalid";   
    }     

    let discountAmmount = (currentPrice * discount) / 100;
    let newPrice = currentPrice - discountAmmount;
    return newPrice.toFixed(3);
}

// Problem 1 end