const dates = document.getElementById("dates")
const monthYear = document.getElementById("monthYear")

const modal = document.getElementById("modal")
const eventInput = document.getElementById("eventInput")

let selectedDate = null

let current = new Date()

function render(){

dates.innerHTML=""

let year = current.getFullYear()
let month = current.getMonth()

let firstDay = new Date(year,month,1).getDay()
let lastDay = new Date(year,month+1,0).getDate()

monthYear.innerText =
current.toLocaleString("default",{month:"long"})+" "+year

for(let i=0;i<firstDay;i++){

dates.appendChild(document.createElement("div"))

}

for(let i=1;i<=lastDay;i++){

let day=document.createElement("div")

day.classList.add("day")

day.innerText=i

let key = year+"-"+month+"-"+i

if(localStorage.getItem(key)){
day.classList.add("event")
}

day.onclick=()=>{

selectedDate=key
modal.style.display="flex"

}

dates.appendChild(day)

}

}

document.getElementById("prev").onclick=()=>{

current.setMonth(current.getMonth()-1)

render()

}

document.getElementById("next").onclick=()=>{

current.setMonth(current.getMonth()+1)

render()

}

document.getElementById("saveEvent").onclick=()=>{

if(eventInput.value!=""){

localStorage.setItem(selectedDate,eventInput.value)

}

modal.style.display="none"

eventInput.value=""

render()

}

window.onclick=(e)=>{

if(e.target==modal){

modal.style.display="none"

}

}

document.getElementById("themeToggle").onclick=()=>{

document.body.classList.toggle("dark")

}

render()