console.log("🍋", "🫑", "🍞", "🥩", "🥛", "🥣", "🦞", "🥪");

// add button 
const addBtn = document.querySelector("#add-btn");

// this function will update the list by adding items to the cart
const updateList = (event) => {
    const icon = event.target;
    icon.classList.toggle("in-cart");
    icon.classList.toggle("bi-bag");
    icon.classList.toggle("bi-bag-check");
}; // end of update list

// this function will remove the entire item dividion from the list
const removeItem = (event) => {
    const icon = event.target;
    icon.parentElemement.remove();
}

// listen for the click event
addBtn.addEventListener("click", ()=> {
    // get the info from the user
    const emojiSelect = document.querySelector("#department");
    const itemInput = document.querySelector("#item");

    const emoji = emojiSelect.value;
    const item = itemInput.value.trim();

    if(item) {
    //now lets build the component on the right side
    const itemDiv = buildItem(emoji, item);
    // add to page
    document.querySelector(".right").append(itemDiv);
} else {
    alert("please enter an item name");
}

    // clear the "form"
    itemInput.value = "";
    itemInput.focus();
    emojiSelect.vlaue = "🥣"; // the other option

}); // end of add button listener


function buildItem(emoji, item){
    // create the HTML elements
    const itemDiv = document.createElement("div");
    const emojiSpan = document.createElement("span");
    const itemSpan = document.createElement("span");
    const bagIcon = document.createElement("i");
    const trashIcon = document.createElement("i");

    itemDiv.className = "item";
    emojiSpan.className = "emoji";
    emojiSpan.innerText = emoji;
    itemSpan.className = "item-description";
    itemSpan.innerText = item;
    bagIcon.className = "bi bi-bag add-icon";
    bagIcon.addEventListener("click", updateList);
    trashIcon.className = "bi bi-trash delete-icon";
    trashIcon.addEventListener("click", removeItem);

    // now add all of the element to the div
    itemDiv.append(emojiSpan, itemSpan, bagIcon, trashIcon);

    return itemDiv; 

} // end of buildItem