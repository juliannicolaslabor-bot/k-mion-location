const whatsapp="33600000000"
let vehicle="3m3"
let vehicleLabel="3m³"
let priceDay=80

function setActiveCard(v){
  document.querySelectorAll('.card').forEach(card=>card.classList.remove('active'))
  const target=[...document.querySelectorAll('.card')].find(c=>c.getAttribute('onclick').includes("'" + v + "'"))
  if(target) target.classList.add('active')
}

function selectTruck(v,p,img,label){
vehicle=v
vehicleLabel=label
priceDay=p
document.getElementById("vehicle").value=v
document.getElementById("selected-title").innerText=label
document.getElementById("selected-badge").innerText=label
document.getElementById("selected-image").src=img
setActiveCard(v)
updatePrice()
document.getElementById("booking").scrollIntoView({behavior:"smooth"})
}

function calcDays(){
let s=document.getElementById("startDate").value
let e=document.getElementById("endDate").value
let st=document.getElementById("startTime").value || "00:00"
let et=document.getElementById("endTime").value || "00:00"
if(!s||!e)return 1
let d=(new Date(e+"T"+et)-new Date(s+"T"+st))/(1000*60*60*24)
return Math.max(1,Math.ceil(d))
}

function updatePrice(){
let days=calcDays()
document.getElementById("price").innerText=(days*priceDay)+"€"
document.getElementById("priceDetails").innerText=(days===1?"Base 1 jour":days+" jours")+" • "+priceDay+"€ / jour"
}

function sendWhats(){
let name=document.getElementById("name").value
let phone=document.getElementById("phone").value
let startDate=document.getElementById("startDate").value
let startTime=document.getElementById("startTime").value
let endDate=document.getElementById("endDate").value
let endTime=document.getElementById("endTime").value
let notes=document.getElementById("notes").value

let msg=`Bonjour je souhaite louer un camion K-MION
Vehicule: ${vehicleLabel}
Nom: ${name}
Telephone: ${phone}
Date du départ: ${startDate}
Heure du départ: ${startTime}
Date du retour: ${endDate}
Heure du retour: ${endTime}
Prix estime: ${document.getElementById("price").innerText}
${notes ? "Informations: "+notes : ""}`

window.open("https://wa.me/"+whatsapp+"?text="+encodeURIComponent(msg))
}
