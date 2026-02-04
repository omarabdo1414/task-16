// Gym Membership

let totalCost = 0;
let memShip = 350

let noOfMonths = prompt("Enter number of months for Gym Membership: ")

let discountSixMonths = memShip * 0.10;
let discountTwelveMonths = memShip * 0.15;

if (noOfMonths >= 6 && noOfMonths < 12) {
    totalCost = (memShip * noOfMonths) - (discountSixMonths * noOfMonths);
    console.log(totalCost);
} else if (noOfMonths >= 12) {
    totalCost = (memShip * noOfMonths) - (discountTwelveMonths * noOfMonths);
    console.log(totalCost);
}

let personalTrainer = confirm("Do you want to add Personal Trainer for additional Rs.200 per month?");

if (personalTrainer) {
    totalCost += 200;
}

console.log(`Cost after adding Personal Trainer (if selected): Rs.${totalCost}`);

let vat = totalCost * 0.14;
totalCost += vat;
console.log(`VAT (14%): Rs.${vat}`);

console.log(`Total cost for ${noOfMonths} months Gym Membership is: Rs.${totalCost}`);
