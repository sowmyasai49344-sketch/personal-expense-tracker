
const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");

// Load saved expenses from browser storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Save expenses in browser storage
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display all expenses
function displayExpenses() {
    expenseList.innerHTML = "";

    let total = 0;

    if (expenses.length === 0) {
        expenseList.innerHTML =
            '<p class="empty-message">No expenses added yet.</p>';
    }

    expenses.forEach(function(expense, index) {
        total += expense.amount;

        const expenseItem = document.createElement("div");
        expenseItem.className = "expense-item";

        const details = document.createElement("div");
        details.className = "expense-details";

        const name = document.createElement("h3");
        name.textContent = expense.name;

        const category = document.createElement("p");
        category.textContent = expense.category;

        details.appendChild(name);
        details.appendChild(category);

        const rightSide = document.createElement("div");
        rightSide.className = "expense-right";

        const amount = document.createElement("span");
        amount.className = "expense-amount";
        amount.textContent = "₹" + expense.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteExpense(index);
        });

        rightSide.appendChild(amount);
        rightSide.appendChild(deleteButton);

        expenseItem.appendChild(details);
        expenseItem.appendChild(rightSide);

        expenseList.appendChild(expenseItem);
    });

    totalAmount.textContent = "₹" + total.toFixed(2);
}

// Add a new expense
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;

    if (name === "" || !Number.isFinite(amount) || amount <= 0 || category === "") {
        alert("Please enter valid expense details.");
        return;
    }

    const newExpense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(newExpense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();

    alert("Expense added successfully!");
});

// Delete an expense
function deleteExpense(index) {
    expenses.splice(index, 1);

    saveExpenses();
    displayExpenses();
}

// Show saved expenses when the page opens
displayExpenses();
