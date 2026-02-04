// Electricity Bill 
let kWCost = 0.75;

let numberOfkWs = +prompt("Enter number of kWs used: ");

let totalCost;

if (numberOfkWs > 100) {
    let basicCost = 0.75 * 100;
    totalCost = basicCost;
    console.log("Total cost of electricity bill is: " + totalCost);
    let newNumberOfKWs = numberOfkWs - 100;
    let newCost = 1.2 * newNumberOfKWs;
    console.log("New number of kWs: " + newNumberOfKWs);
    console.log("Since your bill exceeded $100, the new total cost is: " + newCost);
    totalCost = totalCost + newCost;
    console.log("Your final total cost is: " + totalCost);
}

let serviceFee = 5;
let serive = confirm("Do you want to include a service fee of 5?");

if (serive) {
    totalCost = totalCost + serviceFee;
    console.log("Your total cost including service fee is: " + totalCost);
}

let vat = 0.14* totalCost;
console.log("The VAT on your total cost is: " + vat);

totalCost = totalCost + vat;
console.log("Your final total cost including VAT is: " + totalCost);