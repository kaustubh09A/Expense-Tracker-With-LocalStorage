/*
======================================
Expense Tracker Project

Features:
1. Add Transaction
2. Delete Transaction
3. Total Income
4. Total Expense
5. Current Balance
6. Local Storage
7. Responsive UI

======================================
*/


// Array to store transactions

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];


// Function to Add Transaction

function addTransaction() {

    let description =
    document.getElementById("description").value;

    let amount =
    Number(document.getElementById("amount").value);

    let type =
    document.getElementById("type").value;


    // Validation

    if(description === "" || amount <= 0){

        alert("Please enter valid details.");
        return;

    }


    // Transaction Object

    let transaction = {

        id: Date.now(),
        description: description,
        amount: amount,
        type: type

    };


    // Add to Array

    transactions.push(transaction);


    // Save Data

    saveData();

    displayTransactions();

    updateSummary();


    // Clear Inputs

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

}



// Display Transactions

function displayTransactions(){

    let transactionList =
    document.getElementById("transactionList");

    transactionList.innerHTML = "";


    transactions.forEach(transaction => {

        transactionList.innerHTML += `

        <div class="transaction">

            <div>

                <h3>${transaction.description}</h3>

                <p>${transaction.type.toUpperCase()}</p>

            </div>

            <div>

                <h3>₹${transaction.amount}</h3>

            </div>

            <button
            class="delete-btn"
            onclick="deleteTransaction(${transaction.id})">

            Delete

            </button>

        </div>

        `;

    });

}



// Update Summary Cards

function updateSummary(){

    let income = 0;
    let expense = 0;


    transactions.forEach(transaction => {

        if(transaction.type === "income"){

            income += transaction.amount;

        }

        else{

            expense += transaction.amount;

        }

    });


    let balance = income - expense;


    document.getElementById("income").innerText =
    `₹${income}`;

    document.getElementById("expense").innerText =
    `₹${expense}`;

    document.getElementById("balance").innerText =
    `₹${balance}`;

}



// Delete Transaction

function deleteTransaction(id){

    transactions =
    transactions.filter(
        transaction => transaction.id !== id
    );

    saveData();

    displayTransactions();

    updateSummary();

}



// Save Data to Local Storage

function saveData(){

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}



// Load Existing Data

displayTransactions();

updateSummary();