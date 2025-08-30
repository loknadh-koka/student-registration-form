document.getElementById("regForm").addEventListener("submit", function (event) {
  let name = document.getElementById("fname").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let dob = document.getElementById("dob").value;
  let phone = document.getElementById("phone").value.trim();
  let course = document.getElementById("course").value;

  let errors = [];

  if (name === "") errors.push("Name is required.");
  if (!email.includes("@")) errors.push("Valid email is required.");
  if (password.length < 6) errors.push("Password must be at least 6 characters.");
  if (dob === "") errors.push("Date of birth is required.");
  if (!/^[0-9]{10}$/.test(phone)) errors.push("Phone must be 10 digits.");
  if (course === "") errors.push("Please select a course.");

  if (errors.length > 0) {
    event.preventDefault();
    alert(errors.join("\n"));
  }
});
