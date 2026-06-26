const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");


const app=express();

app.use(express.json());
app.use(cors());


mongoose.connect(
"mongodb://127.0.0.1:27017/employeeDB"
);



const Employee=mongoose.model(
"Employee",
{
name:String,
email:String,
position:String
}
);


// CREATE

app.post("/add",async(req,res)=>{

let emp=new Employee(req.body);

await emp.save();

res.send("Employee Added");

});



// READ

app.get("/employees",async(req,res)=>{

let data=await Employee.find();

res.json(data);

});



// UPDATE

app.put("/update/:id",
async(req,res)=>{


await Employee.findByIdAndUpdate(
req.params.id,
req.body
);


res.send("Updated");

});



// DELETE

app.delete("/delete/:id",
async(req,res)=>{


await Employee.findByIdAndDelete(
req.params.id
);


res.send("Deleted");


});



app.listen(5000,()=>{
console.log("Server Running");
});