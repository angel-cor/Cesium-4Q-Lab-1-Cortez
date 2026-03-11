const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let name = PARAMS.get("name");
    document.getElementById("greetings").innerText = `Hello, ${name}!`;

    let quantity1 = PARAMS.get("quantity1");

    let quantity2 = PARAMS.get("quantity2");

    let totalCost = ((10)*quantity1) + ((25)*quantity2);
     document.getElementById("totalCost").innerText = `The total cost of your purchase is ${totalCost}.`;

    let payment = PARAMS.get("payment");

    let change = payment - totalCost;

    if(change < 0) {
         document.getElementById("change").innerText = `Your payment is not enough for the total cost.`;
    }
    
    else {
         document.getElementById("change").innerText = `Your change is ${change}. Thank you for shopping!`;
    }
}