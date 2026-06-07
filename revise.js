var input = document.querySelector("input")
var data = [
    {name: "lufffy", src: "https://images.unsplash.com/photo-1719463814255-a7ee39b3630a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9uZSUyMHBpZWNlJTIwYW5pbWV8ZW58MHx8MHx8fDA%3D"},
    {name: "lannister", src: "https://images.unsplash.com/photo-1618306842557-a2515acf2112?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBvdHJhaXQlMjBtYW58ZW58MHx8MHx8fDA%3D"},
    {name: "lana", src: "https://images.unsplash.com/photo-1681097561932-36d0df02b379?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBvdHJhaXQlMjBtYW58ZW58MHx8MHx8fDA%3D"},
    {name: "kaido", src: "https://images.unsplash.com/photo-1592547097938-7942b22df3db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG9uZSUyMHBpZWNlJTIwYW5pbWV8ZW58MHx8MHx8fDA%3D"},
    {name: "senior", src: "https://media.istockphoto.com/id/1277971635/photo/portrait-of-a-smiling-man-of-indian-ethnicity.webp?a=1&b=1&s=612x612&w=0&k=20&c=WDut88fKkZMl0aqIC7s7GmZuvnv4xN9xsqdhXtYqpqE="},
]
var pers ="";
data.forEach(function(elem){
    pers +=`<div class="person">
    <div class="img">
    <img src="${elem.src}" alt="">
    </div>
    <h4>${elem.name}</h4>
    </div>`;
    
})
document.querySelector(".people").innerHTML = pers;

input.addEventListener("input",function(){
  var matching = data.filter(function(e){
   return e.name.startsWith(input.value)
  })  

  var newuser ="";
matching.forEach(function(elem){
    newuser +=`<div class="person">
    <div class="img">
    <img src="${elem.src}" alt="">
    </div>
    <h4>${elem.name}</h4>
    </div>`;
    
})
document.querySelector(".people").innerHTML = newuser;
})