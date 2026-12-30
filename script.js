let expenses = [];

const expenseForm = document.getElementById('expenseForm');
const titleInput = document.getElementById('title');
const categoryInput = document.getElementById('category');
const amountInput = document.getElementById('amount');

expenseForm.addEventListener('submit', function(event) {

    event.preventDefault();

    let newExpense = {
        id: Date.now(),
        title: titleInput.value,
        category: categoryInput.value,
        amount: Number(amountInput.value)
    };

    expenses.push(newExpense);

    console.log(expenses);

});