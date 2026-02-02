let expenses = [];
function addExpense() {
let name = document.getElementById("name").value;
let amount = parseFloat(document.getElementById("amount").value);
let category = document.getElementById("category").value;
if (name === "" || isNaN(amount)) {
alert("Enter valid details");
return;
}
let exp = { id: Date.now(), name, amount, category };
expenses.push(exp);
document.getElementById("name").value = "";
document.getElementById("amount").value = "";
showExpenses();
updateTotal();
}
function showExpenses() {
let list = document.getElementById("list");
list.innerHTML = "";
expenses.forEach(e => {
let li = document.createElement("li");
li.innerHTML = `${e.name} - ${e.category} - ₹${e.amount}
<button onclick="removeExpense(${e.id})">Delete</button>`;
list.appendChild(li);
});
}
function removeExpense(id) {
expenses = expenses.filter(e => e.id !== id);
showExpenses();
updateTotal();
}
function updateTotal() {
let total = expenses.reduce((sum, e) => sum + e.amount, 0);
document.getElementById("total").innerText = total;
}