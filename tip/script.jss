function calculateTip() {
    let bill = document.getElementById("billAmount").value;
    let service = document.getElementById("serviceQuality").value;
    let people = document.getElementById("peopleCount").value;

    if (bill === "" || people === "" || people <= 0) {
        alert("Please enter valid values");
        return;
    }

    let tip = bill * service;
    let total = Number(bill) + tip;
    let perPerson = total / people;

    document.getElementById("tipAmount").innerText =
        "Tip Amount: $" + tip.toFixed(2);

    document.getElementById("totalPerPerson").innerText =
        "Total per Person: $" + perPerson.toFixed(2);
}
