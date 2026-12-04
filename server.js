const express= require('express'); //importing express module
const app=express(); // creating an express instant
const port =process.env.PORT || 3000; // setting up the port number
app.use(express.json()); // to parse the incoming request body as json
app.use(express.static("frontend")); 

var users=[
    {
        "id":1,
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "id":2,
        "name":"jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var nextId=3;

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id===id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users",function(req,res){
    return res.status(200).json(users);
})

app.get("/api/users/randomuser",function(req,res){
    if(users.length===0){
        return res.status(404).json({
            "mesage":"No user found"
        })
    }
    var randomIdex=Math.floor(Math.random()*users.length);
    return res.json(users[randomIdex]);
})

app.get("/api/users/:id", function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index===-1){
        return res.status(404).json({
            "message":'user not found with id '+ id
        })
    }
    return res.status(200).json(users[index]);
})

app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"name and gender are mandatory fields"
        });
    }
    var newUser={
        "id":nextId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"user created successfully",
        "createdUser":newUser
    });  
})
app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index===-1){
        return res.status(404).json({
            "message":"User Id not found with id "+id
        })
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }   
    if(req.body.image){
        users[index].image=req.body.image;
    }
    return res.status(200).json({
        "message":"user updated successfully",
        "updatedUser":users[index]
    })
}) 
app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index===-1){
        return res.status(404).json({
            "message":"User not found with id "+id
        })
    }
    users.splice(index, 1);
    return res.status(200).json({
        "message":"user deleted successfully"
    })
})

app.listen(port, function(){
    console.log("Server is running on : http://localhost:"+port);
})
