// Simple Checkout
let price = +prompt("Enter the price of the item: ");
let quantity = +prompt("Enter the quantity of the item: ");

let totolPrice = price * quantity;

console.log("Initial total price: " + totolPrice);

let shipping = 60;

if (price * quantity >= 1000) {
    shipping = 0;
    console.log("You have qualified for free shipping!", totolPrice);
}

totolPrice += shipping;

let copon = prompt("Enter coupon code (if any): ");

if (copon === "DISCOUNT10") {
    totolPrice = totolPrice * 0.9;
    console.log("Coupon applied! You got a 10% discount.", totolPrice);
}

let vat = totolPrice * 0.14;
totolPrice += vat ;

console.log("Final total price after VAT and shipping: " + totolPrice);