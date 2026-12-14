/* =========================================
   RALICHA CHURCH ADMIN DASHBOARD
   Interactive Management & Persistence
========================================= */


(function () {
    "use strict";

    /* ===============================
       1. STORAGE KEYS & DEFAULTS
    ================================ */

    const STORAGE_KEYS = {
        events: "ralichaEvents",
        members: "ralichaMembers",
        ministries: "ralichaMinistries",
        cells: "ralichaCellGroups",
        messages: "ralichaMessages",
        finance: "ralichaFinance",
        content: "ralichaContent",
        settings: "ralichaSettings",
        activity: "ralichaActivity"
    };

    const DEFAULT_EVENT_IMAGE =
        "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=85";

    const DEFAULTS = {
        events: [
            {
                id: "evt-1",
                title: "Prayer & Consecration Week",
                date: "2027-01-10",
                time: "6:00 AM",
                location: "Main Sanctuary",
                category: "worship",
                description:
                    "Set aside time to seek God together through prayer, worship and the study of His Word.",
                image:
                    "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=85"
            },
            {
                id: "evt-2",
                title: "Community Outreach",
                date: "2027-02-20",
                time: "9:00 AM",
                location: "Community Grounds",
                category: "outreach",
                description:
                    "Share the love of Christ through fellowship, encouragement and practical acts of service.",
                image:
                    "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=85"
            },
            {
                id: "evt-3",
                title: "Easter Celebration",
                date: "2027-03-28",
                time: "9:00 AM",
                location: "Main Sanctuary",
                category: "worship",
                description:
                    "Celebrate the hope and victory of the resurrection through worship and the Word.",
                image:
                    "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=85"
            },
            {
                id: "evt-4",
                title: "Family Fellowship Sunday",
                date: "2027-06-13",
                time: "10:00 AM",
                location: "Ralicha Church Grounds",
                category: "fellowship",
                description:
                    "A special time for families and the whole church community to connect and encourage one another.",
                image:
                    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85"
            },
            {
                id: "evt-5",
                title: "Women Ministry Convention",
                date: "2027-06-13",
                time: "10:00 AM",
                location: "Ralicha Church Grounds",
                category: "fellowship",
                description:
                    "A special time of the year where women ministry have the opportunity to connect and encourage one another. They have their one week annual convention where they are taught and encouraged to be better women of God.",
                image: "images/women-ministry.jpg"
            },
            {
                id: "evt-6",
                title: "Youth Conference",
                date: "2027-07-24",
                time: "8:30 AM",
                location: "Church Auditorium",
                category: "growth",
                description:
                    "A gathering for young people to grow in faith, discover their gifts and build godly friendships.",
                image: "images/youth-growth.jpg"
            },
            {
                id: "evt-7",
                title: "Worship & Praise Night",
                date: "2027-08-21",
                time: "5:00 PM",
                location: "Main Sanctuary",
                category: "worship",
                description:
                    "An evening of worship, prayer and thanksgiving as we lift our hearts to God.",
                image:
                    "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85"
            },
            {
                id: "evt-8",
                title: "Bible & Discipleship Conference",
                date: "2027-09-18",
                time: "9:00 AM",
                location: "Church Auditorium",
                category: "growth",
                description:
                    "Grow deeper in Scripture and learn practical ways to live out your faith every day.",
                image:
                    "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=85"
            },
            {
                id: "evt-9",
                title: "Harvest & Thanksgiving Service",
                date: "2027-10-24",
                time: "9:00 AM",
                location: "Main Sanctuary",
                category: "fellowship",
                description:
                    "Come together to celebrate God's faithfulness and give thanks for His provision.",
                image:
                    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85"
            }
        ],
        members: [
            {
                id: "mem-1",
                name: "Grace Achieng",
                email: "grace.achieng@example.com",
                phone: "+254 712 340 118",
                ministry: "Women's Ministry",
                cellGroup: "Jerusalem Cell",
                status: "Active"
            },
            {
                id: "mem-2",
                name: "Daniel Ochieng",
                email: "daniel.ochieng@example.com",
                phone: "+254 722 419 802",
                ministry: "Men's Ministry",
                cellGroup: "Bethlehem Cell",
                status: "Active"
            },
            {
                id: "mem-3",
                name: "Esther Akinyi",
                email: "esther.akinyi@example.com",
                phone: "+254 733 508 214",
                ministry: "Praise and Worship",
                cellGroup: "Galilee Cell",
                status: "Active"
            },
            {
                id: "mem-4",
                name: "Samuel Otieno",
                email: "samuel.otieno@example.com",
                phone: "+254 701 664 903",
                ministry: "Children's Ministry",
                cellGroup: "Zion Cell",
                status: "Active"
            }
        ],
        ministries: [
            {
                id: "min-1",
                name: "Children's Ministry",
                leader: "4 Trained Teachers",
                schedule: "Sundays, 8:30 AM",
                membersCount: 28,
                status: "Active",
                description: "Raising children in the knowledge and love of God."
            },
            {
                id: "min-2",
                name: "Men's Ministry",
                leader: "Men's Fellowship Lead",
                schedule: "1st Saturday, 8:00 AM",
                membersCount: 19,
                status: "Active",
                description: "Building godly men through fellowship and discipleship."
            },
            {
                id: "min-3",
                name: "Women's Ministry",
                leader: "Women's Fellowship Lead",
                schedule: "2nd Saturday, 2:00 PM",
                membersCount: 31,
                status: "Active",
                description: "Encouraging women to grow in faith, prayer, and purpose."
            },
            {
                id: "min-4",
                name: "Praise and Worship",
                leader: "Worship Director",
                schedule: "Saturdays, 4:00 PM",
                membersCount: 16,
                status: "Active",
                description: "Leading the congregation in heartfelt worship."
            }
        ],
        cells: [
            {
                id: "cell-1",
                name: "Jerusalem Cell",
                area: "North Zone",
                leader: "Grace Achieng",
                schedule: "Wednesdays, 5:30 PM",
                membersCount: 18
            },
            {
                id: "cell-2",
                name: "Bethlehem Cell",
                area: "Central Zone",
                leader: "Daniel Ochieng",
                schedule: "Thursdays, 6:00 PM",
                membersCount: 21
            },
            {
                id: "cell-3",
                name: "Galilee Cell",
                area: "East Zone",
                leader: "Esther Akinyi",
                schedule: "Wednesdays, 6:00 PM",
                membersCount: 19
            },
            {
                id: "cell-4",
                name: "Zion Cell",
                area: "South Zone",
                leader: "Samuel Otieno",
                schedule: "Fridays, 5:30 PM",
                membersCount: 19
            }
        ],
        messages: [
            {
                id: "msg-1",
                name: "Visitor Inquiry",
                email: "visitor@example.com",
                phone: "+254 700 112 233",
                subject: "Sunday Service Visit",
                message: "Hello, I would like to visit this Sunday with my family. What time does the first service begin?",
                date: "2026-12-08",
                status: "unread"
            },
            {
                id: "msg-2",
                name: "Mary Atieno",
                email: "mary.atieno@example.com",
                phone: "+254 711 223 344",
                subject: "Prayer Request",
                message: "Please pray with my family for strength and thanksgiving as we begin the new month.",
                date: "2026-12-07",
                status: "unread"
            }
        ],
        finance: [
            {
                id: "fin-1",
                date: "2026-12-06",
                title: "Sunday First & Main Service Offering",
                category: "Offerings & Tithes",
                type: "Income",
                amount: 48500
            },
            {
                id: "fin-2",
                date: "2026-12-05",
                title: "Sound & Sanctuary Maintenance",
                category: "Facilities",
                type: "Expense",
                amount: 12000
            },
            {
                id: "fin-3",
                date: "2026-12-03",
                title: "Community Outreach Support",
                category: "Missions & Benevolence",
                type: "Expense",
                amount: 15000
            }
        ],
        content: {
            serviceSummary: "First Service: 8:30 AM | Main Service: 10:30 AM",
            scripture: "\"For we walk by faith, not by sight.\" — 2 Corinthians 5:7",
            announcement:
                "Keep this section updated with confirmed dates, times, venues and announcements so members can plan ahead."
        },
        settings: {
            churchName: "Ralicha Church",
            churchEmail: "yourchurch@email.com",
            churchPhone: "+254700000000"
        },
        activity: [
            {
                id: "act-1",
                icon: "fa-shield-halved",
                title: "Admin workspace initialized",
                detail: "Events, members, ministries, cell groups, messages, and finance tools are ready.",
                time: "Just now"
            }
        ]
    };

    const SECTION_TITLES = {
        dashboard: "Dashboard Overview",
        members: "Members Directory",
        ministries: "Ministries Management",
        events: "Events Management",
        cells: "Cell Groups",
        messages: "Visitor Messages",
        finance: "Finance & Giving",
        content: "Website Content",
        settings: "System Settings"
    };


    /* ===============================
       2. HELPERS
    ================================ */

    function clone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function loadStore(key, fallback) {
        const raw = localStorage.getItem(key);

        if (!raw) {
            const initial = clone(fallback);
            saveStore(key, initial);
            return initial;
        }

        try {
            const parsed = JSON.parse(raw);

            if (Array.isArray(fallback) && !Array.isArray(parsed)) {
                return clone(fallback);
            }

            if (!Array.isArray(fallback) && (typeof parsed !== "object" || parsed === null)) {
                return clone(fallback);
            }

            return parsed;
        } catch (error) {
            console.error("Failed reading storage key:", key, error);
            return clone(fallback);
        }
    }

    function saveStore(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function createId(prefix) {
        return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    }

    function escapeHtml(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function safeImageUrl(url) {
        const trimmed = String(url || "").trim();

        if (!trimmed) {
            return DEFAULT_EVENT_IMAGE;
        }

        if (
            /^https?:\/\//i.test(trimmed) ||
            /^images\/[a-z0-9._/-]+$/i.test(trimmed)
        ) {
            return trimmed;
        }

        return DEFAULT_EVENT_IMAGE;
    }

    function formatCurrency(amount) {
        const numeric = Number(amount) || 0;
        return "KES " + numeric.toLocaleString("en-KE");
    }

    function formatDateLabel(dateString) {
        if (!dateString) {
            return "TBA";
        }

        const parsed = new Date(dateString + "T00:00:00");

        if (Number.isNaN(parsed.getTime())) {
            return dateString;
        }

        return parsed.toLocaleDateString("en-KE", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }

    function logActivity(icon, title, detail) {
        const items = loadStore(STORAGE_KEYS.activity, DEFAULTS.activity);
        const timestamp = new Date().toLocaleTimeString("en-KE", {
            hour: "2-digit",
            minute: "2-digit"
        });

        items.unshift({
            id: createId("act"),
            icon: icon,
            title: title,
            detail: detail,
            time: "Today, " + timestamp
        });

        saveStore(STORAGE_KEYS.activity, items.slice(0, 25));
    }

    let toastTimer = null;

    function showToast(message) {
        const toast = document.getElementById("adminToast");

        if (!toast) {
            return;
        }

        toast.textContent = message;
        toast.hidden = false;

        if (toastTimer) {
            clearTimeout(toastTimer);
        }

        toastTimer = setTimeout(function () {
            toast.hidden = true;
        }, 3000);
    }


    /* ===============================
       3. CORE ELEMENTS & SHELL
    ================================ */

    const sidebar = document.querySelector(".admin-sidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");
    const logoutButton = document.getElementById("adminLogout");
    const currentDate = document.getElementById("currentDate");
    const currentYear = document.getElementById("currentYear");
    const topbarTitle = document.getElementById("topbarTitle");

    const navLinks = document.querySelectorAll(".admin-navigation .admin-nav-link[data-section]");
    const sections = document.querySelectorAll(".admin-section");

    const modalBackdrop = document.getElementById("adminModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const modalCloseBtn = document.getElementById("modalCloseBtn");

    const notificationBtn = document.getElementById("notificationBtn");
    const notificationDropdown = document.getElementById("notificationDropdown");
    const notificationDot = document.getElementById("notificationDot");
    const notificationList = document.getElementById("notificationList");

    function displayLoggedInUser() {
        const loggedInUser = sessionStorage.getItem("ralichaUser");

        if (!loggedInUser) {
            return;
        }

        ["userName", "sidebarAdminName", "welcomeUserName"].forEach(function (id) {
            const element = document.getElementById(id);

            if (element) {
                element.textContent = loggedInUser;
            }
        });
    }

    function displayCurrentDate() {
        if (!currentDate) {
            return;
        }

        currentDate.textContent = new Date().toLocaleDateString("en-KE", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }

    function updateCopyrightYear() {
        if (currentYear) {
            currentYear.textContent = String(new Date().getFullYear());
        }
    }

    displayLoggedInUser();
    displayCurrentDate();
    updateCopyrightYear();


    /* ===============================
       4. MODAL HELPERS
    ================================ */

    function openModal(title, bodyHtml, onReady) {
        if (!modalBackdrop || !modalTitle || !modalBody) {
            return;
        }

        modalTitle.textContent = title;
        modalBody.innerHTML = bodyHtml;
        modalBackdrop.hidden = false;

        if (typeof onReady === "function") {
            onReady(modalBody);
        }

        const firstField = modalBody.querySelector("input, select, textarea");
        if (firstField) {
            firstField.focus();
        }
    }

    function closeModal() {
        if (!modalBackdrop || !modalBody) {
            return;
        }

        modalBackdrop.hidden = true;
        modalBody.innerHTML = "";
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeModal);
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", function (event) {
            if (event.target === modalBackdrop) {
                closeModal();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            if (modalBackdrop && !modalBackdrop.hidden) {
                closeModal();
            }

            if (notificationDropdown && !notificationDropdown.hidden) {
                notificationDropdown.hidden = true;
                notificationBtn.setAttribute("aria-expanded", "false");
            }
        }
    });


    /* ===============================
       5. NAVIGATION & SECTION SWITCHING
    ================================ */

    function switchSection(sectionId) {
        const targetId = SECTION_TITLES[sectionId] ? sectionId : "dashboard";

        sections.forEach(function (section) {
            const isTarget = section.id === targetId;
            section.hidden = !isTarget;
            section.classList.toggle("active", isTarget);
        });

        navLinks.forEach(function (link) {
            link.classList.toggle("active", link.dataset.section === targetId);
        });

        if (topbarTitle) {
            topbarTitle.textContent = SECTION_TITLES[targetId];
        }

        if (window.innerWidth <= 768 && sidebar) {
            sidebar.classList.remove("show");
        }

        if (window.location.hash !== "#" + targetId) {
            history.replaceState(null, "", "#" + targetId);
        }
    }

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            switchSection(link.dataset.section);
        });
    });

    document.querySelectorAll("[data-jump]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            switchSection(btn.dataset.jump);
        });
    });

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener("click", function () {
            sidebar.classList.toggle("show");
        });
    }

    document.addEventListener("click", function (event) {
        if (window.innerWidth <= 768 && sidebar && sidebar.classList.contains("show")) {
            const insideSidebar = sidebar.contains(event.target);
            const onToggle = sidebarToggle && sidebarToggle.contains(event.target);

            if (!insideSidebar && !onToggle) {
                sidebar.classList.remove("show");
            }
        }

        if (
            notificationDropdown &&
            !notificationDropdown.hidden &&
            !notificationDropdown.contains(event.target) &&
            notificationBtn &&
            !notificationBtn.contains(event.target)
        ) {
            notificationDropdown.hidden = true;
            notificationBtn.setAttribute("aria-expanded", "false");
        }
    });

    if (notificationBtn && notificationDropdown) {
        notificationBtn.addEventListener("click", function () {
            const nextHidden = !notificationDropdown.hidden;
            notificationDropdown.hidden = nextHidden;
            notificationBtn.setAttribute("aria-expanded", String(!nextHidden));
        });
    }

    const goToMessagesBtn = document.getElementById("goToMessagesBtn");
    if (goToMessagesBtn) {
        goToMessagesBtn.addEventListener("click", function () {
            notificationDropdown.hidden = true;
            notificationBtn.setAttribute("aria-expanded", "false");
            switchSection("messages");
        });
    }


    /* ===============================
       6. OVERVIEW, STATS & ACTIVITY
    ================================ */

    function renderOverview() {
        const members = loadStore(STORAGE_KEYS.members, DEFAULTS.members);
        const ministries = loadStore(STORAGE_KEYS.ministries, DEFAULTS.ministries);
        const events = eventsCache;
        const messages = loadStore(STORAGE_KEYS.messages, DEFAULTS.messages);
        const activity = loadStore(STORAGE_KEYS.activity, DEFAULTS.activity);

        const unreadMessages = messages.filter(function (msg) {
            return msg.status === "unread";
        });

        document.getElementById("statMembers").textContent = String(members.length);
        document.getElementById("statMinistries").textContent = String(ministries.length);
        document.getElementById("statEvents").textContent = String(events.length).padStart(2, "0");
        document.getElementById("statMessages").textContent = String(unreadMessages.length).padStart(2, "0");

        const unreadBadge = document.getElementById("unreadBadge");
        if (unreadBadge) {
            unreadBadge.textContent = String(unreadMessages.length);
            unreadBadge.hidden = unreadMessages.length === 0;
        }

        if (notificationDot) {
            notificationDot.hidden = unreadMessages.length === 0;
        }

        if (notificationList) {
            if (unreadMessages.length === 0) {
                notificationList.innerHTML =
                    '<div class="notification-item"><strong>All caught up</strong><p>No unread visitor messages.</p></div>';
            } else {
                notificationList.innerHTML = unreadMessages
                    .slice(0, 5)
                    .map(function (msg) {
                        return (
                            '<div class="notification-item">' +
                            "<strong>" + escapeHtml(msg.subject) + "</strong>" +
                            "<p>From " + escapeHtml(msg.name) + " &bull; " + escapeHtml(formatDateLabel(msg.date)) + "</p>" +
                            "</div>"
                        );
                    })
                    .join("");
            }
        }

        const activityContainer = document.getElementById("recentActivityList");
        if (activityContainer) {
            activityContainer.innerHTML = activity
                .slice(0, 5)
                .map(function (item) {
                    return (
                        '<div class="activity-item">' +
                        '<div class="activity-icon"><i class="fas ' + escapeHtml(item.icon || "fa-bell") + '"></i></div>' +
                        '<div class="activity-details">' +
                        "<h4>" + escapeHtml(item.title) + "</h4>" +
                        "<p>" + escapeHtml(item.detail) + "</p>" +
                        "<span>" + escapeHtml(item.time) + "</span>" +
                        "</div>" +
                        "</div>"
                    );
                })
                .join("");
        }
    }

    const viewAllActivityBtn = document.getElementById("viewAllActivityBtn");
    if (viewAllActivityBtn) {
        viewAllActivityBtn.addEventListener("click", function () {
            const activity = loadStore(STORAGE_KEYS.activity, DEFAULTS.activity);
            const html =
                '<div class="activity-list">' +
                activity
                    .map(function (item) {
                        return (
                            '<div class="activity-item">' +
                            '<div class="activity-icon"><i class="fas ' + escapeHtml(item.icon || "fa-bell") + '"></i></div>' +
                            '<div class="activity-details">' +
                            "<h4>" + escapeHtml(item.title) + "</h4>" +
                            "<p>" + escapeHtml(item.detail) + "</p>" +
                            "<span>" + escapeHtml(item.time) + "</span>" +
                            "</div>" +
                            "</div>"
                        );
                    })
                    .join("") +
                "</div>";
            openModal("All Recent Activity", html);
        });
    }


    /* ===============================
       7. EVENTS MANAGEMENT
    ================================ */

   
