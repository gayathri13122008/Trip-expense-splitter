import { requireUser, loadTrip, saveExpense } from "./firebase.js";

const user = await requireUser();
let trip = null;
if (user) {
    try {
        trip = await loadTrip();
    } catch (error) {
        document.querySelector(".trip-form-card").textContent = "Unable to load trip: " + error.message;
        throw error;
    }
}

if (!user) {
    document.getElementById("expense-form").inert = true;
} else if (!trip || trip.members.length === 0) {
    alert("Please create a trip first");
    window.location.href="../pages/new-trip.htm";
}else{
    const payer=document.getElementById("payer");
    trip.members.forEach(function(member,index)
    {
        const option=document.createElement("option");
        option.value=index;
        option.textContent=member;
        payer.appendChild(option);
    }
);
const splitMembers = document.getElementById("split-members");
trip.members.forEach(function(member,index){
    const label=document.createElement("label");
    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.value=index;
    checkbox.checked=true;
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(member));
    splitMembers.appendChild(label);
});
const expenseForm=document.getElementById("expense-form");
expenseForm.addEventListener("submit",async function(event){
    event.preventDefault();
    const amount= Number(document.getElementById("amount").value);
    const gst=Number(document.getElementById("gst").value);
    const basePaisa = Math.round(amount*100);
    const totalPaisa=basePaisa+Math.round(basePaisa*gst/100)
    const selected=Array.from(
        document.querySelectorAll("#split-members input:checked" )
    ).map(input=>Number(input.value));
    if (selected.length===0){
        alert("Select at least one member");
        return;
    }
    const count=selected.length;
    const share= Math.floor(totalPaisa/count);
    const remainder=totalPaisa% count;
    const shares = trip.members.map(()=>0);
    selected.forEach(function(memberIndex,index){
        shares[memberIndex]=share+(index<remainder?1:0);
    });

    

    const expense={
        id: crypto.randomUUID(),
        name:document.getElementById("expense-name").value,
        amount:totalPaisa,
        payer: Number(payer.value),
        category: document.getElementById("category").value,
        shares:shares
    };
    if (!expense.name.trim() || !Number.isSafeInteger(totalPaisa) || totalPaisa <= 0) {
        alert("Enter a valid expense name and amount.");
        return;
    }
    const button = expenseForm.querySelector("[type=submit]");
    button.disabled = true;
    try {
        if (await saveExpense(trip, expense)) window.location.href = "../trialledger/index.htm";
    } catch (error) {
        alert("Could not save expense: " + error.message);
        button.disabled = false;
    }
});
expenseForm.querySelector("[type=submit]").disabled = false;
}
