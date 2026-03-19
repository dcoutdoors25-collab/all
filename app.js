function loadServices(){

const list = document.getElementById("serviceList")

services.forEach(service=>{

list.innerHTML += `

<label>

<input type="checkbox" value="${service.price}">

${service.name} ($${service.price})

</label><br>

`

})

}

function calculate(){

let home = Number(document.getElementById("homeSize").value)

let lot = Number(document.getElementById("lotSize").value)

let plan = document.getElementById("planType").value

let checked = document.querySelectorAll("input[type=checkbox]:checked")

let subtotal = 0

checked.forEach(item=>{

subtotal += Number(item.value)

})

subtotal = subtotal * home * lot

let count = checked.length

let discount = 0

if(count==2) discount=.10
if(count==3) discount=.18
if(count==4) discount=.25
if(count>=5) discount=.35

let bundleSavings = subtotal * discount

let total = subtotal - bundleSavings

let subSavings = 0

if(plan==="sub"){

subSavings = total * .10

total -= subSavings

}

document.getElementById("summary").innerHTML =

`
<h2>Your Plan</h2>

Subtotal: $${subtotal.toFixed(2)} <br>

Bundle Savings: $${bundleSavings.toFixed(2)} <br>

Subscription Savings: $${subSavings.toFixed(2)} <br>

<strong>Total: $${total.toFixed(2)}</strong>

`

}

loadServices()