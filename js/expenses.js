const trip=JSON.parse(localStorage.getItem("currentTrip"));
const historyList=document.getElementById("history-list");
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
        historyList.textContent="Please create a trip first"
    }
