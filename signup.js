const form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.querySelector("#Name").value.trim();
    const userName = document.querySelector("#UserName").value.trim();
    const password = document.querySelector("#password").value.trim();
    const confirmPassword = document.querySelector("#Conf-password").value.trim();
    const country = document.querySelector("#country").value.trim();
    const state = document.querySelector("#state").value.trim();
    const city = document.querySelector("#city").value.trim();
    const place = document.querySelector("#place").value.trim();

    if(name === ""){
        alert("Please enter name");
        return;
    }

    if(userName === ""){
        alert("Please enter user name");
        return;
    }

    if(password === ""){
        alert("Please enter password");
        return;
    }

    if(confirmPassword === ""){
        alert("Please enter confirm password");
        return;
    }

    if(password !== confirmPassword){
        alert("Password and Confirm Password do not match");
        return;
    }

    if(country === "" || state === "" || city === "" || place === ""){
        alert("Please fill address details");
        return;
    }

    alert("Sign Up Successful");

    window.location.href = "login.html";
});


