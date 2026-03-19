const express = require("express")

const app = express()

app.use(express.json())

app.post("/book", (req,res)=>{

console.log(req.body)

res.send("Booking received")

})

app.listen(3000, ()=>{

console.log("Server running")

})