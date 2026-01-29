// Login validation (dummy example)
document.getElementById('loginForm')?.addEventListener('submit', function(e){
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorMsg = document.getElementById('errorMsg');

    if(username === "user" && password === "1234"){ // Example credentials
        alert("Login Successful!");
        // Redirect or further logic
    } else {
        errorMsg.textContent = "Invalid username or password!";
    }
});

// Forget password validation
document.getElementById('forgetForm')?.addEventListener('submit', function(e){
    e.preventDefault();
    const password = document.getElementById('newPassword').value.trim();
    const confirm = document.getElementById('confirmPassword').value.trim();
    const errorMsg = document.getElementById('errorMsg');

    if(password === confirm){
        alert("Password Changed Successfully!");
        window.location.href = "index.html"; // Redirect to login page
    } else {
        errorMsg.textContent = "Passwords do not match!";
    }
});
