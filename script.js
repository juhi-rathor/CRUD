// API to fetch students data(GET OR READ)
const getData = fetch("https://jsonplaceholder.typicode.com/users")

// Console statement for debugging purposes
// console.log(data);

// Promise Handlers 
.then((res) => {    
     return res.json()
    // console.log(res.json()); using this would still return a promise so it will be resolved using another then
})

.then((res) => {
    console.log(res);
    for (let entries of res) {
        document.getElementById("entries").innerHTML += `
        <tr>
            <td>${entries.id}</td> 
            <td>${entries.name}</td>
            <td>${entries.username}</td>
            <td>${entries.email}</td>
            <td class="button-container">
                <button type="button" id="edit" onclick="editData(${entries.id})">Edit</button>
                <button type="button" id="delete" onclick="deleteData(${entries.id})">Delete</button>
            </td>
        </tr>    
        `
    }
})
.catch((err) => {
    console.log(err);
})

// API to create students (POST OR CREATE)

const addData = () => {
    let id = document.getElementById("id").value
    let name = document.getElementById("name").value
    let username = document.getElementById("username").value
    let email = document.getElementById("email").value

    fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST", 
        body: JSON.stringify({
            name: name, 
            username: username,
            email: email
        }),
        headers: {
            "Content-Type": "application/json"
        },
    })
    .then((res) => {
        // console.log(res.json());
        return res.json()
    })
    .then((res) => {
        console.log(res.id);
        console.log(res.name);
        console.log(res.email);
        console.log(res.username);
        console.log(`New user created with ID number ${res.id}, name ${name}, email ${email}, username ${username}`);
    })
    .catch((err) => {
        console.log(err);        
    })
    document.getElementById("name").value = ""
    document.getElementById("username").value = ""
    document.getElementById("email").value = ""
}   

// API to get single student data for editing
const editData = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((res) => {
        return res.json()
    })
    .then((res) => {
        // console.log(res) will print the data of all the fields if we click on the edit button against that entry
        document.getElementById("id").value = res.id
        document.getElementById("name").value = res.name
        document.getElementById("username").value = res.username
        document.getElementById("email").value = res.email
        document.getElementById("create").innerHTML = "Update"
    })
}

// API to delete students data(PUT OR UPDATE)
const updateData = () => {
    let id = document.getElementById("id").value
    let name = document.getElementById("name").value
    let username = document.getElementById("username").value
    let email = document.getElementById("email").value
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "PUT", 
        body: JSON.stringify({
            name: name, 
            email: email, 
            username: username
        }),
        headers: {
          "Content-Type": "application/json",
        },
    })
    .then((res) => {
        return res.json()
    })
    .then((res) => {
        console.log(res);

        console.log('Data has been updated');
    })
    .catch((err) => {
        console.log(err);
    })
    document.getElementById("name").value = ""
    document.getElementById("username").value = ""
    document.getElementById("email").value = ""
    document.getElementById("create").innerHTML = "Create"
}


// API to delete students data(DELETE OR DELETE)
const deleteData = (id) => {

    // console.log the entire fetch statement will give you promise to resolve which you'll have to resolve it using then handler
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "DELETE"
    })
    .then((res) => {
        return res.json();
    })
    .then((res) => {
        console.log(res);
        console.log(`The deleted id is ${id}`);
    })
    .catch((err) => {
        console.log(err);
    })
}


