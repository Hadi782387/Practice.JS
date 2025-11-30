// The following code creates an <h1> element, sets its text, and styles it, then adds it to the top of the body.
let h1=document.createElement("h1")
h1.removeAttribute() // This line is incorrect, as removeAttribute() needs an attribute name.
h1.textContent="mai mumbai se aaya hu" // Sets the text of the h1.
document.body.prepend(h1) // Adds the h1 at the beginning of the body.
h1.style.backgroundColor="green" // Sets background color to green.
h1.style.padding="120px" // Adds padding.
h1.style.backgroundColor="red" // Changes background color to red (overwrites green).

// The following code selects an existing <h1> and adds a click event to change its color to red.


let h1 = document.querySelector("h1")
h1.addEventListener("click",function(){
  h1.style.color="red" // Changes text color to red on click.
})

// The following code selects a <p> element and adds a double-click event to change its color to blue.


let p = document.querySelector("p")
p.addEventListener("dblclick",function(){
  p.style.color="blue" // Changes text color to blue on double-click.
})

// The following code adds an input event listener to an <input> element.
// Whenever the user types, it logs the new character (if not null).

let input = document.querySelector("input").addEventListener("input",function(e){
  if(e.data != null){
    console.log(e.data) // Logs the character entered by the user.
  }
})

The following code listens for changes on a <select> element.
When the selection changes, it updates the text of an element with id="device".
let sel = document.querySelector("select")
let device =document.querySelector("#device")
sel.addEventListener("change",function(dets){
    device.textContent= ` ${dets.target.value} Device Selected `; // Shows which device was selected.
})