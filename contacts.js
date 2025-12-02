let contactDatabase = [
    {
        "id":1,
        "firstName": "John",
        "lastName": "Snow",
        "email": "johnsnow@gmail.com",
        "favorite": true,
        "priorty": 5
    },
    {
        "id": 2,
        "firstName": "Elizabeth",
        "lastName": "Tan",
        "email": "eliz@gmail.com",
        "favorite": false,
        "priorty": 1
    },
    {
        id: 3,
        firstName: "Tony",
        lastName: "Stark",
        email: "tonystark@gmail.com",
        favorite: true,
        priorty: 3
    }
]

// reusbale functionalities
function displayContactList() {
    for (let c of contactDatabase) {
        console.log(c.firstName, c.lastName, "(" + c.email + ")");
        console.log("Priority:", c.priorty, "Favorite:", c.favorite);
        console.log();
    }
}

function addNewContact(contactDatabase, fname, lname, email, favorite, priorty) {
    let newContact = {
        "id": Math.floor(Math.random() * 100000) + 1,
        "firstName": fname,
        "lastName": lname,
        "email": email,
        "favorite": favorite,
        "priorty": priorty
    }
    // add the new contact to the back of the array
    contactDatabase.push(newContact);
}

function deleteContactByEmail(contactDatabase, email) {

    // from the email address, find the index of the contact that we want to delete
    // use the linear search
    let wantedIndex = null;
    for (let i = 0; i < contactDatabase.length; i++) {
        let currentContact = contactDatabase[i];
        if (currentContact.email == email) {
            wantedIndex = i;
            break;
        }
    }

    contactDatabase.splice(wantedIndex, 1);

}

addNewContact(contactDatabase, "Mary", "Sue", "marysue@gmail.com", false, 3 );
displayContactList();