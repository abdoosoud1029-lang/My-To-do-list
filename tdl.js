function add() {
let d=document.getElementById("result"); r=document.getElementById("ll");
let li=document.createElement("li");
li.innerHTML=r.value;
d.appendChild(li);
let ic=document.createElement("button"); li.appendChild(ic);  ic.style.backgroundColor="orange";  ic.style.color="white";  ic.style.borderRadius="5px";  ic.style.height="25px";  ic.style.width="50px";  ic.style.border="2px solid #ccc";  ic.style.padding="5px";  ic.style.marginLeft="10px";
ic.onclick= function () {
    li.style.textDecoration="line-through";ic.textContent="Done"; 
}

}

