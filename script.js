
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Close the mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// =====================================
// 2. LEARNING PROGRESS TABS
// =====================================

// Store the information for each learning stage
const learningStages = [
    {
        number: "01",
        title: "Registration",
        description: "Begin your journey by selecting a driving course, completing the registration form and providing the required information.",
        detail: "Our team will guide you through the registration process."
    },
    {
        number: "02",
        title: "Theory Lessons",
        description: "Learn traffic rules, road signs, road markings, vehicle safety and the responsibilities of a driver.",
        detail: "You will build the theoretical knowledge needed to drive safely."
    },
    {
        number: "03",
        title: "Practical Training",
        description: "Get behind the wheel and learn how to control the vehicle, steer, park, reverse and navigate different road situations.",
        detail: "An instructor will guide you through supervised driving exercises."
    },
    {
        number: "04",
        title: "Road Assessment",
        description: "Demonstrate your driving knowledge and practical skills through an assessment of your road awareness and vehicle control.",
        detail: "Your instructor will help you identify areas that need improvement."
    },
    {
        number: "05",
        title: "Completion",
        description: "Complete your training programme and receive guidance on the next steps towards obtaining the appropriate driving licence.",
        detail: "Remember that completing driving school does not automatically issue a driving licence."
    }
];

// Select the tab buttons
const progressTabs = document.querySelectorAll(".progress-tab");

// Select the content elements
const stageNumber = document.getElementById("stageNumber");
const stageTitle = document.getElementById("stageTitle");
const stageDescription = document.getElementById("stageDescription");
const stageDetail = document.getElementById("stageDetail");

// Function to display a learning stage
function showStage(index) {

    const stage = learningStages[index];

    // Update the content
    stageNumber.textContent = stage.number;
    stageTitle.textContent = stage.title;
    stageDescription.textContent = stage.description;
    stageDetail.textContent = stage.detail;

    // Update the stage heading
    document.querySelector(".stage-content .eyebrow").textContent =
        "STAGE " + stage.number;

    // Update active tab
    progressTabs.forEach(function(tab, tabIndex) {

        const isActive = tabIndex === index;

        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
    });
}

// Add click event to every progress tab
progressTabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        const selectedStage = Number(tab.dataset.stage);

        showStage(selectedStage);

    });

});


// =====================================
// 3. STUDENT REGISTRATION FORM
// =====================================

const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Collect student information
    const studentName = document.getElementById("studentName").value.trim();
    const studentEmail = document.getElementById("studentEmail").value.trim();
    const studentPhone = document.getElementById("studentPhone").value.trim();
    const courseChoice = document.getElementById("courseChoice").value;
    const studentMessage = document.getElementById("studentMessage").value.trim();

    // Check phone number format
    const phonePattern = /^\+?[\d\s()-]{7,20}$/;

    if (!phonePattern.test(studentPhone)) {
        formMessage.style.color = "#d62828";
        formMessage.textContent = "Please enter a valid phone number.";
        return;
    }

    // Create a student registration object
    const registration = {
        id: Date.now(),
        name: studentName,
        email: studentEmail,
        phone: studentPhone,
        course: courseChoice,
        message: studentMessage,
        date: new Date().toLocaleDateString()
    };

    // Get previously saved registrations
    let registrations = JSON.parse(
        localStorage.getItem("driveSmartRegistrations") || "[]"
    );

    // Add the new registration
    registrations.push(registration);

    // Save registrations in browser storage
    localStorage.setItem(
        "driveSmartRegistrations",
        JSON.stringify(registrations)
    );

    // Display confirmation
    formMessage.style.color = "#218838";
    formMessage.textContent =
        "Thank you, " + studentName +
        "! Your demo registration has been saved in this browser.";

    // Clear the form
    registrationForm.reset();

});


// =====================================
// 4. AUTOMATIC FOOTER YEAR
// =====================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();