/* ===============================
   7. EVENTS MANAGEMENT - SUPABASE
================================ */

const eventAdminSearch = document.getElementById("eventAdminSearch");
const eventCategoryFilter = document.getElementById("eventCategoryFilter");

// Events are now stored in Supabase, not localStorage.
let eventsCache = [];

async function loadEventsFromSupabase() {
    const grid = document.getElementById("adminEventsGrid");

    if (grid) {
        grid.innerHTML = '<div class="empty-placeholder">Loading events...</div>';
    }

    const { data, error } = await supabaseClient
        .from("events")
        .select("*")
        .order("event_date", { ascending: true });

    if (error) {
        console.error("Error loading events:", error);

        if (grid) {
            grid.innerHTML =
                '<div class="empty-placeholder">Could not load events. ' +
                escapeHtml(error.message) + '</div>';
        }

        showToast("Could not load events.");
        return;
    }

    // Convert Supabase column names to the names
    // already used by your dashboard.
    eventsCache = (data || []).map(function (event) {
        return {
            id: event.id,
            title: event.title,
            date: event.event_date,
            time: event.event_time || "",
            location: event.location || "",
            category: event.category || "fellowship",
            description: event.description || "",
            image: event.image_url || DEFAULT_EVENT_IMAGE,
            is_published: event.is_published
        };
    });

    renderEventsAdmin();
    renderOverview();
}


