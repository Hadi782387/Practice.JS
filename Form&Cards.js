// let main = document.querySelector("#main");
// let inputs = document.querySelectorAll("input");
// let form = document.querySelector("form")

// form.addEventListener("submit", function(e){
// e.preventDefault(); // Prevents the default form submission behavior.
// let card = document.createElement("div")
// card.classList.add("card");
// let profile= document.createElement("div")
// profile.classListadd("profile")

// let img = document.createElement("img")
// img.setAttribute("src",inputs[0].value);

// let h3 = document.createElement("h3");
// h3.textContent=inputs[1].value;

// let h5 = document.createElement("h5");
// h5.textContent=inputs[2].value;

// let p = document.createElement("p");
// p.textContent=inputs[3].valu;
//  profile.appendChild(img);
//   card.append(profile);
//   card.append(h3);
//   card.append(h5);
//   card.append(p);
//   main.append(card);
// });

let main = document.querySelector("#main");
let inputs = document.querySelectorAll("input");
let form = document.querySelector("form");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // Form submit hone se rokta hai

  let card = document.createElement("div");
  card.classList.add("card"); // Card ke liye class

  let profile = document.createElement("div");
  profile.classList.add("profile"); // Profile ke liye class

  let img = document.createElement("img");
  img.setAttribute("src", inputs[0].value); // Pehle input se image url

  let h3 = document.createElement("h3");
  h3.textContent = inputs[1].value; // Dusre input se naam

  let h5 = document.createElement("h5");
  h5.textContent = inputs[2].value; // Teesre input se kuch aur

  let p = document.createElement("p");
  p.textContent = inputs[3].value; // Chauthe input se description

  profile.appendChild(img);
  card.append(profile);
  card.append(h3);
  card.append(h5);
  card.append(p);
  main.append(card);
  inputs.forEach(function(inp) {
    if (inp.type !== "submit") {
      inp.value = ""; // Input fields ko clear karta hai
    }
  });
});