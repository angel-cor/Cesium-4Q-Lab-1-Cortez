function validateForm() {
    let student = document.forms["checkout-form"]["name"].value;
    document.forms["checkout-form"]["name"].value = student.trim();

    if (student.trim() === "") {
        alert("Name is required!");
        return false;
    }

    return true;
}