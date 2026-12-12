//PART 3 NOTES: DUE TO HOW IS FIRESTORE DEPENDENT, I DECIDED TO INCLUDE JS FUNCTIONALITY THAT CAN HANDLE MINIMAL PLACEHOLDER OR NO DATABASE INFO. WHAT NEEDS TO BE DONE FOR PART 4:
// - UPDATE COUNTERS 
// - SYNC FOOD SEARCH TO RESERVATION TABLE
// - HIDE FACULTY PORTAL FROM STUDENT ACCOUNTS
// - SECURITY & AUTH
// - LOW OPTIONAL PRIORITY: PROFILE

// index const
const foodsearchBtn = document.getElementById('foodsearchBtn');
const reserveBtn = document.getElementById('reserveBtn');
const createdNum = document.getElementById('createdNum');
const rescuedNum = document.getElementById('rescuedNum');

let currcreatedNum = 0;
let currrescuedNum = 0;


// login const
const email = document.getElementById('email');
const password = document.getElementById('password');
const log = document.getElementById('log');
const message = document.getElementById('message');

// profile const

// search const 
const listingsBox = document.getElementById('listingsBox');

// portal const
const dropButton = document.querySelector('.dropButton');
const menuDrop = document.getElementById('menuDrop');
const searchInput = document.getElementById('search');
const publishButton = document.getElementById('publishButton');
const eventNameInput = document.getElementById('event-name'); // Fixed ID to match HTML (-hyphen)
const dateInput = document.getElementById('date');
const timeInput = document.getElementById('time');
const reserveTable = document.getElementById('reservetable');


// index scripts here
function clickFoodSearch(event) {
    window.location.href = 'search.html';
}

function clickReserve(event) {
    window.location.href = 'faculty.html';
}

if (foodsearchBtn) {
    foodsearchBtn.addEventListener('click', clickFoodSearch);
}
if (reserveBtn) {
    reserveBtn.addEventListener('click', clickReserve);
}


// login scripts here
log.addEventListener('click', async () => {
    try {
        const cred = await auth.signInWithEmailAndPassword(
            email.value.trim(), password.value);
        const uid = cred.user.uid;
        console.log(cred);

        const userDoc = await db.collection("users").doc(uid).get();
        const role = userDoc.data().role;
        if (role === "faculty") {
            window.location.href = "faculty.html";
        } else {
            window.location.href = "search.html";
        }
    } catch (error) {
        message.textContent = "Login failed. Check your details.";
    }
})

// profile scripts here

// search scripts here

// portal scripts here
function toggleDropdown(event) {
    menuDrop.classList.toggle('show');
}

function filterFunction(event) {
    let filter, buttons, i;
    filter = searchInput.value.toUpperCase(); // Fixed ariaValueMax typo to .value
    buttons = menuDrop.getElementsByTagName('button');
    for (i = 0; i < buttons.length; i++) {
        let txtValue = buttons[i].textContent || buttons[i].innerText;
        if (txtValue.toUpperCase().indexOf(filter) > -1) {
            buttons[i].style.display = '';
        } else {
            buttons[i].style.display = 'none';
        }
    }
}

function publishListing(event) {
    const eventName = eventNameInput.value.trim();
    const eventDate = dateInput.value;
    const eventTime = timeInput.value;

    if (!eventName) {
        alert('Please enter an event name.');
        return;
    }

    const dateTimeDisplay = (eventDate && eventTime) ? `${eventDate} (${eventTime})` : 'TBD';
    const randomCode = Math.floor(1000 + Math.random() * 9000);

    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td>${eventName}</td>
        <td>${dateTimeDisplay}</td>
        <td>Active</td>
        <td>faculty@example.com</td>
        <td>#${randomCode}</td>
        <td><button type="button" class="delete-btn">Remove</button></td>
    `;

    reserveTable.appendChild(newRow);

    const deleteBtn = newRow.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', function () {
        newRow.remove();
    });
}

if (dropButton) {
    dropButton.addEventListener('click', toggleDropdown);
}

if (searchInput) {
    searchInput.addEventListener('keyup', filterFunction);
}

if (publishButton) {
    publishButton.addEventListener('click', publishListing);
}
