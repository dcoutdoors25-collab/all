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

let homeSize = Number(document.getElementById("homeSize").value)
let lotSize = Number(document.getElementById("lotSize").value)
let planType = document.getElementById("planType").value

let checked = document.querySelectorAll("input[type=checkbox]:checked")

let subtotal = 0

checked.forEach(item=>{

subtotal += Number(item.value)

})

subtotal = subtotal * homeSize * lotSize

let result = calculatePrice(subtotal, checked.length, planType)

document.getElementById("summary").innerHTML =

`
Subtotal: $${result.subtotal.toFixed(2)} <br>
Bundle Savings: $${result.bundleSavings.toFixed(2)} <br>
Subscription Savings: $${result.subSavings.toFixed(2)} <br>
<strong>Total: $${result.total.toFixed(2)}</strong>
`

}

loadServices()