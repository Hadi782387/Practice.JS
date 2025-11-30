// mouse events in js
// 1. mouseover in.js
let abcd = document.querySelector("#abcd");
abcd.addEventListener("mouseover",function(e){
 abcd.style.backgroundColor = "red"; // Change background color on mouse over
});

// 2. Add mouseout event to revert the background color
abcd.addEventListener("mouseout",function(e){
abcd.style.backgroundColor="blue";
});

    // 3.mousemove in js
let abcde = document.querySelector("#abcd");
window.addEventListener("mousemove", function(e) {
abcd.style.left=e.clientX+"px";
abcd.style.top=e.clientY+"px";
});