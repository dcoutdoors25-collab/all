function calculatePrice(subtotal, serviceCount, planType){

let discount = 0

if(serviceCount==2) discount=.10
if(serviceCount==3) discount=.18
if(serviceCount==4) discount=.25
if(serviceCount>=5) discount=.35

let bundleSavings = subtotal * discount

let total = subtotal - bundleSavings

let subSavings = 0

if(planType==="subscription"){

subSavings = total * .10
total -= subSavings

}

return {
subtotal,
bundleSavings,
subSavings,
total
}

}