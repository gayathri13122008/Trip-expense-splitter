document.querySelectorAll(".nav-links").forEach(function (link) {
    link.addEventListener("click", function () {
        document.getElementById("nav-toggle").checked = false;
    });
});

const savedTrip=localStorage.getItem("currentTrip");
if (savedTrip)
{
    const trip=JSON.parse(savedTrip);
    document.getElementById("trip-name").textContent=trip.name;
    document.getElementById("trip-location").textContent=trip.destination;
    document.getElementById("traveller-count").textContent=trip.members.length + "Travellers";
    document.getElementById("participant-count").textContent=trip.members.length;

    const expenses = trip.expenses || [];
    const paid=trip.members.map(()=>0);
    const shares=trip.members.map(()=>0);
    let totalSpend = 0;
    expenses.forEach(function(expense){
        totalSpend+=expense.amount;
        paid[expense.payer]+=expense.amount;
        expense.shares.forEach(function(share,index){
            shares[index]+=share;
        });
    });
        function formatMoney(paisa){
            return "Rs" + (paisa/100).toFixed(2);
        }
        
        document.getElementById("total-spend").textContent=formatMoney(totalSpend);
        document.getElementById("expense-count").textContent=expenses.length;
        const balanceList=document.getElementById("balance-list");
        balanceList.replaceChildren();
        let remainingBalance=0;
        trip.members.forEach(function(member,index){
            const net=paid[index]-shares[index];
            if (net>0){
                remainingBalance+=net;
            }
            const row=balanceList.insertRow();
            row.insertCell().textContent=member;
            row.insertCell().textContent=formatMoney(paid[index]);
            row.insertCell().textContent=formatMoney(shares[index]);
            row.insertCell().textContent=formatMoney(net);
    });
        document.getElementById("remaining-balance").textContent=formatMoney(remainingBalance);  
        const expenseList=document.getElementById("expense-list");
        if(expenses.length>0){
            expenseList.replaceChildren();
            expenses.slice(-5).reverse().forEach(function(expense){
                const row=document.createElement("div");
                row.className="expense-row";
                row.textContent=
                expense.name+"|"+
                formatMoney(expense.amount)+"| Paid by"+
                trip.members[expense.payer];
            expenseList.appendChild(row);            
             
        });
   }
   const balances=paid.map(function(amount,index)
{
    return amount-shares[index];

});
const settlementList=document.getElementById("settlement-list")
settlementList.replaceChildren();
while(true){
    const debtor=balances.indexOf(Math.min(...balances));
    const creditor=balances.indexOf(Math.max(...balances));
    if (balances[debtor]>=0|| balances[creditor]<=0){
        break;
    }
    const amount=Math.min(
        -balances[debtor],
        balances[creditor]
    );
    const row=document.createElement("p");
    row.textContent=
    trip.members[debtor]+"->"+ trip.members[creditor]+ ":" + formatMoney(amount);
    settlementList.appendChild(row);
    balances[debtor]+=amount;
    balances[creditor]-=amount;
}
if (settlementList.children.length===0){
    settlementList.textContent="Everyone is settled:"
}
}
