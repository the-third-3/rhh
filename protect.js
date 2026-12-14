/* RALICHA PAGE PROTECTION */

(function () {
    const isLoggedIn = sessionStorage.getItem("ralichaLoggedIn");
    const userRole = sessionStorage.getItem("ralichaRole") || "user";
    const requiredRole = document.documentElement.dataset.requiredRole;
    const isAdminPage =
        requiredRole === "admin" ||
        /(^|\/)admin\.html$/i.test(window.location.pathname);

    if (isLoggedIn !== "true") {
        window.location.replace("auth.html");
        return;
    }

    if (isAdminPage && userRole !== "admin") {
        window.location.replace("index.html");
        return;
    }

    if (userRole === "admin") {
        document.documentElement.classList.add("is-admin");
    }

    function applyUserUI() {
        const userName = sessionStorage.getItem("ralichaUser");
        const welcomeElement = document.getElementById("userName");

        if (welcomeElement && userName) {
            welcomeElement.textContent = userName;
        }

        if (userRole !== "admin") {
            document.querySelectorAll("[data-admin-only]").forEach(function (el) {
                el.remove();
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyUserUI);
    } else {
        applyUserUI();
    }
})();


/* Logout */

function logout() {
    sessionStorage.removeItem("ralichaLoggedIn");
    sessionStorage.removeItem("ralichaUser");
    sessionStorage.removeItem("ralichaRole");

    window.location.replace("auth.html");
}
