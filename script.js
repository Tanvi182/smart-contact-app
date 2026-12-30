
// ======================================
// 1. SELECT HTML ELEMENTS
// ======================================

const contactForm = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const contactCount = document.getElementById("contactCount");

const modalElement = document.getElementById("contactModal");
const contactModal = new bootstrap.Modal(modalElement);


// ======================================
// 2. CONTACT DATA
// ======================================

// Get contacts from LocalStorage
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];


// ======================================
// 3. SAVE DATA TO LOCALSTORAGE
// ======================================

function saveContacts() {

    localStorage.setItem("contacts", JSON.stringify(contacts));

}


// ======================================
// 4. DISPLAY CONTACTS
// ======================================

function displayContacts(data = contacts) {

    contactList.innerHTML = "";

    contactCount.textContent = `Total Contacts: ${contacts.length}`;

    if (data.length === 0) {

        contactList.innerHTML = `
            <div class="col-12">
                <div class="empty-message">
                    <h5>No Contacts Found</h5>
                    <p>Add a new contact to get started.</p>
                </div>
            </div>
        `;

        return;
    }

    data.forEach(function(contact) {

        const card = document.createElement("div");

        card.className = "col-md-6 col-lg-4";

        const cardContent = document.createElement("div");

        cardContent.className = "contact-card";

        // Create avatar
        const avatar = document.createElement("div");

        avatar.className = "avatar";

        avatar.textContent = contact.name.charAt(0).toUpperCase();

        // Contact information
        const name = document.createElement("h5");

        name.className = "contact-name mt-3";

        name.textContent = contact.name;

        const phone = document.createElement("p");

        phone.className = "contact-info mb-1";

        phone.textContent = "Phone: " + contact.phone;

        const email = document.createElement("p");

        email.className = "contact-info mb-1";

        email.textContent = "Email: " + (contact.email || "Not provided");

        const address = document.createElement("p");

        address.className = "contact-info mb-3";

        address.textContent = "Address: " + (contact.address || "Not provided");

        // Action buttons
        const actions = document.createElement("div");

        actions.className = "d-flex gap-2 align-items-center";

        const editButton = document.createElement("button");

        editButton.className = "btn btn-sm btn-warning";

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editContact(contact.id);
        });

        const deleteButton = document.createElement("button");

        deleteButton.className = "btn btn-sm btn-danger";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteContact(contact.id);
        });

        const favoriteButton = document.createElement("button");

        favoriteButton.className = "favorite-btn ms-auto";

        favoriteButton.textContent = contact.favorite ? "♥" : "♡";

        favoriteButton.setAttribute(
            "aria-label",
            contact.favorite ? "Remove from favourites" : "Add to favourites"
        );

        favoriteButton.addEventListener("click", function() {
            toggleFavorite(contact.id);
        });

        actions.append(editButton, deleteButton, favoriteButton);

        cardContent.append(
            avatar,
            name,
            phone,
            email,
            address,
            actions
        );

        card.appendChild(cardContent);

        contactList.appendChild(card);

    });

}


// ======================================
// 5. ADD CONTACT
// ======================================

function addContact(contactData) {

    const newContact = {

        id: Date.now().toString(),

        name: contactData.name,

        phone: contactData.phone,

        email: contactData.email,

        address: contactData.address,

        favorite: contactData.favorite

    };

    contacts.push(newContact);

    saveContacts();

    displayContacts();

}


// ======================================
// 6. EDIT CONTACT
// ======================================

function editContact(id) {

    const contact = contacts.find(function(item) {
        return item.id === id;
    });

    if (!contact) return;

    document.getElementById("contactId").value = contact.id;

    document.getElementById("name").value = contact.name;

    document.getElementById("phone").value = contact.phone;

    document.getElementById("email").value = contact.email;

    document.getElementById("address").value = contact.address;

    document.getElementById("favorite").checked = contact.favorite;

    document.getElementById("modalTitle").textContent = "Edit Contact";

    contactModal.show();

}


// ======================================
// 7. DELETE CONTACT
// ======================================

function deleteContact(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this contact?"
    );

    if (!confirmDelete) return;

    contacts = contacts.filter(function(contact) {
        return contact.id !== id;
    });

    saveContacts();

    displayContacts();

}


// ======================================
// 8. TOGGLE FAVOURITE
// ======================================

function toggleFavorite(id) {

    const contact = contacts.find(function(item) {
        return item.id === id;
    });

    if (!contact) return;

    contact.favorite = !contact.favorite;

    saveContacts();

    searchAndFilter();

}


// ======================================
// 9. SEARCH AND FILTER CONTACTS
// ======================================

function searchAndFilter() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filterValue = filterSelect.value;

    let filteredContacts = contacts.filter(function(contact) {

        return (
            contact.name.toLowerCase().includes(searchValue) ||
            contact.phone.includes(searchValue) ||
            contact.email.toLowerCase().includes(searchValue)
        );

    });

    if (filterValue === "favorite") {

        filteredContacts = filteredContacts.filter(function(contact) {
            return contact.favorite;
        });

    }

    displayContacts(filteredContacts);

}


// ======================================
// 10. FORM SUBMISSION
// ======================================

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("contactId").value;

    const contactData = {

        name: document.getElementById("name").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        email: document.getElementById("email").value.trim(),

        address: document.getElementById("address").value.trim(),

        favorite: document.getElementById("favorite").checked

    };

    if (!/^[0-9]{10}$/.test(contactData.phone)) {

        alert("Please enter a valid 10-digit phone number.");

        return;

    }

    // Update existing contact
    if (id) {

        const contact = contacts.find(function(item) {
            return item.id === id;
        });

        if (!contact) return;

        Object.assign(contact, contactData);

    }

    // Create new contact
    else {

        addContact(contactData);

    }

    saveContacts();

    contactForm.reset();

    document.getElementById("contactId").value = "";

    document.getElementById("modalTitle").textContent = "Add Contact";

    contactModal.hide();

    searchAndFilter();

});


// ======================================
// 11. OPEN ADD CONTACT MODAL
// ======================================

addBtn.addEventListener("click", function() {

    contactForm.reset();

    document.getElementById("contactId").value = "";

    document.getElementById("modalTitle").textContent = "Add Contact";

    contactModal.show();

});


// ======================================
// 12. SEARCH AND FILTER EVENTS
// ======================================

searchInput.addEventListener("input", searchAndFilter);

filterSelect.addEventListener("change", searchAndFilter);


// ======================================
// 13. INITIAL DISPLAY
// ======================================

displayContacts();
