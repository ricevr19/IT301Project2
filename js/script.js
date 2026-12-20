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
const dropButton = document.querySelector(".dropButton");
const menuDrop = document.getElementById("menuDrop");
const searchInput = document.getElementById("search");
const publishButton = document.getElementById("publishButton");
const eventNameInput = document.getElementById("event-name");
const roomInput = document.getElementById("location");
const roomNumInput = document.getElementById("roomnum");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const reserveTable = document.getElementById("reservetable");

let selectedMenuItem = "";

// login scripts here
const firebaseConfig = {

    apiKey: "AIzaSyBAo9He7buy_k9pTaTybAzncIeR0B7thkg",

    authDomain: "p2p-project-90b07.firebaseapp.com",

    projectId: "p2p-project-90b07",

    storageBucket: "p2p-project-90b07.firebasestorage.app",

    messagingSenderId: "727612253865",

    appId: "1:727612253865:web:39a35d86137ef0efbaebb8"

};


// Connect to Firebase
firebase.initializeApp(firebaseConfig);

// Connect to Firestore
const db = firebase.firestore();
const auth = firebase.auth();

async function handleLogin() {
    if (typeof auth === "undefined" || typeof db === "undefined") return;

    try {
        const cred = await auth.signInWithEmailAndPassword(email.value.trim(), password.value);
        const userDoc = await db.collection("users").doc(cred.user.uid).get();
        const role = userDoc.exists ? userDoc.data().role : "student";
        window.location.href = role === "faculty" ? "faculty.html" : "search.html";
    } catch (error) {
        if (message) message.textContent = "Login failed. Check your email and password.";
    }
}

if (log) {
    log.addEventListener("click", handleLogin);
}

// index scripts here
function handleAuthState(user) {
    if (typeof db === "undefined") return;

    const facultyLink = document.querySelector('a[href="faculty.html"]');
    const facultySection = reserveBtn ? reserveBtn.closest("section") : null;
    const loginLink = document.getElementById("login");
    const onFacultyPage = window.location.pathname.endsWith("faculty.html");

    function applyRoleUI(role) {
        const isFaculty = role === "faculty";
        if (!isFaculty) {
            if (facultyLink) facultyLink.parentElement.style.display = "none";
            if (facultySection) facultySection.style.display = "none";
            if (onFacultyPage) window.location.href = "search.html";
        } else {
            if (facultyLink) facultyLink.parentElement.style.display = "";
            if (facultySection) facultySection.style.display = "";
        }
    }

    if (user) {
        if (loginLink) loginLink.textContent = "Log Out";
        db.collection("users").doc(user.uid).get().then((doc) => {
            const role = doc.exists ? doc.data().role : "student";
            applyRoleUI(role);
        });
    } else {
        applyRoleUI("guest");
        if (onFacultyPage) window.location.href = "login.html";
    }
}

function updateIndexCounters(snap) {
    let total = 0;
    let claimed = 0;

    snap.forEach((doc) => {
        total++;
        if (doc.data().status === "claimed") claimed++;
    });

    if (createdNum) {
        createdNum.textContent = total;
    }
    if (rescuedNum) {
        rescuedNum.textContent = claimed;
    }
}

if ((createdNum || rescuedNum) && typeof db !== "undefined") {
    db.collection("reservation").onSnapshot(updateIndexCounters);
}

function clickFoodSearch() {
    window.location.href = "search.html";
}

function clickReserve() {
    window.location.href = "faculty.html";
}

if (typeof auth !== "undefined") {
    auth.onAuthStateChanged(handleAuthState);
}

if (foodsearchBtn) {
    foodsearchBtn.addEventListener("click", clickFoodSearch);
}
if (reserveBtn) {
    reserveBtn.addEventListener("click", clickReserve);
}


// profile scripts here

