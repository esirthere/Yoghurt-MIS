function showSection(sectionId){

let sections = document.querySelectorAll(".section");

sections.forEach(section=>{
section.classList.remove("active");
});

document.getElementById(sectionId).classList.add("active");

}

let batches = 0;

document.getElementById("batchForm").addEventListener("submit",function(e){

e.preventDefault();

let milk = document.getElementById("milkUsed").value;
let output = document.getElementById("outputCups").value;

batches++;

document.getElementById("batchTotal").innerText = batches;
document.getElementById("dailyOutput").innerText = output + " Cups";

alert("Production batch recorded successfully");

});