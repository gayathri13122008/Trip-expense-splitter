import { auth, loadTrip } from "./firebase.js";

const historyList = document.getElementById("history-list");
let trip = null;
try {
    trip = await loadTrip();
} catch (error) {
    historyList.textContent = "Unable to load expenses: " + error.message;
    throw error;
}
if (trip){
    document.getElementById("history-trip-name").textContent =trip.name;
    const expenses=trip.expenses ||[];
    expenses.forEach(function(expense){
        const row=document.createElement("div");
        row.className="expense-row";
        row.textContent=expense.name+"|"+ (expense.amount/100).toFixed(2)+ "| Paid by"+ trip.members[expense.payer]+"|"+expense.category;
        historyList.appendChild(row);
    });
    if(expenses.length===0){
        historyList.textContent="No expenses recorded";
    }
    }else {
        historyList.textContent=auth.currentUser ? "Please create a trip first." : "Please sign in to view your expenses."
    }
