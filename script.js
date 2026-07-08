const search=document.getElementById("search");

search.addEventListener("keyup",function(){

let filter=search.value.toUpperCase();

let cards=document.querySelectorAll(".card");

cards.forEach(function(card){

let text=card.innerText.toUpperCase();

if(text.indexOf(filter)>-1){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

function filterRecipe(category){

let cards=document.querySelectorAll(".card");

cards.forEach(function(card){

if(category=="all"){

card.style.display="block";

}

else{

if(card.classList.contains(category))

card.style.display="block";

else

card.style.display="none";

}

});

}

function addComment(){

let name=document.getElementById("name").value;

let message=document.getElementById("message").value;

if(name==""||message==""){

alert("Please Fill All Fields");

return;

}

let div=document.createElement("div");

div.className="comment";

div.innerHTML="<b>"+name+"</b><br>"+message;

document.getElementById("commentList").appendChild(div);

document.getElementById("name").value="";

document.getElementById("message").value="";

}