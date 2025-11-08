// const fruits = ["Apple", "Orrange", "Banana"];

// const list=document.getElementById("fruit-list");

// for (const fruit of fruits){
//     const li = document.createElement("li");
//         li.textContent = fruit;
//         list.appendChild(li);
// }

const fruits = ["Apple", "Banana", "Cherry"];
for(let i=0; i< fruits.length; i++){
    console.log(fruits[i]);
}

const colors = ["red", "green", "blue"];
    const output = document.querySelector("#output");

    for (const color of colors) {
      output.textContent += color + " ";
    }