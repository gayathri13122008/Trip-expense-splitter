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
tripForm.addEventListener("submit",function (event){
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
    localStorage.setItem("currentTrip",JSON.stringify(trip));
    window.location.href="../trialledger/index.htm"

});
