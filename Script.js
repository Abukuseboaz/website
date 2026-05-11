function validateName() {
    const nameInput = document.getElementById("name");
    const nameError = document.getElementById("nameError");
    const nameValue = nameInput.value.trim();

    console.log("validate name"+nameValue);

    if (nameValue === "") {
        nameError.textContent = "Name is required.";
        return false;
    } else {
        nameError.textContent = "";
        return true;
    }
}

function greetUser() {
    if (validateName()) {
        const name = document.getElementById("name").value;
        const age = document.getElementById("age").value;

        console.log("Name: " +name);
        console.log("Age: " +age);

        alert("Hello " + name + "! You are " + age + " years old.");
    }
}