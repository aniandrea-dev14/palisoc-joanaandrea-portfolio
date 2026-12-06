const loading = document.getElementById("loading");
const errorContainer = document.getElementById("error");
const mainContent = document.getElementById("main-content");

let allProjects = [];

/* =====================================
   LOAD PORTFOLIO DATA
===================================== */

async function loadPortfolio() {
    try {
        loading.style.display = "block";
        errorContainer.textContent = "";

        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error(
                `Failed to load JSON. Status: ${response.status}`
            );
        }

        const data = await response.json();

        renderHero(data.personalInfo);
        renderAbout(data.personalInfo);
        renderSkills(data.skills);
        renderProjects(data.projects);
        renderEducation(data.education);
        renderContact(data.personalInfo, data.socialLinks);
        renderFooter(data.personalInfo);

        allProjects = data.projects;

        loading.style.display = "none";
        mainContent.style.display = "block";

    } catch (error) {

        console.error(error);

        loading.style.display = "none";

        errorContainer.textContent =
            "Error loading portfolio data. Please check portfolio.json.";
    }
}

/* =====================================
   HERO
===================================== */

function renderHero(personalInfo) {

    const hero = document.getElementById("hero-content");

    hero.innerHTML = `
        <div class="hero-content">
            <img
                src="${personalInfo.profileImage}"
                alt="${personalInfo.fullName}"
                class="profile-image"
            >

            <div class="hero-text">
                <h1>${personalInfo.fullName}</h1>
                <h2>${personalInfo.title}</h2>
                <p>${personalInfo.tagline}</p>

                <a href="#contact" class="hero-btn">
                    Contact Me
                </a>
            </div>
        </div>
    `;
}

/* =====================================
   ABOUT
===================================== */

function renderAbout(personalInfo) {

    const about = document.getElementById("about-content");

    about.innerHTML = `
        <div class="card">

            <p>
                ${personalInfo.about}
            </p>

            <br>

            <h3>Background</h3>
            <p>${personalInfo.background}</p>

            <br>

            <h3>Interests</h3>
            <ul>
                ${personalInfo.interests
                    .map(item => `<li>${item}</li>`)
                    .join("")}
            </ul>

            <br>

            <h3>Career Goals</h3>
            <p>${personalInfo.careerGoals}</p>

        </div>
    `;
}

/* =====================================
   SKILLS
===================================== */

function renderSkills(skills) {

    const container =
        document.getElementById("skills-container");

    container.innerHTML = "";

    skills.forEach(skill => {

        const card = document.createElement("article");

        card.className = "card skill-category";

        card.innerHTML = `
            <h3>${skill.category}</h3>

            <ul>
            ${skill.items
                .map(item => `<li>${item}</li>`)
                .join("")}
            </ul>
        `;

        container.appendChild(card);
    });
}

/* =====================================
   PROJECTS
===================================== */

function renderProjects(projects) {

    const container =
        document.getElementById(
            "projects-container"
        );

    container.innerHTML = "";

    projects.forEach(project => {

        const card =
            document.createElement("article");

        card.className = "project-card";

        card.innerHTML = `
            <img
                src="${project.image}"
                alt="${project.title}"
                class="project-image"
            >

            <div class="project-content">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="tech-list">

                    ${project.technologies
                        .map(
                            tech =>
                            `<span class="tech-badge">${tech}</span>`
                        )
                        .join("")}

                </div>

                <a
                    href="${project.link}"
                    target="_blank"
                    class="project-link"
                >
                    View Project
                </a>

            </div>
        `;

        container.appendChild(card);
    });
}

/* =====================================
   EDUCATION
===================================== */

function renderEducation(education) {

    const container =
        document.getElementById(
            "education-container"
        );

    container.innerHTML = "";

    education.forEach(record => {

        const card =
            document.createElement("article");

        card.className = "card";

        card.innerHTML = `
            <h3>${record.institution}</h3>

            <p>
                <strong>Program:</strong>
                ${record.program}
            </p>

            <p>
                <strong>Academic Year:</strong>
                ${record.academicYear}
            </p>

            <p>${record.description}</p>
        `;

        container.appendChild(card);
    });
}

/* =====================================
   CONTACT
===================================== */

function renderContact(
    personalInfo,
    socialLinks
) {

    const contact =
        document.getElementById(
            "contact-content"
        );

    contact.innerHTML = `
        <p>
            Email:
            <a href="mailto:${personalInfo.email}">
                ${personalInfo.email}
            </a>
        </p>
    `;

    const socialContainer =
        document.getElementById("social-links");

    socialContainer.innerHTML = "";

    socialLinks.forEach(link => {

        socialContainer.innerHTML += `
            <a
                href="${link.url}"
                target="_blank"
                class="social-link"
            >
                ${link.platform}
            </a>
        `;
    });
}

/* =====================================
   FOOTER
===================================== */

function renderFooter(personalInfo) {

    const footer =
        document.getElementById(
            "footer-content"
        );

    footer.innerHTML = `
        © ${new Date().getFullYear()}
        ${personalInfo.fullName}
        | All Rights Reserved
    `;
}

/* =====================================
   MOBILE MENU
===================================== */

const menuToggle =
    document.getElementById("menu-toggle");

const navbar =
    document.getElementById("navbar");

menuToggle.addEventListener(
    "click",
    () => {
        navbar.classList.toggle("active");
    }
);

/* =====================================
   DARK MODE
===================================== */

const themeToggle =
    document.getElementById("theme-toggle");

themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark-mode"
        );

        themeToggle.textContent =
            document.body.classList.contains(
                "dark-mode"
            )
                ? "☀️"
                : "🌙";
    }
);

/* =====================================
   PROJECT SEARCH
===================================== */

const searchInput =
    document.getElementById(
        "project-search"
    );

searchInput.addEventListener(
    "input",
    () => {

        const searchValue =
            searchInput.value.toLowerCase();

        const filtered =
            allProjects.filter(project =>
                project.title
                    .toLowerCase()
                    .includes(searchValue)
            );

        renderProjects(filtered);
    }
);

/* =====================================
   BACK TO TOP BUTTON
===================================== */

const backToTop =
    document.getElementById(
        "back-to-top"
    );

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 300) {

            backToTop.style.display =
                "block";

        } else {

            backToTop.style.display =
                "none";
        }
    }
);

backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);

/* =====================================
   ACTIVE NAVIGATION
===================================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(
        ".navbar a"
    );

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            if (
                pageYOffset >= sectionTop
            ) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );

            if (
                link.getAttribute("href") ===
                `#${current}`
            ) {

                link.classList.add(
                    "active"
                );
            }
        });
    }
);

/* =====================================
   START APPLICATION
===================================== */

loadPortfolio();