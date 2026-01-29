function validate() {

    // clear errors
    document.getElementById("fnameError").innerHTML = "";
    document.getElementById("lnameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";
    document.getElementById("skillError").innerHTML = "";
    document.getElementById("cityError").innerHTML = "";

    // get values
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();
    let gender = document.querySelector('input[name="gen"]:checked');
    let skills = document.querySelectorAll('input[name="skills"]:checked');
    let city = document.getElementById("city").value;

    // validation
    if (fname === "") {
        document.getElementById("fnameError").innerHTML = "First name is required";
        return false;
    }

    if (lname === "") {
        document.getElementById("lnameError").innerHTML = "Last name is required";
        return false;
    }

    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email is required";
        return false;
    }

    if (pass === "") {
        document.getElementById("passError").innerHTML = "Password is required";
        return false;
    }

    if (!gender) {
        document.getElementById("genderError").innerHTML = "Select gender";
        return false;
    }

    if (skills.length === 0) {
        document.getElementById("skillError").innerHTML = "Select at least one skill";
        return false;
    }

    if (city === "") {
        document.getElementById("cityError").innerHTML = "Select city";
        return false;
    }

    alert("Form submitted successfully ✅");
    return true;
}
