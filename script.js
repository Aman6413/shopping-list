const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');
const clearBtn = document.getElementById('clear');
const itemFilter = document.getElementById('filter');
const formBtn = itemForm.querySelector('button');
let isEditMode = false;

function displayItems(){
    const itemFromStorage = getItemsFromStorage();

    itemFromStorage.forEach(item => {
        addItemToDOM(item);
    });

    checkUI();
}

function addItem(e){
    e.preventDefault();
 
    const newItem = itemInput.value;
    
    //validate input
    if(newItem === ''){
        alert('Please add item');
        return;
    }

    //Check for edit mode
    if(isEditMode){
        const itemToEdit = itemList.querySelector('.edit-mode');
        removeItemFromStorage(itemToEdit.textContent.substring(0, itemToEdit.textContent.length - 1));
        itemToEdit.remove();
        isEditMode = false;
    }else{
        if(checkIfItemExists(newItem)){
            alert('That item already exists!');
            return;
        }
    }

    addItemToDOM(newItem);

    addItemToStorage(newItem);

    checkUI();
}

function addItemToDOM(item){
    //create list item
    const li = document.createElement('li');
    li.innerText = item;
    
    const button = document.createElement('button');
    button.className = 'remove-item btn-link text-red';

    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-xmark';
    icon.innerText = 'X';

    button.appendChild(icon);
    li.appendChild(button);

    itemList.appendChild(li);
}

function addItemToStorage(item){
    const itemFromStorage = getItemsFromStorage();

    itemFromStorage.push(item);

    //Convert to JSON string and set to local storage.
    localStorage.setItem('items', JSON.stringify(itemFromStorage));
}

function getItemsFromStorage(){
    let itemFromStorage;

    if(localStorage.getItem('items') === null){
        itemFromStorage = [];
    }else{
        itemFromStorage = JSON.parse(localStorage.getItem('items'));
    }

    return itemFromStorage;
}

function onClickItem(e){
    if(e.target.parentElement.classList.contains('remove-item')){
        removeItem(e.target.parentElement.parentElement);
    }else{
        setItemToEdit(e.target);
    }   
}

function checkIfItemExists(item){
    const itemFromStorage = getItemsFromStorage();
    return itemFromStorage.includes(item);
}

function setItemToEdit(item){
    isEditMode = true;

    itemList
    .querySelectorAll('li')
    .forEach((i) => i.classList.remove('edit-mode'));
                  
    item.classList.add('edit-mode');
    formBtn.innerHTML = '<i class="fa-solid fa-pen"></i> Update item';
    formBtn.style.backgroundColor = '#228B22';
    itemInput.value = item.innerText.substring(0, item.innerText.length - 1);
}

function removeItem(item){
    if(confirm('Are you sure?')){
        //Remove item from DOM
        item.remove();

        //Remove item from storage
        removeItemFromStorage(item.textContent.substring(0, item.innerText.length - 1));

        checkUI();
    }
}

function removeItemFromStorage(itemText){
    let itemFromStorage = getItemsFromStorage();

    //Filter out item to be removed
    itemFromStorage = itemFromStorage.filter(i => i !== itemText);
    
    // Re-set to local storage
    localStorage.setItem('items', JSON.stringify(itemFromStorage));
}

function clearItems(){
    if(confirm('Are you sure?')){
        itemList.innerHTML = '';

        //Clear from storage
        localStorage.removeItem('items');
    }    

    checkUI();
}

function filterItems(e){
    const text = e.target.value.toLowerCase();
    const items = itemList.querySelectorAll('li');

    items.forEach((item) => {
        const itemName = item.textContent.toLowerCase();

        if(itemName.indexOf(text) != -1){
            item.style.display = 'flex';
        }else{
            item.style.display = 'none';
        }
    });
}

function checkUI(){
    itemInput.value = '';

    const items = itemList.querySelectorAll('li');
// Note: items is declared in function not in global to
// run checkUI every time we add the item.

    if(items.length === 0){
        clearBtn.style.display = 'none';
        itemFilter.style.display = 'none';
    }else{
        clearBtn.style.display = 'block';
        itemFilter.style.display = 'block';
    }

    formBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add item';
    formBtn.style.backgroundColor = '#333';

    isEditMode = false;
}

// Initialize app
function init(){
    //Event listeners
    itemForm.addEventListener('submit', addItem);
    itemList.addEventListener('click', onClickItem);
    clearBtn.addEventListener('click', clearItems);
    itemFilter.addEventListener('input', filterItems);
    document.addEventListener('DOMContentLoaded', displayItems);

    checkUI();// runs only when the page loads.
}

init();