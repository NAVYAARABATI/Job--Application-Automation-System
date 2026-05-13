let jobList=[];
let applied=0;

function saveProfile(){
document.getElementById("status").innerText="Profile Saved";
}

function searchJobs(){

let role=document.getElementById("role").value;

jobList=[
{company:"Infosys",role:role,location:"USA"},
{company:"Capgemini",role:role,location:"Remote"},
{company:"Randstad",role:role,location:"New York"}
];

let table=document.getElementById("jobs");

table.innerHTML="<tr><th>Company</th><th>Role</th><th>Location</th><th>Status</th></tr>";

jobList.forEach(j=>{
let row=table.insertRow();
row.insertCell(0).innerText=j.company;
row.insertCell(1).innerText=j.role;
row.insertCell(2).innerText=j.location;
row.insertCell(3).innerText="Ready";
});
}

function applyJobs(){

let progress=document.getElementById("progress");

progress.innerText="Creating account...";

setTimeout(()=>{
progress.innerText="Uploading resume...";
},1000);

setTimeout(()=>{
progress.innerText="Submitting applications...";
},2000);

setTimeout(()=>{
progress.innerText="Email sent successfully";
applied=jobList.length;
document.getElementById("total").innerText=applied;
document.getElementById("success").innerText=applied;
},3000);

}