function renderEventsAdmin() {
    const grid = document.getElementById("adminEventsGrid");

    if (!grid) return;

    const events = eventsCache.slice().sort(function (a, b) {
        return new Date(a.date) - new Date(b.date);
    });

    const term = eventAdminSearch
        ? eventAdminSearch.value.trim().toLowerCase()
        : "";

    const category = eventCategoryFilter
        ? eventCategoryFilter.value
        : "all";

    const filtered = events.filter(function (evt) {
        const matchesCategory =
            category === "all" || evt.category === category;

        const text = (
            (evt.title || "") + " " +
            (evt.location || "") + " " +
            (evt.description || "")
        ).toLowerCase();

        return matchesCategory && text.includes(term);
    });

    if (filtered.length === 0) {
        grid.innerHTML =
            '<div class="empty-placeholder">No matching events found.</div>';
        return;
    }

    grid.innerHTML = filtered.map(function (evt) {
        const img = safeImageUrl(evt.image);

        const publicationStatus = evt.is_published
            ? '<span class="status-badge active">Published</span>'
            : '<span class="status-badge inactive">Draft</span>';

        return (
            '<article class="item-card">' +

                '<div class="item-card-cover" style="background-image: url(\'' +
                    escapeHtml(img) + '\')">' +
                    '<span class="status-badge category">' +
                        escapeHtml(evt.category) +
                    '</span>' +
                '</div>' +

                '<div class="item-card-body">' +
                    '<div class="message-header">' +
                        '<h4>' + escapeHtml(evt.title) + '</h4>' +
                        publicationStatus +
                    '</div>' +

                    '<p>' + escapeHtml(evt.description) + '</p>' +

                    '<div class="item-meta">' +
                        '<span><i class="fas fa-calendar"></i> ' +
                            escapeHtml(formatDateLabel(evt.date)) +
                        '</span>' +

                        '<span><i class="fas fa-clock"></i> ' +
                            escapeHtml(evt.time) +
                        '</span>' +

                        '<span><i class="fas fa-location-dot"></i> ' +
                            escapeHtml(evt.location) +
                        '</span>' +
                    '</div>' +
                '</div>' +

                '<div class="item-card-footer">' +
                    '<button type="button" class="icon-action-btn" ' +
                        'data-edit-event="' + escapeHtml(evt.id) + '">' +
                        '<i class="fas fa-pen"></i> Edit' +
                    '</button>' +

                    '<button type="button" class="icon-action-btn danger" ' +
                        'data-delete-event="' + escapeHtml(evt.id) + '">' +
                        '<i class="fas fa-trash"></i> Delete' +
                    '</button>' +
                '</div>' +

            '</article>'
        );
    }).join("");

    // Edit buttons
    grid.querySelectorAll("[data-edit-event]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            openEventModal(btn.dataset.editEvent);
        });
    });

    // Delete buttons
    grid.querySelectorAll("[data-delete-event]").forEach(function (btn) {
        btn.addEventListener("click", async function () {
            const eventId = btn.dataset.deleteEvent;

            const target = eventsCache.find(function (item) {
                return item.id === eventId;
            });

            if (!target || !confirm('Delete event "' + target.title + '"?')) {
                return;
            }

            const { error } = await supabaseClient
                .from("events")
                .delete()
                .eq("id", eventId);

            if (error) {
                console.error("Delete event error:", error);
                showToast("Could not delete event: " + error.message);
                return;
            }

            logActivity(
                "fa-calendar-xmark",
                "Event removed",
                target.title + " was deleted."
            );

            await loadEventsFromSupabase();
            refreshAll();

            showToast("Event deleted successfully.");
        });
    });
}


