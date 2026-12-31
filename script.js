
/* =========================
   PROJECT DATA
========================= */

const projects = [
    {
        number: "01",
        title: "MarketPilot AI",
        category: "Agentic AI · Generative AI",
        description:
            "An agentic marketing campaign assistant combining Retrieval-Augmented Generation (RAG) with a multi-stage AI workflow. Retrieves relevant marketing knowledge and uses Gemini and LangGraph to plan, generate, review, and conditionally revise marketing campaigns.",
        technologies: [
            "Python",
            "LangGraph",
            "RAG",
            "FAISS",
            "Sentence Transformers",
            "Gemini API",
            "FastAPI",
            "Streamlit"
        ],
        github: "https://github.com/nissmmaaaa/marketpilot-ai",
        featured: true
    },

    {
        number: "02",
        title: "Projectly",
        category: "Multi-Agent AI",
        description:
            "A multi-agent AI platform that discovers and recommends research papers, datasets, GitHub repositories and learning resources based on project requirements. Uses semantic retrieval and intelligent re-ranking.",
        technologies: [
            "Python",
            "LangGraph",
            "FastAPI",
            "Gemini API",
            "BGE-M3",
            "FAISS"
        ],
        github: "https://github.com/nissmmaaaa/projectly",
        featured: true
    },

    {
        number: "03",
        title: "AeroGuard AI",
        category: "Predictive Maintenance",
        description:
            "An intelligent aircraft engine predictive maintenance system using NASA C-MAPSS turbofan engine data to estimate Remaining Useful Life (RUL), detect anomalies and support maintenance decisions.",
        technologies: [
            "Python",
            "Pandas",
            "NumPy",
            "Scikit-learn",
            "XGBoost"
        ],
        github: "https://github.com/nissmmaaaa/Aeroguard-ai",
        featured: true
    },

    {
        number: "04",
        title: "CleanSlate",
        category: "Data Science · Web Application",
        description:
            "A smart data cleaning assistant that automates missing-value handling, duplicate removal and IQR-based outlier detection. Generates interactive data quality reports and visualizations.",
        technologies: [
            "Python",
            "Pandas",
            "Streamlit"
        ],
        github: "https://github.com/nissmmaaaa/CleanSlate-SmartDataCleaningAssistant",
        featured: true
    },

    {
        number: "05",
        title: "PathForge",
        category: "Generative AI",
        description:
            "An AI-powered career guidance application that generates personalized career roadmaps based on users' skills, interests and professional goals.",
        technologies: [
            "Python",
            "FastAPI",
            "Gemini API",
            "HTML",
            "CSS"
        ],
        github: "https://github.com/nissmmaaaa/PathForge-AI-career-roadmap",
        featured: true
    },

    {
        number: "06",
        title: "AI-Based Product Return Reason Analyser",
        category: "AI Automation",
        description:
            "An n8n automation workflow that converts unstructured customer return reasons into structured, categorized data and generates product quality alerts.",
        technologies: [
            "n8n",
            "OpenAI API"
        ],
        github: "https://github.com/nissmmaaaa/AI-based-product-return-reason-analyser"
    },

    {
        number: "07",
        title: "Garden Shop Business Analysis",
        category: "Data Analytics",
        description:
            "Analyzed sales, customer, product and inventory data using SQL. Developed a three-page Power BI dashboard with DAX to generate actionable business insights.",
        technologies: [
            "MySQL",
            "SQL",
            "Power BI",
            "DAX"
        ],
        github: "https://github.com/nissmmaaaa/Garden-Shop-BA"
    },

    {
        number: "08",
        title: "Reclaimr",
        category: "Application Development",
        description:
            "A smart lost-and-found management platform that enables users to report, search and manage lost or found items through a centralized digital interface.",
        technologies: [
            "Base44"
        ],
        github: "https://github.com/nissmmaaaa/Reclaimr-Lost-Found-app"
    }
];


/* =========================
   RENDER PROJECTS
========================= */

const projectGrid = document.getElementById("projectGrid");

function renderProjects() {

    if (!projectGrid) return;

    projectGrid.innerHTML = projects.map(project => {

        return `
            <article class="project-card reveal">

                <div class="project-top">
                    <span class="project-category">
                        ${project.category}
                    </span>

                    <span class="project-number">
                        ${project.number}
                    </span>
                </div>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tech">
                    ${project.technologies.map(tech =>
                        `<span>${tech}</span>`
                    ).join("")}
                </div>

                <a
                    href="${project.github}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="project-link"
                    aria-label="View ${project.title} on GitHub"
                >
                    <span>View on GitHub</span>
                    <span class="arrow">↗</span>
                </a>

            </article>
        `;

    }).join("");

}

renderProjects();


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });

    });

}


/* =========================
   SCROLL ANIMATIONS
========================= */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


function observeElements() {

    document.querySelectorAll(
        ".section-heading, .skill-card, .timeline-item, .project-card, .research-item, .recognition-card"
    ).forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}

observeElements();


/* =========================
   FOOTER YEAR
========================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("main section[id]");

const navObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            document.querySelectorAll(".nav-links a").forEach(link => {

                link.classList.remove("active-link");

                if (
                    link.getAttribute("href") ===
                    `#${entry.target.id}`
                ) {
                    link.classList.add("active-link");
                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    navObserver.observe(section);
});