// search scripts here
function renderSearchListings(snap) {
    if (!listingsBox) return;

    listingsBox.innerHTML = "<h2>Available Reservations</h2>";
    snap.forEach((doc) => {
        const r = doc.data();
        const when = r.date && r.date.toDate ? r.date.toDate().toLocaleString() : "TBD";
        const card = document.createElement("article");
        card.className = "reserve-card";

        card.innerHTML = `
            <h2>${r.name || "Event"}</h2>
            <strong>Location:</strong> ${r.room || ""} ${r.roomnum || ""}<br>
            <strong>When:</strong> ${when}<br>
            <strong>Menu Item:</strong> ${r.menuItem || "See pickup"}<br>
            <button type="button" class="reserve-meal-btn">Reserve Meal</button>
        `;

        const reserveMealBtn = card.querySelector(".reserve-meal-btn");
        reserveMealBtn.addEventListener("click", async function () {
            await db.collection("reservation").doc(doc.id).update({ status: "claimed" });
            alert(`Reserved! Pickup code: #${r.pickupcode}`);
        });

        listingsBox.appendChild(card);
    });
}

if (listingsBox && typeof db !== "undefined") {
    db.collection("reservation")
        .where("status", "==", "active")
        .onSnapshot(renderSearchListings);
}

// portal scripts here
function toggleDropdown() {
    menuDrop.classList.toggle("show");
}

function filterFunction() {
    const filter = searchInput.value.toUpperCase();
    const buttons = menuDrop.getElementsByTagName("button");

    for (let i = 0; i < buttons.length; i++) {
        const txtValue = buttons[i].textContent || buttons[i].innerText;
        buttons[i].style.display = txtValue.toUpperCase().indexOf(filter) > -1 ? "" : "none";
    }
}

function loadMenuItems(snap) {
    if (snap.empty || !menuDrop) return;

    menuDrop.querySelectorAll("button").forEach((btn) => btn.remove());
    snap.forEach((doc) => {
        const item = doc.data();
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = item.name;
        btn.addEventListener("click", function () {
            selectedMenuItem = item.name;
            if (dropButton) dropButton.textContent = `${item.name} ▼`;
            menuDrop.classList.remove("show");
        });
        menuDrop.appendChild(btn);
    });
}

async function publishListing() {
    if (typeof db === "undefined") return;

    const name = eventNameInput.value.trim();
    if (!name) {
        alert("Please enter an event name.");
        return;
    }

    const code = Math.random().toString(36).substring(2, 8);
    const dateObj = dateInput.value
        ? new Date(`${dateInput.value}T${timeInput.value || "12:00"}`)
        : new Date();

    await db.collection("reservation").add({
        name,
        room: roomInput ? roomInput.value.trim() : "",
        roomnum: roomNumInput ? Number(roomNumInput.value) || 0 : 0,
        date: firebase.firestore.Timestamp.fromDate(dateObj),
        menuItem: selectedMenuItem,
        pickupcode: code,
        status: "active",
        email: typeof auth !== "undefined" && auth.currentUser ? auth.currentUser.email : "faculty@jmu.edu"
    });

    eventNameInput.value = "";
}

function renderReservationTable(snap) {
    if (!reserveTable) return;

    reserveTable.innerHTML = "";
    snap.forEach((doc) => {
        const r = doc.data();
        const when = r.date && r.date.toDate ? r.date.toDate().toLocaleString() : "TBD";
        const newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>${r.name || ""}</td>
            <td>${when}</td>
            <td>${r.status || "active"}</td>
            <td>${r.email || ""}</td>
            <td>#${r.pickupcode || ""}</td>
            <td><button type="button" class="delete-btn">Remove</button></td>
        `;

        const deleteBtn = newRow.querySelector(".delete-btn");
        deleteBtn.addEventListener("click", function () {
            db.collection("reservation").doc(doc.id).delete();
        });

        reserveTable.appendChild(newRow);
    });
}

if (typeof db !== "undefined") {
    if (menuDrop) db.collection("menuItems").get().then(loadMenuItems);
    if (reserveTable) db.collection("reservation").onSnapshot(renderReservationTable);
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