// Create and edit event form
function openEventModal(eventId) {

    const existing = eventId
        ? eventsCache.find(function (item) {
            return item.id === eventId;
        })
        : null;

    if (eventId && !existing) {
        showToast("Event not found.");
        return;
    }

    const formHtml =
        '<form id="modalEventForm" class="admin-form">' +

            '<div class="form-field">' +
                '<label for="evtTitle">Event Title</label>' +
                '<input id="evtTitle" class="admin-input" type="text" required value="' +
                    escapeHtml(existing ? existing.title : "") + '">' +
            '</div>' +

            '<div class="form-grid">' +
                '<div class="form-field">' +
                    '<label for="evtDate">Date</label>' +
                    '<input id="evtDate" class="admin-input" type="date" required value="' +
                        escapeHtml(existing ? existing.date : "") + '">' +
                '</div>' +

                '<div class="form-field">' +
                    '<label for="evtTime">Time</label>' +
                    '<input id="evtTime" class="admin-input" type="text" required placeholder="e.g. 9:00 AM" value="' +
                        escapeHtml(existing ? existing.time : "9:00 AM") + '">' +
                '</div>' +
            '</div>' +

            '<div class="form-grid">' +
                '<div class="form-field">' +
                    '<label for="evtLocation">Location</label>' +
                    '<input id="evtLocation" class="admin-input" type="text" required value="' +
                        escapeHtml(existing ? existing.location : "Main Sanctuary") + '">' +
                '</div>' +

                '<div class="form-field">' +
                    '<label for="evtCategory">Category</label>' +
                    '<select id="evtCategory" class="admin-select">' +

                        '<option value="worship"' +
                            (existing && existing.category === "worship" ? " selected" : "") +
                        '>Worship</option>' +

                        '<option value="fellowship"' +
                            (!existing || existing.category === "fellowship" ? " selected" : "") +
                        '>Fellowship</option>' +

                        '<option value="outreach"' +
                            (existing && existing.category === "outreach" ? " selected" : "") +
                        '>Outreach</option>' +

                        '<option value="growth"' +
                            (existing && existing.category === "growth" ? " selected" : "") +
                        '>Growth</option>' +

                    '</select>' +
                '</div>' +
            '</div>' +

            '<div class="form-field">' +
                '<label for="evtImage">Image URL (optional)</label>' +
                '<input id="evtImage" class="admin-input" type="text" placeholder="https://... or images/women-ministry.jpg" value="' +
                    escapeHtml(existing ? existing.image : DEFAULT_EVENT_IMAGE) + '">' +
            '</div>' +

            '<div class="form-field">' +
                '<label for="evtDescription">Description</label>' +
                '<textarea id="evtDescription" class="admin-textarea" rows="3" required>' +
                    escapeHtml(existing ? existing.description : "") +
                '</textarea>' +
            '</div>' +

            '<div class="form-field">' +
                '<label>' +
                    '<input type="checkbox" id="evtPublished" ' +
                        (existing && existing.is_published ? "checked" : "") +
                    '> Publish this event on the public website' +
                '</label>' +
            '</div>' +

            '<div class="form-actions">' +
                '<button type="button" class="admin-btn-secondary" id="cancelModalBtn">Cancel</button>' +

                '<button type="submit" class="admin-btn-primary">' +
                    (existing ? "Save Changes" : "Create Event") +
                '</button>' +
            '</div>' +

        '</form>';

    openModal(
        existing ? "Edit Event" : "Create New Event",
        formHtml,
        function (container) {

            container.querySelector("#cancelModalBtn")
                .addEventListener("click", closeModal);

            container.querySelector("#modalEventForm")
                .addEventListener("submit", async function (e) {

                    e.preventDefault();

                    // A real Supabase Auth session is required for writes.
                    const { data: sessionData, error: sessionError } =
                        await supabaseClient.auth.getSession();

                    if (sessionError || !sessionData.session) {
                        showToast(
                            "Please sign in using your Supabase admin account before saving events."
                        );
                        return;
                    }

                    const payload = {
                        title: container.querySelector("#evtTitle").value.trim(),
                        event_date: container.querySelector("#evtDate").value,
                        event_time: container.querySelector("#evtTime").value.trim(),
                        location: container.querySelector("#evtLocation").value.trim(),
                        category: container.querySelector("#evtCategory").value,
                        image_url: safeImageUrl(
                            container.querySelector("#evtImage").value
                        ),
                        description: container.querySelector("#evtDescription").value.trim(),
                        is_published: container.querySelector("#evtPublished").checked
                    };

                    if (
                        !payload.title ||
                        !payload.event_date ||
                        !payload.event_time ||
                        !payload.location ||
                        !payload.description
                    ) {
                        showToast("Please complete all required fields.");
                        return;
                    }

                    let result;

                    if (existing) {
                        result = await supabaseClient
                            .from("events")
                            .update(payload)
                            .eq("id", existing.id);
                    } else {
                        result = await supabaseClient
                            .from("events")
                            .insert([payload]);
                    }

                    if (result.error) {
                        console.error("Save event error:", result.error);
                        showToast("Could not save event: " + result.error.message);
                        return;
                    }

                    logActivity(
                        "fa-calendar-plus",
                        existing ? "Event updated" : "New event scheduled",
                        payload.title + " (" +
                            formatDateLabel(payload.event_date) + ")"
                    );

                    closeModal();

                    await loadEventsFromSupabase();
                    refreshAll();

                    showToast(
                        existing ? "Event updated successfully." : "Event saved successfully."
                    );
                });
        }
    );
}


// Search and category filters
if (eventAdminSearch) {
    eventAdminSearch.addEventListener("input", renderEventsAdmin);
}

if (eventCategoryFilter) {
    eventCategoryFilter.addEventListener("change", renderEventsAdmin);
}


// Add event button
const openAddEventBtn = document.getElementById("openAddEventBtn");

if (openAddEventBtn) {
    openAddEventBtn.addEventListener("click", function () {
        openEventModal(null);
    });
}

