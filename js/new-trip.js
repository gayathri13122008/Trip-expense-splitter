import { requireUser, saveTrip } from "./firebase.js";

const user = await requireUser();
if (!user) document.getElementById("trip-form").inert = true;

const addMember=document.getElementById("add-member");
const memberList=document.getElementById("member-list");
addMember.addEventListener("click",function(){
    const input=document.createElement("input");
    input.type='text';
    input.className="member-name";
    input.placeholder="Enter member name";
    input.required=true;
    memberList.appendChild(input);
    input.focus();
});
const tripForm=document.getElementById("trip-form")
tripForm.addEventListener("submit",async function (event){
    event.preventDefault();
    const trip={
        name: document.getElementById("trip-name").value,
        destination: document.getElementById("destination").value,
        startDate: document.getElementById("start-date").value,
        endDate: document.getElementById("end-date").value,
        members:[]
    };
    if (trip.endDate<trip.startDate){
        alert("End date must be after or equal to the start date");

        return;
    }
    const members=document.querySelectorAll(".member-name");
    members.forEach(function(member){
        trip.members.push(member.value.trim());
    });
    if (!trip.name.trim() || !trip.destination.trim() || trip.members.some(member => !member)) {
        alert("Enter the trip name, destination and every member's name.");
        return;
    }
    if (new Set(trip.members.map(member => member.toLowerCase())).size !== trip.members.length) {
        alert("Use a distinct name for each member.");
        return;
    }
    const button = tripForm.querySelector("[type=submit]");
    button.disabled = true;
    try {
        if (await saveTrip(trip)) window.location.href = "../trialledger/index.htm";
    } catch (error) {
        alert("Could not save trip: " + error.message);
        button.disabled = false;
    }

});
if (user) {
    addMember.disabled = false;
    tripForm.querySelector("[type=submit]").disabled = false;
}
