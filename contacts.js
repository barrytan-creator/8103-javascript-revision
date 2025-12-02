let contactDatabase = [
    {
        "firstName": "John",
        "lastName": "Snow",
        "email": "johnsnow@gmail.com",
        "favorite": true,
        "priorty": 5
    },
    {
        "firstName": "Elizabeth",
        "lastName": "Tan",
        "email": "eliz@gmail.com",
        "favorite": false,
        "priorty": 1
    },
    {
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
        "firstName": fname,
        "lastName": lname,
        "email": email,
        "favorite": favorite,
        "priorty": priorty
    }
    // add the new contact to the back of the array
    contactDatabase.push(newContact);

}

addNewContact(contactDatabase, "Mary", "Sue", "marysue@gmail.com", false, 3 );
displayContactList();