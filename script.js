let buttons = document.querySelectorAll(".title");

buttons.forEach(function(btn){
btn.addEventListener("click", function(){

let content = this.nextElementSibling;

if(content.style.display === "block"){
content.style.display = "none";
}
else{
content.style.display = "block";
}

});

});