// Dummy Events
// const events = [
//     {
//         title: "Web Development Workshop",
//         category: "Workshop",
//         date: "2026-12-15T10:00:00",
//         location: "AICT Auditorium",
//         description: "Learn modern web development with HTML, CSS and JavaScript.",
//         image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
//     },
//
//     {
//         title: "Future Tech Conference",
//         category: "Conference",
//         date: "2026-12-18T11:00:00",
//         location: "Main Conference Hall",
//         description: "Explore innovative technologies and discover the future of technology.",
//         image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87"
//     },
//
//     {
//         title: "Annual Sports Competition",
//         category: "Sports",
//         date: "2026-12-22T09:00:00",
//         location: "University Ground",
//         description: "Join an exciting day of sports, teamwork and competition.",
//         image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211"
//     }
// ];


// Display Events
function displayEvents(events) {

    const container = document.getElementById("eventsContainer");

    // Only display events on the homepage
    if (!container) {
        return;
    }

    container.innerHTML = events.map((event) => {

        return `
            <div class="overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100">

                <img 
                    src="${event.image}"
                    alt="${event.title}"
                    class="h-56 w-full object-cover"
                >

                <div class="p-6">

                    <span class="text-sm font-semibold text-purple-600">
                        ${event.category}
                    </span>

                    <h3 class="mt-3 text-xl font-bold text-gray-900">
                        ${event.title}
                    </h3>

                    <p class="mt-3 text-sm text-gray-600">
                        ${event.description}
                    </p>

                    <div class="mt-5 space-y-2 text-sm text-gray-500">

                        <p>📅 ${new Date(event.date).toLocaleString()}</p>

                        <p>📍 ${event.location}</p>

                    </div>

                </div>

            </div>
        `;

    }).join("");

}


// Fetch Events from MongoDB
async function getEvents() {

    // Do not fetch events on pages without the events container
    const container = document.getElementById("eventsContainer");

    if (!container) {
        return;
    }

    try {

        const response = await fetch(
            "http://localhost:3000/api/events/showevents"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch events");
        }

        const events = await response.json();

        console.log("Fetched events:", events);

        displayEvents(events);

    } catch (error) {

        console.log("Error fetching events:", error);

    }

}


// Call the Read function only on the homepage
if (document.getElementById("eventsContainer")) {
    getEvents();
}


// Submit Event Form
async function submitEventForm(e) {

    // Prevent page reload
    e.preventDefault();

    const form = document.getElementById("eventForm");
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;

    // Get values from form
    const eventDate = document.getElementById("date").value;

    const eventData = {
        title: document.getElementById("title").value.trim(),
        category: document.getElementById("category").value,
        date: new Date(eventDate).toISOString(),
        location: document.getElementById("location").value.trim(),
        image: document.getElementById("image").value.trim(),
        description: document.getElementById("description").value.trim()
    };

    try {

        // Prevent the form from being submitted more than once
        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        // Send event data to backend
        const response = await fetch(
            "http://localhost:3000/api/events/addevent",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(eventData)
            }
        );

        // Get response from backend
        const result = await response.json().catch(() => ({}));

        // Check if event was saved
        if (!response.ok) {
            throw new Error(result.message || "Failed to add event. Please try again.");
        }

        // Show success message
        alert(result.message || "Event added successfully!");

        // Clear the form
        form.reset();

        // Return to homepage
        window.location.href = "index.html";

    }

    catch (error) {

        console.log("Error submitting event:", error);

        alert(error.message || "Something went wrong while adding the event.");

    }

    finally {

        // Enable the button again if submission failed
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;

    }

}
