// Internship Data

const internships = [

{
    company: "Deloitte",
    role: "AI Developer Intern",
    location: "Hyderabad",
    stipend: 28000,
    details: "Work on modern web applications using HTML, CSS, JavaScript and React.",
    applyLink: "https://careers.deloitte.com/",
    logo: "images/deloitte.jfif"
},

{
    company: "Google",
    role: "Frontend Developer Intern",
    location: "Bangalore",
    stipend: 35000,
    details: "Work on modern web applications using HTML, CSS, JavaScript and React.",
    applyLink: "https://careers.google.com/",
    logo: "images/google.webp"
},

{
    company: "Microsoft",
    role: "Backend Developer Intern",
    location: "Hyderabad",
    stipend: 30000,
    details: "Develop backend APIs using Node.js and Express.",
    applyLink: "https://apply.careers.microsoft.com/careers?start=0&pid=1970393557021620&sort_by=timestamp",
    logo: "images/microsoft.png"
},

{
    company: "Amazon",
    role: "Cloud Intern",
    location: "Chennai",
    stipend: 25000,
    details: "Work with AWS Cloud Services and DevOps tools.",
    applyLink: "https://www.amazon.jobs/content/en/career-programs/university/internships-for-students#jobs-search",
    logo: "images/Amazon.png"
},

{
    company: "Infosys",
    role: "Java Developer Intern",
    location: "Bangalore",
    stipend: 22000,
    details: "Develop Java applications and learn Spring Boot.",
    applyLink: "https://careers.infosys.com/",
    logo: "images/infosys.png"
},

{
    company: "TCS",
    role: "Python Developer Intern",
    location: "Mumbai",
    stipend: 20000,
    details: "Develop Python applications and automate tasks.",
    applyLink: "https://careers.tcs.com/",
    logo: "images/TCS.jfif"
},

{
    company: "Wipro",
    role: "Web Developer Intern",
    location: "Remote",
    stipend: 15000,
    details: "Create responsive websites using HTML, CSS and JavaScript.",
    applyLink: "https://careers.wipro.com/",
    logo: "images/Wipro.png"
}

];

// ==========================
// Display Internships
// ==========================

function displayInternships(list) {

    const container = document.getElementById("internshipList");

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<h2>No Internship Found</h2>";
        return;
    }

    list.forEach(job => {

        container.innerHTML += `

        <div class="card">

            <img src="${job.logo}" alt="${job.company}" class="company-logo">

            <h2>${job.company}</h2>

            <p><strong>Role:</strong> ${job.role}</p>

            <p><strong>Location:</strong> ${job.location}</p>

            <p><strong>Stipend:</strong> ₹${job.stipend}/month</p>

            <button onclick="showDetails('${job.company}')">
                View Details
            </button>

            <br><br>

            <a href="${job.applyLink}" target="_blank">
                <button class="apply-btn">
                    Apply Now
                </button>
            </a>

        </div>

        `;

    });

}

// ==========================
// Filter Internships
// ==========================

function filterInternships() {

    const search = document.getElementById("searchInput").value.toLowerCase();

    const location = document.getElementById("locationFilter").value;

    const stipend = Number(document.getElementById("stipendFilter").value);

    const filtered = internships.filter(job => {

        const matchSearch =
            job.company.toLowerCase().includes(search) ||
            job.role.toLowerCase().includes(search);

        const matchLocation =
            location === "All" ||
            job.location === location;

        const matchStipend =
            job.stipend >= stipend;

        return matchSearch && matchLocation && matchStipend;

    });

    displayInternships(filtered);

}

// ==========================
// Show Company Details
// ==========================

function showDetails(company) {

    const job = internships.find(i => i.company === company);

    alert(

        "Company : " + job.company +

        "\n\nRole : " + job.role +

        "\n\nLocation : " + job.location +

        "\n\nStipend : ₹" + job.stipend +

        "\n\nDetails : " + job.details

    );

}

// ==========================
// Skill Chips & Helper Functions
// ==========================

function addSkill(skill) {
    const input = document.getElementById("skillsInput");
    const current = input.value.trim();
    if (!current) {
        input.value = skill;
    } else {
        // Check if skill already exists (case-insensitive)
        const parts = current.split(",").map(s => s.trim().toLowerCase());
        if (!parts.includes(skill.toLowerCase())) {
            input.value = current + ", " + skill;
        }
    }
    input.focus();
}

function clearSkills() {
    document.getElementById("skillsInput").value = "";
    const container = document.getElementById("aiResultContainer");
    if (container) container.style.display = "none";
}

let latestRecommendationRaw = "";

function copyRecommendation() {
    if (!latestRecommendationRaw) return;
    navigator.clipboard.writeText(latestRecommendationRaw).then(() => {
        const copyBtn = document.getElementById("copyBtn");
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = "✅ Copied!";
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
        }, 2000);
    }).catch(err => {
        alert("Failed to copy text: " + err);
    });
}

// ==========================
// AI Recommendation
// ==========================

async function getAIRecommendation() {

    const skillsInput = document.getElementById("skillsInput");
    const skills = skillsInput.value.trim();

    if (skills === "") {
        alert("Please enter at least one skill or pick from the suggestions above.");
        skillsInput.focus();
        return;
    }

    const container = document.getElementById("aiResultContainer");
    const result = document.getElementById("aiResult");
    const aiButton = document.getElementById("aiButton");

    container.style.display = "block";
    result.innerHTML = `
        <div class="ai-loading">
            <div class="spinner"></div>
            <p>Analyzing your skills and generating personalized career recommendations...</p>
        </div>
    `;

    aiButton.disabled = true;
    aiButton.classList.add("btn-disabled");

    try {

        const response = await fetch("/api/recommend", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                skills: skills
            })

        });

        const data = await response.json();

        if (response.ok && data.recommendation) {
            latestRecommendationRaw = data.recommendation;

            // Render Markdown cleanly using marked
            if (typeof marked !== "undefined" && marked.parse) {
                result.innerHTML = marked.parse(data.recommendation);
            } else {
                result.innerHTML = data.recommendation;
            }

        } else {

            const errMsg = data.error || "Unable to retrieve recommendations at this time.";
            result.innerHTML = `
                <div class="ai-error-box">
                    <strong>⚠️ Error:</strong> ${errMsg}
                    <p class="error-hint">Please check your internet connection or verify the server configuration.</p>
                </div>
            `;

        }

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <div class="ai-error-box">
                <strong>❌ Connection Failed:</strong> Unable to reach the server.
                <p class="error-hint">Ensure the Node.js server is running on port 3000.</p>
            </div>
        `;

    } finally {

        aiButton.disabled = false;
        aiButton.classList.remove("btn-disabled");

    }

}

// ==========================
// Load Internships
// ==========================

displayInternships(internships);