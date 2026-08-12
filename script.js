//your JS code here. If required.
let data=document.getElementById("status");
let button=document.getElementById("enterBtn");

button.addEventListener("click",()=>{
	data.innerHTML=`<h1>${data.textContent}</h1>`
});