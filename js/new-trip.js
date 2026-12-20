const addMember=document.getEementById("add-member");
const memberList=document.getEementById("member-list");
addMember.addEventListener("click",function(){
    const input=document.createElement("input");
    input.type='text';
    input.className="member-name";
    input.placeholder="Enter member name";
    input.required=true;
    memberList.appendChild(input);
    input.focus();
});