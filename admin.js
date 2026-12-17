// retrive data frm local storage
let aboutList = loadList("about");
let contactList = loadList("contacts");

function loadList(key) {
    try {
        let saved = JSON.parse(localStorage.getItem(key));
        return Array.isArray(saved) ? saved : [];
    } catch (e) {
        return [];
    }
}

function saveList(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
}

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}


// SWITCH BETWEEN ABOUT AND CONTACT
function showSection(section) {
    document.getElementById("aboutSection").style.display = section === "about" ? "block" : "none";
    document.getElementById("contactSection").style.display = section === "contact" ? "block" : "none";
    localStorage.setItem("adminSection", section);
}


// ADD ABOUT DETAIL
function addAbout() {

    let title = document.getElementById("aboutTitle").value.trim();
    let description = document.getElementById("aboutDescription").value.trim();

    if (title === "" || description === "") {
        alert("Please enter title and description");
        return;
    }

    aboutList.push({ title: title, description: description });
    saveList("about", aboutList);
    displayAbout();

    document.getElementById("aboutTitle").value = "";
    document.getElementById("aboutDescription").value = "";

    alert("About details saved successfully!");
}


// DISPLAY ABOUT DETAILS
function displayAbout() {

    let output = document.getElementById("aboutOutput");
    output.innerHTML = "";

    aboutList.forEach(function(item, index) {
        output.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(item.title)}</td>
                <td>${escapeHTML(item.description)}</td>
                <td><button onclick="deleteAbout(${index})">Delete</button></td>
            </tr>
        `;
    });
}


// DELETE ABOUT DETAIL
function deleteAbout(index) {

    if (confirm("Are you sure you want to delete this about detail?")) {
        aboutList.splice(index, 1);
        saveList("about", aboutList);
        displayAbout();
        alert("About detail deleted successfully!");
    }
}


// ADD CONTACT DETAIL
function addContact() {

    let name = document.getElementById("contactName").value.trim();
    let email = document.getElementById("contactEmail").value.trim();
    let phone = document.getElementById("contactPhone").value.trim();
    let address = document.getElementById("contactAddress").value.trim();

    if (name === "" || email === "" || phone === "" || address === "") {
        alert("Please enter all contact details");
        return;
    }

    if (!document.getElementById("contactEmail").checkValidity() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email");
        return;
    }

    let phoneDigits = phone.replace(/\D/g, "");
    if (!/^\+?[0-9()\-\s]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
        alert("Please enter a valid phone number");
        return;
    }

    contactList.push({ name: name, email: email, phone: phone, address: address });
    saveList("contacts", contactList);
    displayContacts();

    document.getElementById("contactName").value = "";
    document.getElementById("contactEmail").value = "";
    document.getElementById("contactPhone").value = "";
    document.getElementById("contactAddress").value = "";

    alert("Contact details saved successfully!");
}


// DISPLAY CONTACT DETAILS
function displayContacts() {

    let output = document.getElementById("contactOutput");
    output.innerHTML = "";

    contactList.forEach(function(item, index) {
        output.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(item.name)}</td>
                <td>${escapeHTML(item.email)}</td>
                <td>${escapeHTML(item.phone)}</td>
                <td>${escapeHTML(item.address)}</td>
                <td><button onclick="deleteContact(${index})">Delete</button></td>
            </tr>
        `;
    });
}


// DELETE CONTACT DETAIL
function deleteContact(index) {

    if (confirm("Are you sure you want to delete this contact?")) {
        contactList.splice(index, 1);
        saveList("contacts", contactList);
        displayContacts();
        alert("Contact deleted successfully!");
    }
}


// DISPLAY SAVED DATA WHEN PAGE LOADS
displayAbout();
displayContacts();
showSection(localStorage.getItem("adminSection") === "contact" ? "contact" : "about");
