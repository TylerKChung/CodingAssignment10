// script.js
// Random Quest Generator – Terminal Arena (No Functions + User Input)

// Initializes Variables
let loot = [];

const lootName = document.getElementById("lootName");
const lootValue = document.getElementById("lootValue");
const addLoot = document.getElementById("addLoot");
const lootTable = document.getElementById("lootTable");
const message = document.getElementById("message");


addLoot.addEventListener("click", function () {
    // Description: Adds loot to the loot array when the Add Loot button is pressed
    // Trigger: addLoot button clicked
    // Input: None
    // Output: Updates the webpage with the new loot and total

    // Initializes the name and value of the loot
    let name = lootName.value.trim();
    let value = Number(lootValue.value);
    
    // Input validation
    if (name === "") {
        message.innerHTML = "Please enter a valid name.";
    }
    else if (isNaN(value) || value <= 0) {
        message.innerHTML = "Please enter a valid number.";
    }
    // If valid input, adds the loot to the loot array
    else { 
        // Adds the new loot to the loot table
        loot.push({ name: name, value: value});

        // Resets the name, value, and message variables
        lootName.value = "";
        lootValue.value = "";
        message.innerHTML = "";

        // Updates the webpage with the new loot
        renderLoot();
    }
});

function renderLoot() {
    // Description: Updates the webpage with the new loot and the total value of the loot
    // Input: None
    // Output: Populates the lootTable with the data in the loot array

    // Initializes Variables
    let output = "";
    let total = 0;

    // Resets the table to rebuild it
    lootTable.innerHTML = "";

    // Loops for each piece of loot in loot, adding them to the output and adding the value to the total
    for(let i = 0; i < loot.length; i ++) {
        output += `<tr><td>${loot[i].name}</td><td>${loot[i].value}</td></tr>`;
        total += loot[i].value;
    }

    // Adds the total to the output
    output += `<tr><td>Total Value</td><td>${total}</td></tr>`;

    // Replaces the lootTable with the output data
    lootTable.innerHTML = output;
}


/* 
Debugging Reflection:
I set a breakpoint inside the addLoot click event handler at the line where the loot object is pushed into the array.
Before the push operation, the loot array did not contain the newly entered item, 
however, after stepping over that line, I observed that the loot array immediately updated with the new object.
This showed that the state changes occur at the moment the array is mutated.
I then observed that the interface did not update at the same moment as the state change.
Instead, the UI updated after the renderLoot() function was executed.
This demonstrated that state updates first, and the screen only updates when the DOM is explicitly re-rendered based on the updated state.
*/