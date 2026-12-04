// alert("Hello Js");
var users=[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },

    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curId=0;

function toggleUser(){
    curId=(curId+1)%users.length; // userlength=2;
    var userImage=document.getElementById("user-image");
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    
    userImage.src=users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var userImage=document.getElementById("user-image");
            var userName=document.getElementById("user-name");
            var userGender=document.getElementById("user-gender");

            userImage.src=data.results[0].picture.large;
            userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
            userGender.innerHTML=data.results[0].gender;
        })
        .catch(function(err){
            console.log("Error: "+err);
        })              
}

function MyrandomUser(){
    fetch("/api/users/randomuser")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var userImage=document.getElementById("user-image");
            var userName=document.getElementById("user-name");
            var userGender=document.getElementById("user-gender");

            userImage.src=data.image;
            userName.innerHTML=data.name;
            userGender.innerHTML=data.gender;
        })
         .catch(function(err){
            console.log("Error: "+err);
        }) 
}