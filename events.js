/*
    RALICHA CHURCH EVENTS

    To add an event:
    1. Use the Admin Dashboard (#events) or copy one event object below.
    2. Change its title, date, time and details.
    3. Choose a category.
    4. Replace the image URL with another online image.

    Categories:
    worship, fellowship, outreach, growth
*/

const defaultEvents = [

    {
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
        title: "Women Ministry Convention",

        date: "2027-06-13",

        time: "10:00 AM",

        location: "Ralicha Church Grounds",

        category: "fellowship",

        description:
            "A special time of the year where women  ministry have the opportunity to connect and encourage one another. They have their one week annual convention where they are taught and encouraged to be better women of God.",

        image:
            "images/women-ministry.jpg"
    },

    {
        title: "Youth Conference",

        date: "2027-07-24",

        time: "8:30 AM",

        location: "Church Auditorium",

        category: "growth",

        description:
            "A gathering for young people to grow in faith, discover their gifts and build godly friendships.",

        image:
            "images/youth-growth.jpg"
    },

    {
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

];

const DEFAULT_EVENT_IMAGE =
    "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=85";

function getEventsList() {
    const saved = localStorage.getItem("ralichaEvents");
    if (!saved) {
        return defaultEvents;
    }

    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : defaultEvents;
    } catch (error) {
        return defaultEvents;
    }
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

    if (
        /^https?:\/\//i.test(trimmed) ||
        /^images\/[a-z0-9._/-]+$/i.test(trimmed)
    ) {
        return trimmed;
    }

    return DEFAULT_EVENT_IMAGE;
}


// GET HTML ELEMENTS

const eventsGrid = document.getElementById("eventsGrid");

const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("eventSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

let activeFilter = "all";


// FORMAT DATE

function formatEventDate(dateString) {

    const date = new Date(dateString + "T00:00:00");

    if (Number.isNaN(date.getTime())) {
        return { day: "--", month: "TBA", full: "Date to be announced" };
    }

    return {

        day: date.toLocaleDateString("en", {
            day: "2-digit"
        }),

        month: date.toLocaleDateString("en", {
            month: "short"
        }),

        full: date.toLocaleDateString("en", {
            weekday: "short",
            day: "numeric",
            month: "long",
            year: "numeric"
        })

    };

}


// CREATE EVENT CARD

function createEventCard(event) {

    const date = formatEventDate(event.date);

    const rawCategory = String(event.category || "fellowship");
    const categoryName =
        rawCategory.charAt(0).toUpperCase() +
        rawCategory.slice(1);

    return `

        <article class="event-card">

            <div class="event-image"
                 style="background-image: url('${escapeHtml(safeImageUrl(event.image))}')">

                <span class="event-category">
                    ${escapeHtml(categoryName)}
                </span>

                <div class="event-date">

                    <strong>${escapeHtml(date.day)}</strong>

                    <span>${escapeHtml(date.month)}</span>

                </div>

            </div>


            <div class="event-body">

                <div class="event-meta">
                    ${escapeHtml(date.full)}
                </div>

                <h3>${escapeHtml(event.title)}</h3>

                <p>${escapeHtml(event.description)}</p>


                <div class="event-footer">

                    <span>&#9719; ${escapeHtml(event.time)}</span>

                    <span>&#8982; ${escapeHtml(event.location)}</span>

                </div>

            </div>

        </article>

    `;

}


// DISPLAY EVENTS

function renderEvents() {

    if (!eventsGrid || !emptyState) {
        return;
    }

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";


    const filteredEvents = getEventsList()

        .filter(event => {

            return activeFilter === "all" ||
                   event.category === activeFilter;

        })

        .filter(event => {

            const searchableText = `

                ${event.title}
                ${event.description}
                ${event.location}
                ${event.category}

            `.toLowerCase();

            return searchableText.includes(searchTerm);

        })

        .sort((a, b) => {

            return new Date(a.date) - new Date(b.date);

        });


    eventsGrid.innerHTML = filteredEvents
        .map(createEventCard)
        .join("");


    emptyState.hidden = filteredEvents.length !== 0;

}


// FILTER BUTTONS

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(item => {

            item.classList.remove("active");

        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        renderEvents();

    });

});


// SEARCH EVENTS

if (searchInput) {
    searchInput.addEventListener("input", renderEvents);
}


// MOBILE NAVIGATION

const menuToggle =
    document.getElementById("menuToggle");

const navbar =
    document.getElementById("navbar");


if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("open");
    });
}


// AUTOMATIC COPYRIGHT YEAR

const currentYearElement =
    document.getElementById("currentYear");

if (currentYearElement) {
    currentYearElement.textContent =
        new Date().getFullYear();
}


// INITIAL DISPLAY

renderEvents();
