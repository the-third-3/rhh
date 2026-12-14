
/* =================================
   RALICHA CHURCH AUTHENTICATION
   Front-end demonstration only
================================= */


/* Get HTML elements */

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginSwitch = document.getElementById("loginSwitch");
const registerSwitch = document.getElementById("registerSwitch");

const goRegister = document.getElementById("goRegister");
const goLogin = document.getElementById("goLogin");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

const forgotPassword = document.getElementById("forgotPassword");

const roleButtons = document.querySelectorAll(".role-btn");
const loginRoleInput = document.getElementById("loginRole");
const loginSubtitle = document.getElementById("loginSubtitle");
const loginRegisterPrompt = document.getElementById("loginRegisterPrompt");

const STORAGE_KEY = "ralichaDemoAccount";

const DEMO_ADMIN_ACCOUNT = {
    name: "Administrator",
    email: "admin@ralichachurch.org",
    password: "Admin@1234",
    role: "admin"
};


/* Display current year */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* Switch between User and Admin login */

function setLoginRole(role) {
    const selectedRole = role === "admin" ? "admin" : "user";

    if (loginRoleInput) {
        loginRoleInput.value = selectedRole;
    }

    roleButtons.forEach(function (button) {
        const isActive = button.dataset.role === selectedRole;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    if (loginSubtitle) {
        loginSubtitle.textContent =
            selectedRole === "admin"
                ? "Sign in with your administrator credentials."
                : "Sign in to continue to your account.";
    }

    if (loginRegisterPrompt) {
        loginRegisterPrompt.classList.toggle("hidden", selectedRole === "admin");
    }

    clearMessages();
}

roleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        setLoginRole(button.dataset.role);
    });
});


/* Switch between login and registration */

function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginSwitch.classList.add("active");
    registerSwitch.classList.remove("active");

    clearMessages();
}


function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerSwitch.classList.add("active");
    loginSwitch.classList.remove("active");

    clearMessages();
}


loginSwitch.addEventListener("click", showLogin);
registerSwitch.addEventListener("click", showRegister);

goRegister.addEventListener("click", function () {
    setLoginRole("user");
    showRegister();
});
goLogin.addEventListener("click", showLogin);


/* Clear form messages */

function clearMessages() {
    loginMessage.textContent = "";
    registerMessage.textContent = "";

    loginMessage.className = "form-message";
    registerMessage.className = "form-message";
}


/* Display a message */

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `form-message ${type}`;
}


/* Password show/hide buttons */

const passwordToggles =
    document.querySelectorAll(".password-toggle");

passwordToggles.forEach(function (button) {

    button.addEventListener("click", function () {

        const targetId = button.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (!passwordInput) {
            return;
        }

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "Hide";
            button.setAttribute("aria-label", "Hide password");
        } else {
            passwordInput.type = "password";
            button.textContent = "Show";
            button.setAttribute("aria-label", "Show password");
        }

    });

});


/* Read the demo account from localStorage */

function getDemoAccount() {
    const savedAccount = localStorage.getItem(STORAGE_KEY);

    if (!savedAccount) {
        return null;
    }

    try {
        return JSON.parse(savedAccount);
    } catch (error) {
        console.error("Could not read demo account:", error);
        return null;
    }
}


/* Register a demo user account */

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    clearMessages();

    const name = document
        .getElementById("registerName")
        .value
        .trim();

    const email = document
        .getElementById("registerEmail")
        .value
        .trim()
        .toLowerCase();

    const password = document
        .getElementById("registerPassword")
        .value;

    const confirmPassword = document
        .getElementById("confirmPassword")
        .value;


    /* Validate name */

    if (name.length < 2) {
        showMessage(
            registerMessage,
            "Please enter your full name.",
            "error"
        );

        return;
    }


    /* Validate password length */

    if (password.length < 8) {
        showMessage(
            registerMessage,
            "Your password must contain at least 8 characters.",
            "error"
        );

        return;
    }


    /* Check password confirmation */

    if (password !== confirmPassword) {
        showMessage(
            registerMessage,
            "Your passwords do not match.",
            "error"
        );

        return;
    }


    /* Prevent registering with the reserved admin email */

    if (email === DEMO_ADMIN_ACCOUNT.email) {
        showMessage(
            registerMessage,
            "This email address is unavailable for registration.",
            "error"
        );

        return;
    }


    /* Check whether an account already exists */

    const existingAccount = getDemoAccount();

    if (existingAccount && existingAccount.email === email) {
        showMessage(
            registerMessage,
            "An account with this email already exists.",
            "error"
        );

        return;
    }


    /* Save demo user account */

    const account = {
        name: name,
        email: email,
        password: password,
        role: "user"
    };


    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(account)
        );

        showMessage(
            registerMessage,
            "Account created successfully! You can now sign in.",
            "success"
        );

        registerForm.reset();

        document.getElementById("loginEmail").value = email;
        setLoginRole("user");

        setTimeout(function () {
            showLogin();
        }, 1200);

    } catch (error) {
        showMessage(
            registerMessage,
            "Unable to save your demo account in this browser.",
            "error"
        );

        console.error(error);
    }

});


/* Login using User or Admin role */

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    clearMessages();

    // Clear any previous login session
    sessionStorage.removeItem("ralichaLoggedIn");
    sessionStorage.removeItem("ralichaUser");
    sessionStorage.removeItem("ralichaRole");


    const selectedRole =
        loginRoleInput && loginRoleInput.value === "admin"
            ? "admin"
            : "user";

    const email = document
        .getElementById("loginEmail")
        .value
        .trim()
        .toLowerCase();

    const password = document
        .getElementById("loginPassword")
        .value;


    if (selectedRole === "admin") {

        if (
            email !== DEMO_ADMIN_ACCOUNT.email ||
            password !== DEMO_ADMIN_ACCOUNT.password
        ) {
            showMessage(
                loginMessage,
                "Invalid administrator email or password.",
                "error"
            );

            return;
        }

        showMessage(
            loginMessage,
            `Welcome back, ${DEMO_ADMIN_ACCOUNT.name}! Redirecting...`,
            "success"
        );

        sessionStorage.setItem("ralichaLoggedIn", "true");
        sessionStorage.setItem("ralichaUser", DEMO_ADMIN_ACCOUNT.name);
        sessionStorage.setItem("ralichaRole", "admin");

        setTimeout(function () {
            window.location.href = "admin.html";
        }, 1000);

        return;
    }


    /* User login */

    if (email === DEMO_ADMIN_ACCOUNT.email) {
        showMessage(
            loginMessage,
            "Please switch to Admin login to sign in with an administrator account.",
            "error"
        );

        return;
    }

    const account = getDemoAccount();

    if (!account) {
        showMessage(
            loginMessage,
            `No account found with email ${email}. Please create an account first.`,
            "error"
        );

        return;
    }

    if (account.email !== email || account.password !== password) {
        showMessage(
            loginMessage,
            "Incorrect email or password.",
            "error"
        );

        return;
    }

    showMessage(
        loginMessage,
        `Welcome back, ${account.name}! Redirecting...`,
        "success"
    );

    sessionStorage.setItem("ralichaLoggedIn", "true");
    sessionStorage.setItem("ralichaUser", account.name);
    sessionStorage.setItem("ralichaRole", "user");

    setTimeout(function () {
        window.location.href = "index.html";
    }, 1000);

});


/* Forgot password */

forgotPassword.addEventListener("click", function () {

    showMessage(
        loginMessage,
        "Password cannot be reset at this time. Email and backend services are not connected.",
        "error"
    );

});


/* Initial state */

setLoginRole("user");
showLogin();
