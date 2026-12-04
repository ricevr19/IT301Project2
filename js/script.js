// index const
const foodsearchBtn = document.getElementById('foodsearchBtn');
const reserveBtn = document.getElementById('reserveBtn');
const createdNum = document.getElementById('createdNum');
const rescuedNum = document.getElementById('rescuedNum');

let currcreatedNum = 0;
let currrescuedNum = 0;


// login const

// profile const

// search const 

// portal const


// index scripts here
function clickFoodSearch(event){
    window.location.href = 'search.html';
}

function clickReserve(event){
    window.location.href = 'faculty.html';
}

if (foodsearchBtn){
    foodsearchBtn.addEventListener('click', clickFoodSearch);
}
if (reserveBtn){
    reserveBtn.addEventListener('click', clickReserve);
}


// login scripts here

// profile scripts here

// search scripts here


