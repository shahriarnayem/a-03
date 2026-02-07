function newPrice(currentPrice, discount) {
    if (
        typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100
    ) {

        console.log('invalid');
        return "Invalid";
        
    }     

    let discountAmmount = (currentPrice * discount) / 100;
    let newPrice = currentPrice - discountAmmount;

    console.log(newPrice.toFixed(3));
    return newPrice.toFixed(3);

}

newPrice(1200, 20)
