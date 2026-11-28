// Expense Tracker Application

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// HTML Elements
const transactionForm = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");

// Format currency
function formatMoney(amount) {
    return "Rs. " + amount.toFixed(2);
}

// Update Dashboard
function updateDashboard() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

    });

    const balance = totalIncome - totalExpense;

    balanceDisplay.textContent = formatMoney(balance);
    incomeDisplay.textContent = formatMoney(totalIncome);
    expenseDisplay.textContent = formatMoney(totalExpense);

    saveTransactions();
}

// Save transactions
function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

// Display Transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {

        const emptyMessage = document.createElement("li");
        emptyMessage.textContent = "No transactions yet. Add your first transaction!";
        transactionList.appendChild(emptyMessage);

        return;
    }

    transactions.forEach(transaction => {

        const li = document.createElement("li");

        const description = document.createElement("span");
        description.textContent = transaction.description;

        const amount = document.createElement("span");

        amount.textContent =
            (transaction.type === "income" ? "+ " : "- ") +
            formatMoney(transaction.amount);

        amount.className =
            transaction.type === "income"
                ? "income-text"
                : "expense-text";

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {

            deleteTransaction(transaction.id);

        });

        li.appendChild(description);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);

    });

}

// Add Transaction
transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {

        alert("Please enter a valid description and amount.");

        return;
    }

    const transaction = {

        id: Date.now(),

        description: description,

        amount: amount,

        type: type

    };

    transactions.push(transaction);

    updateDashboard();

    displayTransactions();

    transactionForm.reset();

});

// Delete Transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    updateDashboard();

    displayTransactions();

}

// Initial Application Setup
updateDashboard();

displayTransactions();