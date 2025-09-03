var namee =document.getElementById('namee')
var email =document.getElementById('email')
var password =document.getElementById('password')
var p =document.getElementById('p')
var pp =document.getElementById('pp')
var em =document.getElementById('em')
var pas =document.getElementById('pas')

if(localStorage.getItem("users")!=null){
  var users=JSON.parse(localStorage.getItem("users"))
  dicplay() 
}
else{
  var users=[]
}
function insertUsers(){
    var found = 0;
    if (namee.value.length<3&&email.value.length<10&&password.value.length<7){
    pp.innerHTML=`Erorr`;
    p.innerHTML=``;
    }
    else{
        for (var i = 0; i < users.length; i++) {
        if (email.value === users[i].email ) {
            found = 1; 
        }
    }
    if(found<=0){
    var user ={
        namee : namee.value,
        email : email.value,
        password : password.value
    }
    users.push(user)
    localStorage.setItem("users",JSON.stringify(users))

    p.innerHTML=`sucsses`;
    pp.innerHTML=``;}
    else{
        pp.innerHTML=`email already exists`
    }

}
}
function cheak() {
    var found = false;
    if (em.value===``||pas.value===``){
        pp.innerHTML = "All inputs is required";
        return
    }
    for (var i = 0; i < users.length; i++) {
        if (em.value === users[i].email && pas.value === users[i].password) {
            localStorage.setItem("currentUser", JSON.stringify(users[i]));
            window.location.href = "wel.html"; 
            found = true;
            break; 
        }
    }
    if (!found) {
        pp.innerHTML = "incorrect email or password";
    }

}