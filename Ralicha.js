
// ========================================
// DROPDOWN SUBMENU FUNCTION
// ========================================

function toggleSubMenu(button) {

    const subMenu = button.nextElementSibling;

    // Check whether the submenu exists
    if (!subMenu) return;

    // Check whether the selected submenu is already open
    const isOpen = subMenu.classList.contains("show");


    // Close all other open submenus
    document.querySelectorAll("#sidebar .sub-menu.show").forEach((menu) => {

        if (menu !== subMenu) {

            menu.classList.remove("show");

            const previousButton = menu.previousElementSibling;

            if (previousButton) {
                previousButton.classList.remove("rotate");
            }

        }

    });


    // Open or close the selected submenu
    if (isOpen) {

        subMenu.classList.remove("show");
        button.classList.remove("rotate");

    } else {

        subMenu.classList.add("show");
        button.classList.add("rotate");

    }

}



// ========================================
// CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
// ========================================

document.addEventListener("click", function(event) {

    // Check whether the click happened outside the navigation
    if (!event.target.closest("#sidebar")) {

        document.querySelectorAll("#sidebar .sub-menu.show").forEach((menu) => {

            menu.classList.remove("show");

            const previousButton = menu.previousElementSibling;

            if (previousButton) {
                previousButton.classList.remove("rotate");
            }

        });

    }

});



// ========================================
// CLOSE DROPDOWNS USING ESCAPE KEY
// ========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        document.querySelectorAll("#sidebar .sub-menu.show").forEach((menu) => {

            menu.classList.remove("show");

            const previousButton = menu.previousElementSibling;

            if (previousButton) {
                previousButton.classList.remove("rotate");
            }

        });

    }

});
// ========================================
// PUBLIC NAVIGATION HAMBURGER
// ========================================

const navToggle = document.getElementById("navToggle");
const publicSidebar = document.getElementById("sidebar");

if (navToggle && publicSidebar) {

    navToggle.addEventListener("click", function () {

        publicSidebar.classList.toggle("menu-collapsed");

        const isExpanded = !publicSidebar.classList.contains("menu-collapsed");

        navToggle.setAttribute("aria-expanded", isExpanded);

        navToggle.setAttribute(
            "aria-label",
            isExpanded ? "Close navigation menu" : "Open navigation menu"
        );

        // Close dropdowns when collapsing the navigation
        if (!isExpanded) {
            document.querySelectorAll("#sidebar .sub-menu.show").forEach(menu => {
                menu.classList.remove("show");

                const previousButton = menu.previousElementSibling;

                if (previousButton) {
                    previousButton.classList.remove("rotate");
                }
            });
        }
    });

}

// ========================================
// ROLE-BASED UI VISIBILITY
// ========================================

(function () {
    const isAdmin =
        sessionStorage.getItem("ralichaLoggedIn") === "true" &&
        sessionStorage.getItem("ralichaRole") === "admin";

    if (isAdmin) {
        document.documentElement.classList.add("is-admin");
        return;
    }

    function hideAdminOnlyElements() {
        document.querySelectorAll("[data-admin-only]").forEach(function (element) {
            element.remove();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", hideAdminOnlyElements);
    } else {
        hideAdminOnlyElements();
    }
})();