// Load events when the Events Management section starts.
loadEventsFromSupabase();


    /* ===============================
       8. MEMBERS MANAGEMENT
    ================================ */

    const memberSearchInput = document.getElementById("memberSearchInput");
    const memberStatusFilter = document.getElementById("memberStatusFilter");

    function renderMembers() {
        const tbody = document.getElementById("membersTableBody");
        if (!tbody) {
            return;
        }

        const members = loadStore(STORAGE_KEYS.members, DEFAULTS.members);
        const term = memberSearchInput ? memberSearchInput.value.trim().toLowerCase() : "";
        const statusFilter = memberStatusFilter ? memberStatusFilter.value : "all";

        const filtered = members.filter(function (member) {
            const matchesStatus = statusFilter === "all" || member.status === statusFilter;
            const text = (member.name + " " + member.email + " " + member.phone + " " + member.ministry).toLowerCase();
            return matchesStatus && text.includes(term);
        });

        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6"><div class="empty-placeholder">No members match your filter.</div></td></tr>';
            return;
        }

        tbody.innerHTML = filtered
            .map(function (member) {
                const badgeClass = member.status === "Active" ? "active" : "inactive";
                return (
                    "<tr>" +
                    "<td><strong>" + escapeHtml(member.name) + "</strong></td>" +
                    "<td>" + escapeHtml(member.email) + '<span class="cell-sub">' + escapeHtml(member.phone) + "</span></td>" +
                    "<td>" + escapeHtml(member.ministry) + "</td>" +
                    "<td>" + escapeHtml(member.cellGroup) + "</td>" +
                    '<td><span class="status-badge ' + badgeClass + '">' + escapeHtml(member.status) + "</span></td>" +
                    "<td>" +
                    '<div class="table-actions">' +
                    '<button type="button" class="icon-action-btn" data-edit-member="' + escapeHtml(member.id) + '">Edit</button>' +
                    '<button type="button" class="icon-action-btn" data-toggle-member="' + escapeHtml(member.id) + '">' + (member.status === "Active" ? "Deactivate" : "Activate") + "</button>" +
                    '<button type="button" class="icon-action-btn danger" data-delete-member="' + escapeHtml(member.id) + '">Delete</button>' +
                    "</div>" +
                    "</td>" +
                    "</tr>"
                );
            })
            .join("");

        tbody.querySelectorAll("[data-edit-member]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                openMemberModal(btn.dataset.editMember);
            });
        });

        tbody.querySelectorAll("[data-toggle-member]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const list = loadStore(STORAGE_KEYS.members, DEFAULTS.members);
                const updated = list.map(function (item) {
                    if (item.id !== btn.dataset.toggleMember) {
                        return item;
                    }
                    return Object.assign({}, item, {
                        status: item.status === "Active" ? "Inactive" : "Active"
                    });
                });
                saveStore(STORAGE_KEYS.members, updated);
                refreshAll();
                showToast("Member status updated.");
            });
        });

        tbody.querySelectorAll("[data-delete-member]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const list = loadStore(STORAGE_KEYS.members, DEFAULTS.members);
                const target = list.find(function (item) { return item.id === btn.dataset.deleteMember; });

                if (!target || !confirm('Remove member "' + target.name + '"?')) {
                    return;
                }

                saveStore(
                    STORAGE_KEYS.members,
                    list.filter(function (item) { return item.id !== btn.dataset.deleteMember; })
                );
                logActivity("fa-user-minus", "Member removed", target.name + " was removed from directory.");
                refreshAll();
                showToast("Member removed.");
            });
        });
    }

    function openMemberModal(memberId) {
        const list = loadStore(STORAGE_KEYS.members, DEFAULTS.members);
        const existing = memberId ? list.find(function (m) { return m.id === memberId; }) : null;
        const ministries = loadStore(STORAGE_KEYS.ministries, DEFAULTS.ministries);
        const cells = loadStore(STORAGE_KEYS.cells, DEFAULTS.cells);

        const ministryOptions = ministries
            .map(function (m) {
                const selected = existing && existing.ministry === m.name ? " selected" : "";
                return '<option value="' + escapeHtml(m.name) + '"' + selected + ">" + escapeHtml(m.name) + "</option>";
            })
            .join("");

        const cellOptions = cells
            .map(function (c) {
                const selected = existing && existing.cellGroup === c.name ? " selected" : "";
                return '<option value="' + escapeHtml(c.name) + '"' + selected + ">" + escapeHtml(c.name) + "</option>";
            })
            .join("");

        const html =
            '<form id="modalMemberForm" class="admin-form">' +
            '<div class="form-field">' +
            '<label for="memName">Full Name</label>' +
            '<input id="memName" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.name : "") + '">' +
            "</div>" +
            '<div class="form-grid">' +
            '<div class="form-field">' +
            '<label for="memEmail">Email</label>' +
            '<input id="memEmail" class="admin-input" type="email" required value="' + escapeHtml(existing ? existing.email : "") + '">' +
            "</div>" +
            '<div class="form-field">' +
            '<label for="memPhone">Phone</label>' +
            '<input id="memPhone" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.phone : "+254 ") + '">' +
            "</div>" +
            "</div>" +
            '<div class="form-grid">' +
            '<div class="form-field">' +
            '<label for="memMinistry">Ministry</label>' +
            '<select id="memMinistry" class="admin-select">' + ministryOptions + '<option value="General Member">General Member</option></select>' +
            "</div>" +
            '<div class="form-field">' +
            '<label for="memCell">Cell Group</label>' +
            '<select id="memCell" class="admin-select">' + cellOptions + '<option value="Unassigned">Unassigned</option></select>' +
            "</div>" +
            "</div>" +
            '<div class="form-field">' +
            '<label for="memStatus">Status</label>' +
            '<select id="memStatus" class="admin-select">' +
            '<option value="Active"' + (!existing || existing.status === "Active" ? " selected" : "") + ">Active</option>" +
            '<option value="Inactive"' + (existing && existing.status === "Inactive" ? " selected" : "") + ">Inactive</option>" +
            "</select>" +
            "</div>" +
            '<div class="form-actions">' +
            '<button type="button" class="admin-btn-secondary" id="cancelModalBtn">Cancel</button>' +
            '<button type="submit" class="admin-btn-primary">' + (existing ? "Save Member" : "Add Member") + "</button>" +
            "</div>" +
            "</form>";

        openModal(existing ? "Edit Member" : "Add New Member", html, function (container) {
            container.querySelector("#cancelModalBtn").addEventListener("click", closeModal);
            container.querySelector("#modalMemberForm").addEventListener("submit", function (e) {
                e.preventDefault();

                const payload = {
                    id: existing ? existing.id : createId("mem"),
                    name: container.querySelector("#memName").value.trim(),
                    email: container.querySelector("#memEmail").value.trim(),
                    phone: container.querySelector("#memPhone").value.trim(),
                    ministry: container.querySelector("#memMinistry").value,
                    cellGroup: container.querySelector("#memCell").value,
                    status: container.querySelector("#memStatus").value
                };

                const current = loadStore(STORAGE_KEYS.members, DEFAULTS.members);
                const updated = existing
                    ? current.map(function (m) { return m.id === existing.id ? payload : m; })
                    : [payload].concat(current);

                saveStore(STORAGE_KEYS.members, updated);
                logActivity(
                    "fa-user-plus",
                    existing ? "Member updated" : "New member registered",
                    payload.name + " (" + payload.ministry + ")"
                );
                closeModal();
                refreshAll();
                showToast(existing ? "Member updated." : "Member added.");
            });
        });
    }

    if (memberSearchInput) {
        memberSearchInput.addEventListener("input", renderMembers);
    }

    if (memberStatusFilter) {
        memberStatusFilter.addEventListener("change", renderMembers);
    }

    const openAddMemberBtn = document.getElementById("openAddMemberBtn");
    if (openAddMemberBtn) {
        openAddMemberBtn.addEventListener("click", function () {
            openMemberModal(null);
        });
    }


    /* ===============================
       9. MINISTRIES MANAGEMENT
    ================================ */

    function renderMinistries() {
        const grid = document.getElementById("ministriesGrid");
        if (!grid) {
            return;
        }

        const list = loadStore(STORAGE_KEYS.ministries, DEFAULTS.ministries);

        if (list.length === 0) {
            grid.innerHTML = '<div class="empty-placeholder">No ministries added yet.</div>';
            return;
        }

        grid.innerHTML = list
            .map(function (ministry) {
                return (
                    '<article class="item-card">' +
                    '<div class="item-card-body">' +
                    '<div class="message-header">' +
                    "<h4>" + escapeHtml(ministry.name) + "</h4>" +
                    '<span class="status-badge active">' + escapeHtml(ministry.status) + "</span>" +
                    "</div>" +
                    "<p>" + escapeHtml(ministry.description) + "</p>" +
                    '<div class="item-meta">' +
                    '<span><i class="fas fa-user-tie"></i> ' + escapeHtml(ministry.leader) + "</span>" +
                    '<span><i class="fas fa-clock"></i> ' + escapeHtml(ministry.schedule) + "</span>" +
                    '<span><i class="fas fa-users"></i> ' + escapeHtml(ministry.membersCount) + " members</span>" +
                    "</div>" +
                    "</div>" +
                    '<div class="item-card-footer">' +
                    '<button type="button" class="icon-action-btn" data-edit-ministry="' + escapeHtml(ministry.id) + '"><i class="fas fa-pen"></i> Edit</button>' +
                    '<button type="button" class="icon-action-btn danger" data-delete-ministry="' + escapeHtml(ministry.id) + '"><i class="fas fa-trash"></i> Delete</button>' +
                    "</div>" +
                    "</article>"
                );
            })
            .join("");

        grid.querySelectorAll("[data-edit-ministry]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                openMinistryModal(btn.dataset.editMinistry);
            });
        });

        grid.querySelectorAll("[data-delete-ministry]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const current = loadStore(STORAGE_KEYS.ministries, DEFAULTS.ministries);
                const target = current.find(function (m) { return m.id === btn.dataset.deleteMinistry; });

                if (!target || !confirm('Delete ministry "' + target.name + '"?')) {
                    return;
                }

                saveStore(
                    STORAGE_KEYS.ministries,
                    current.filter(function (m) { return m.id !== btn.dataset.deleteMinistry; })
                );
                logActivity("fa-hands-praying", "Ministry removed", target.name + " was deleted.");
                refreshAll();
                showToast("Ministry deleted.");
            });
        });
    }

    function openMinistryModal(ministryId) {
        const list = loadStore(STORAGE_KEYS.ministries, DEFAULTS.ministries);
        const existing = ministryId ? list.find(function (m) { return m.id === ministryId; }) : null;

        const html =
            '<form id="modalMinistryForm" class="admin-form">' +
            '<div class="form-field">' +
            '<label for="minName">Ministry Name</label>' +
            '<input id="minName" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.name : "") + '">' +
            "</div>" +
            '<div class="form-grid">' +
            '<div class="form-field">' +
            '<label for="minLeader">Leader / Coordinator</label>' +
            '<input id="minLeader" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.leader : "") + '">' +
            "</div>" +
            '<div class="form-field">' +
            '<label for="minSchedule">Meeting Schedule</label>' +
            '<input id="minSchedule" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.schedule : "") + '">' +
            "</div>" +
            "</div>" +
            '<div class="form-grid">' +
            '<div class="form-field">' +
            '<label for="minCount">Members Count</label>' +
            '<input id="minCount" class="admin-input" type="number" min="0" required value="' + escapeHtml(existing ? existing.membersCount : 10) + '">' +
            "</div>" +
            '<div class="form-field">' +
            '<label for="minStatus">Status</label>' +
            '<select id="minStatus" class="admin-select">' +
            '<option value="Active"' + (!existing || existing.status === "Active" ? " selected" : "") + ">Active</option>" +
            '<option value="Planning"' + (existing && existing.status === "Planning" ? " selected" : "") + ">Planning</option>" +
            "</select>" +
            "</div>" +
            "</div>" +
            '<div class="form-field">' +
            '<label for="minDesc">Description</label>' +
            '<textarea id="minDesc" class="admin-textarea" rows="3" required>' + escapeHtml(existing ? existing.description : "") + "</textarea>" +
            "</div>" +
            '<div class="form-actions">' +
            '<button type="button" class="admin-btn-secondary" id="cancelModalBtn">Cancel</button>' +
            '<button type="submit" class="admin-btn-primary">' + (existing ? "Save Changes" : "Add Ministry") + "</button>" +
            "</div>" +
            "</form>";

        openModal(existing ? "Edit Ministry" : "Add Ministry", html, function (container) {
            container.querySelector("#cancelModalBtn").addEventListener("click", closeModal);
            container.querySelector("#modalMinistryForm").addEventListener("submit", function (e) {
                e.preventDefault();

                const payload = {
                    id: existing ? existing.id : createId("min"),
                    name: container.querySelector("#minName").value.trim(),
                    leader: container.querySelector("#minLeader").value.trim(),
                    schedule: container.querySelector("#minSchedule").value.trim(),
                    membersCount: Number(container.querySelector("#minCount").value) || 0,
                    status: container.querySelector("#minStatus").value,
                    description: container.querySelector("#minDesc").value.trim()
                };

                const current = loadStore(STORAGE_KEYS.ministries, DEFAULTS.ministries);
                const updated = existing
                    ? current.map(function (m) { return m.id === existing.id ? payload : m; })
                    : current.concat([payload]);

                saveStore(STORAGE_KEYS.ministries, updated);
                logActivity("fa-hands-praying", existing ? "Ministry updated" : "Ministry added", payload.name);
                closeModal();
                refreshAll();
                showToast(existing ? "Ministry updated." : "Ministry added.");
            });
        });
    }

    const openAddMinistryBtn = document.getElementById("openAddMinistryBtn");
    if (openAddMinistryBtn) {
        openAddMinistryBtn.addEventListener("click", function () {
            openMinistryModal(null);
        });
    }


    /* ===============================
       10. CELL GROUPS MANAGEMENT
    ================================ */

    function renderCells() {
        const grid = document.getElementById("cellsGrid");
        if (!grid) {
            return;
        }

        const list = loadStore(STORAGE_KEYS.cells, DEFAULTS.cells);

        if (list.length === 0) {
            grid.innerHTML = '<div class="empty-placeholder">No cell groups added yet.</div>';
            return;
        }

        grid.innerHTML = list
            .map(function (cell) {
                return (
                    '<article class="item-card">' +
                    '<div class="item-card-body">' +
                    '<div class="message-header">' +
                    "<h4>" + escapeHtml(cell.name) + "</h4>" +
                    '<span class="status-badge category">' + escapeHtml(cell.area) + "</span>" +
                    "</div>" +
                    '<div class="item-meta">' +
                    '<span><i class="fas fa-user"></i> Leader: ' + escapeHtml(cell.leader) + "</span>" +
                    '<span><i class="fas fa-clock"></i> ' + escapeHtml(cell.schedule) + "</span>" +
                    '<span><i class="fas fa-users"></i> ' + escapeHtml(cell.membersCount) + " members</span>" +
                    "</div>" +
                    "</div>" +
                    '<div class="item-card-footer">' +
                    '<button type="button" class="icon-action-btn" data-edit-cell="' + escapeHtml(cell.id) + '"><i class="fas fa-pen"></i> Edit</button>' +
                    '<button type="button" class="icon-action-btn danger" data-delete-cell="' + escapeHtml(cell.id) + '"><i class="fas fa-trash"></i> Delete</button>' +
                    "</div>" +
                    "</article>"
                );
            })
            .join("");

        grid.querySelectorAll("[data-edit-cell]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                openCellModal(btn.dataset.editCell);
            });
        });

        grid.querySelectorAll("[data-delete-cell]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const current = loadStore(STORAGE_KEYS.cells, DEFAULTS.cells);
                const target = current.find(function (c) { return c.id === btn.dataset.deleteCell; });

                if (!target || !confirm('Delete cell group "' + target.name + '"?')) {
                    return;
                }

                saveStore(
                    STORAGE_KEYS.cells,
                    current.filter(function (c) { return c.id !== btn.dataset.deleteCell; })
                );
                logActivity("fa-people-group", "Cell group removed", target.name);
                refreshAll();
                showToast("Cell group deleted.");
            });
        });
    }

    function openCellModal(cellId) {
        const list = loadStore(STORAGE_KEYS.cells, DEFAULTS.cells);
        const existing = cellId ? list.find(function (c) { return c.id === cellId; }) : null;

        const html =
            '<form id="modalCellForm" class="admin-form">' +
            '<div class="form-grid">' +
            '<div class="form-field">' +
            '<label for="cellName">Cell Group Name</label>' +
            '<input id="cellName" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.name : "") + '">' +
            "</div>" +
            '<div class="form-field">' +
            '<label for="cellArea">Area / Zone</label>' +
            '<input id="cellArea" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.area : "") + '">' +
            "</div>" +
            "</div>" +
            '<div class="form-grid">' +
            '<div class="form-field">' +
            '<label for="cellLeader">Group Leader</label>' +
            '<input id="cellLeader" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.leader : "") + '">' +
            "</div>" +
            '<div class="form-field">' +
            '<label for="cellSchedule">Meeting Day &amp; Time</label>' +
            '<input id="cellSchedule" class="admin-input" type="text" required value="' + escapeHtml(existing ? existing.schedule : "Wednesdays, 6:00 PM") + '">' +
            "</div>" +
            "</div>" +
            '<div class="form-field">' +
            '<label for="cellCount">Members Count</label>' +
            '<input id="cellCount" class="admin-input" type="number" min="0" required value="' + escapeHtml(existing ? existing.membersCount : 12) + '">' +
            "</div>" +
            '<div class="form-actions">' +
            '<button type="button" class="admin-btn-secondary" id="cancelModalBtn">Cancel</button>' +
            '<button type="submit" class="admin-btn-primary">' + (existing ? "Save Changes" : "Add Cell Group") + "</button>" +
            "</div>" +
            "</form>";

        openModal(existing ? "Edit Cell Group" : "Add Cell Group", html, function (container) {
            container.querySelector("#cancelModalBtn").addEventListener("click", closeModal);
            container.querySelector("#modalCellForm").addEventListener("submit", function (e) {
                e.preventDefault();

                const payload = {
                    id: existing ? existing.id : createId("cell"),
                    name: container.querySelector("#cellName").value.trim(),
                    area: container.querySelector("#cellArea").value.trim(),
                    leader: container.querySelector("#cellLeader").value.trim(),
                    schedule: container.querySelector("#cellSchedule").value.trim(),
                    membersCount: Number(container.querySelector("#cellCount").value) || 0
                };

                const current = loadStore(STORAGE_KEYS.cells, DEFAULTS.cells);
                const updated = existing
                    ? current.map(function (c) { return c.id === existing.id ? payload : c; })
                    : current.concat([payload]);

                saveStore(STORAGE_KEYS.cells, updated);
                logActivity("fa-people-group", existing ? "Cell group updated" : "Cell group added", payload.name);
                closeModal();
                refreshAll();
                showToast(existing ? "Cell group updated." : "Cell group added.");
            });
        });
    }

    const openAddCellBtn = document.getElementById("openAddCellBtn");
    if (openAddCellBtn) {
        openAddCellBtn.addEventListener("click", function () {
            openCellModal(null);
        });
    }


    /* ===============================
       11. MESSAGES INBOX
    ================================ */

    const messageStatusFilter = document.getElementById("messageStatusFilter");

    function renderMessages() {
        const listEl = document.getElementById("adminMessagesList");
        if (!listEl) {
            return;
        }

        const messages = loadStore(STORAGE_KEYS.messages, DEFAULTS.messages);
        const filter = messageStatusFilter ? messageStatusFilter.value : "all";

        const filtered = messages.filter(function (msg) {
            return filter === "all" || msg.status === filter;
        });

        if (filtered.length === 0) {
            listEl.innerHTML = '<div class="empty-placeholder">No messages in this view.</div>';
            return;
        }

        listEl.innerHTML = filtered
            .map(function (msg) {
                const isUnread = msg.status === "unread";
                const replyHref =
                    "mailto:" +
                    encodeURIComponent(msg.email) +
                    "?subject=" +
                    encodeURIComponent("Re: " + msg.subject);

                return (
                    '<article class="message-card ' + (isUnread ? "unread" : "") + '">' +
                    '<div class="message-header">' +
                    "<div>" +
                    "<h4>" + escapeHtml(msg.subject) + "</h4>" +
                    "<span>From " + escapeHtml(msg.name) + " (" + escapeHtml(msg.email) + (msg.phone ? " &bull; " + escapeHtml(msg.phone) : "") + ") &bull; " + escapeHtml(formatDateLabel(msg.date)) + "</span>" +
                    "</div>" +
                    '<span class="status-badge ' + (isUnread ? "unread" : "read") + '">' + (isUnread ? "Unread" : "Read") + "</span>" +
                    "</div>" +
                    '<p class="message-body">' + escapeHtml(msg.message) + "</p>" +
                    '<div class="message-actions">' +
                    '<button type="button" class="icon-action-btn" data-toggle-msg="' + escapeHtml(msg.id) + '">' + (isUnread ? "Mark as Read" : "Mark Unread") + "</button>" +
                    '<a class="icon-action-btn" href="' + escapeHtml(replyHref) + '"><i class="fas fa-reply"></i> Reply via Email</a>' +
                    '<button type="button" class="icon-action-btn danger" data-delete-msg="' + escapeHtml(msg.id) + '">Delete</button>' +
                    "</div>" +
                    "</article>"
                );
            })
            .join("");

        listEl.querySelectorAll("[data-toggle-msg]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const current = loadStore(STORAGE_KEYS.messages, DEFAULTS.messages);
                const updated = current.map(function (msg) {
                    if (msg.id !== btn.dataset.toggleMsg) {
                        return msg;
                    }
                    return Object.assign({}, msg, {
                        status: msg.status === "unread" ? "read" : "unread"
                    });
                });
                saveStore(STORAGE_KEYS.messages, updated);
                refreshAll();
                showToast("Message status updated.");
            });
        });

        listEl.querySelectorAll("[data-delete-msg]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const current = loadStore(STORAGE_KEYS.messages, DEFAULTS.messages);
                if (!confirm("Delete this message?")) {
                    return;
                }
                saveStore(
                    STORAGE_KEYS.messages,
                    current.filter(function (msg) { return msg.id !== btn.dataset.deleteMsg; })
                );
                refreshAll();
                showToast("Message deleted.");
            });
        });
    }

    if (messageStatusFilter) {
        messageStatusFilter.addEventListener("change", renderMessages);
    }


    /* ===============================
       12. FINANCE MANAGEMENT
    ================================ */

    const financeTypeFilter = document.getElementById("financeTypeFilter");

    function renderFinance() {
        const tbody = document.getElementById("financeTableBody");
        if (!tbody) {
            return;
        }

        const entries = loadStore(STORAGE_KEYS.finance, DEFAULTS.finance)
            .slice()
            .sort(function (a, b) {
                return new Date(b.date) - new Date(a.date);
            });

        let incomeTotal = 0;
        let expenseTotal = 0;

        entries.forEach(function (entry) {
            if (entry.type === "Income") {
                incomeTotal += Number(entry.amount) || 0;
            } else {
                expenseTotal += Number(entry.amount) || 0;
            }
        });

        document.getElementById("financeIncomeTotal").textContent = formatCurrency(incomeTotal);
        document.getElementById("financeExpenseTotal").textContent = formatCurrency(expenseTotal);
        document.getElementById("financeBalanceTotal").textContent = formatCurrency(incomeTotal - expenseTotal);

        const filter = financeTypeFilter ? financeTypeFilter.value : "all";
        const filtered = entries.filter(function (entry) {
            return filter === "all" || entry.type === filter;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6"><div class="empty-placeholder">No finance records found.</div></td></tr>';
            return;
        }

        tbody.innerHTML = filtered
            .map(function (entry) {
                const badgeClass = entry.type === "Income" ? "income" : "expense";
                return (
                    "<tr>" +
                    "<td>" + escapeHtml(formatDateLabel(entry.date)) + "</td>" +
                    "<td><strong>" + escapeHtml(entry.title) + "</strong></td>" +
                    "<td>" + escapeHtml(entry.category) + "</td>" +
                    '<td><span class="status-badge ' + badgeClass + '">' + escapeHtml(entry.type) + "</span></td>" +
                    "<td><strong>" + escapeHtml(formatCurrency(entry.amount)) + "</strong></td>" +
                    '<td><button type="button" class="icon-action-btn danger" data-delete-finance="' + escapeHtml(entry.id) + '">Delete</button></td>' +
                    "</tr>"
                );
            })
            .join("");

        tbody.querySelectorAll("[data-delete-finance]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const current = loadStore(STORAGE_KEYS.finance, DEFAULTS.finance);
                if (!confirm("Delete this finance entry?")) {
                    return;
                }
                saveStore(
                    STORAGE_KEYS.finance,
                    current.filter(function (entry) { return entry.id !== btn.dataset.deleteFinance; })
                );
                refreshAll();
                showToast("Finance entry deleted.");
            });
        });
    }

    function openFinanceModal() {
        const todayStr = new Date().toISOString().slice(0, 10);
        const html =
            '<form id="modalFinanceForm" class="admin-form">' +
            '<div class="form-field">' +
            '<label for="finTitle">Description</label>' +
            '<input id="finTitle" class="admin-input" type="text" placeholder="e.g. Sunday Offering" required>' +
            "</div>" +
            '<div class="form-grid">' +
            '<div class="form-field">' +
            '<label for="finType">Type</label>' +
            '<select id="finType" class="admin-select">' +
            '<option value="Income">Income</option>' +
            '<option value="Expense">Expense</option>' +
            "</select>" +
            "</div>" +
            '<div class="form-field">' +
            '<label for="finCategory">Category</label>' +
            '<input id="finCategory" class="admin-input" type="text" placeholder="Offerings & Tithes" required>' +
            "</div>" +
            "</div>" +
            '<div class="form-grid">' +
            '<div class="form-field">' +
            '<label for="finAmount">Amount (KES)</label>' +
            '<input id="finAmount" class="admin-input" type="number" min="1" step="1" required>' +
            "</div>" +
            '<div class="form-field">' +
            '<label for="finDate">Date</label>' +
            '<input id="finDate" class="admin-input" type="date" value="' + todayStr + '" required>' +
            "</div>" +
            "</div>" +
            '<div class="form-actions">' +
            '<button type="button" class="admin-btn-secondary" id="cancelModalBtn">Cancel</button>' +
            '<button type="submit" class="admin-btn-primary">Save Entry</button>' +
            "</div>" +
            "</form>";

        openModal("Record Finance Entry", html, function (container) {
            container.querySelector("#cancelModalBtn").addEventListener("click", closeModal);
            container.querySelector("#modalFinanceForm").addEventListener("submit", function (e) {
                e.preventDefault();

                const payload = {
                    id: createId("fin"),
                    title: container.querySelector("#finTitle").value.trim(),
                    type: container.querySelector("#finType").value,
                    category: container.querySelector("#finCategory").value.trim(),
                    amount: Number(container.querySelector("#finAmount").value) || 0,
                    date: container.querySelector("#finDate").value
                };

                const current = loadStore(STORAGE_KEYS.finance, DEFAULTS.finance);
                saveStore(STORAGE_KEYS.finance, [payload].concat(current));
                logActivity(
                    "fa-wallet",
                    "Finance entry recorded",
                    payload.type + ": " + payload.title + " (" + formatCurrency(payload.amount) + ")"
                );
                closeModal();
                refreshAll();
                showToast("Finance record saved.");
            });
        });
    }

    if (financeTypeFilter) {
        financeTypeFilter.addEventListener("change", renderFinance);
    }

    const openAddFinanceBtn = document.getElementById("openAddFinanceBtn");
    if (openAddFinanceBtn) {
        openAddFinanceBtn.addEventListener("click", openFinanceModal);
    }


    /* ===============================
       13. WEBSITE CONTENT & SETTINGS
    ================================ */

    const websiteContentForm = document.getElementById("websiteContentForm");
    const settingsForm = document.getElementById("settingsForm");
    const resetDemoDataBtn = document.getElementById("resetDemoDataBtn");

    function renderContentAndSettings() {
        const content = loadStore(STORAGE_KEYS.content, DEFAULTS.content);
        const settings = loadStore(STORAGE_KEYS.settings, DEFAULTS.settings);

        const serviceInput = document.getElementById("contentServiceSummary");
        const scriptureInput = document.getElementById("contentScripture");
        const announcementInput = document.getElementById("contentAnnouncement");

        if (serviceInput) serviceInput.value = content.serviceSummary || "";
        if (scriptureInput) scriptureInput.value = content.scripture || "";
        if (announcementInput) announcementInput.value = content.announcement || "";

        const churchNameInput = document.getElementById("settingChurchName");
        const churchEmailInput = document.getElementById("settingChurchEmail");
        const churchPhoneInput = document.getElementById("settingChurchPhone");

        if (churchNameInput) churchNameInput.value = settings.churchName || "";
        if (churchEmailInput) churchEmailInput.value = settings.churchEmail || "";
        if (churchPhoneInput) churchPhoneInput.value = settings.churchPhone || "";
    }

    if (websiteContentForm) {
        websiteContentForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const updated = {
                serviceSummary: document.getElementById("contentServiceSummary").value.trim(),
                scripture: document.getElementById("contentScripture").value.trim(),
                announcement: document.getElementById("contentAnnouncement").value.trim()
            };

            saveStore(STORAGE_KEYS.content, updated);
            logActivity("fa-globe", "Website content updated", "Dashboard announcement and service info saved.");
            refreshAll();
            showToast("Website content updated.");
        });
    }

    if (settingsForm) {
        settingsForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const updated = {
                churchName: document.getElementById("settingChurchName").value.trim(),
                churchEmail: document.getElementById("settingChurchEmail").value.trim(),
                churchPhone: document.getElementById("settingChurchPhone").value.trim()
            };

            saveStore(STORAGE_KEYS.settings, updated);
            logActivity("fa-gear", "Settings updated", "Church contact settings saved.");
            refreshAll();
            showToast("Settings saved.");
        });
    }

    if (resetDemoDataBtn) {
        resetDemoDataBtn.addEventListener("click", function () {
            if (!confirm("Reset all admin data (events, members, ministries, cells, messages, finance, content) back to defaults?")) {
                return;
            }

            Object.keys(STORAGE_KEYS).forEach(function (k) {
                localStorage.removeItem(STORAGE_KEYS[k]);
            });

            refreshAll();
            showToast("Demo data restored to defaults.");
        });
    }


    /* ===============================
       14. QUICK ACTIONS & LOGOUT
    ================================ */

    document.querySelectorAll("[data-quick-action]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const action = btn.dataset.quickAction;

            if (action === "add-member") {
                switchSection("members");
                openMemberModal(null);
            } else if (action === "add-event") {
                switchSection("events");
                openEventModal(null);
            } else if (action === "manage-ministries") {
                switchSection("ministries");
            } else if (action === "view-messages") {
                switchSection("messages");
            }
        });
    });

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            const confirmLogout = confirm("Are you sure you want to log out?");

            if (confirmLogout) {
                sessionStorage.removeItem("ralichaLoggedIn");
                sessionStorage.removeItem("ralichaUser");
                sessionStorage.removeItem("ralichaRole");
                window.location.replace("auth.html");
            }
        });
    }


    /* ===============================
       15. INITIALIZE WORKSPACE
    ================================ */

    function refreshAll() {
        renderOverview();
        renderMembers();
        renderMinistries();
        renderEventsAdmin();
        renderCells();
        renderMessages();
        renderFinance();
        renderContentAndSettings();
    }

    refreshAll();

    const initialHash = window.location.hash.replace("#", "");
    switchSection(SECTION_TITLES[initialHash] ? initialHash : "dashboard");
})();
