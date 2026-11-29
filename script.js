// 1. CLASS: Represent each Project & Skill item
class Project {
  constructor(skill, project, category, url) {
    this.skill = skill;
    this.project = project;
    this.category = category;
    this.url = url;
  }

  toTableRow() {
    const row = document.createElement("tr");

    const linkHTML = this.url && this.url !== "#"
      ? `<a href="${this.url}" target="_blank" rel="noopener">View</a>`
      : "<span>In Progress</span>";

    row.innerHTML = `
      <td>${this.skill}</td>
      <td>${this.project}</td>
      <td>${this.category}</td>
      <td>${linkHTML}</td>
    `;

    return row;
  }
}

let loadedProjects = [];

// 2. ASYNC / AWAIT & PROMISES: Fetch project data dynamically from mock JSON
async function fetchProjects() {
  const mockJSON = JSON.stringify([
    {
      skill: "HTML Basics",
      project: "Game Site",
      category: "Web Dev",
      url: "https://codecademy.com"
    },
    {
      skill: "CSS Basics",
      project: "Portfolio",
      category: "Web Dev",
      url: "https://codecademy.com"
    },
    {
      skill: "Grids & Spacing",
      project: "Time Management App",
      category: "Web Dev",
      url: "https://codecademy.com"
    },
    {
      skill: "Responsive Design",
      project: "Wireframe",
      category: "Design",
      url: "#"
    },
    {
      skill: "Documentation & Debugging",
      project: "Resume",
      category: "Career",
      url: "https://sharepoint.com"
    }
  ]);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const data = JSON.parse(mockJSON);
        resolve(data.map(item => new Project(item.skill, item.project, item.category, item.url)));
      } catch (err) {
        reject(new Error("Failed to parse project JSON data."));
      }
    }, 250);
  });
}

// 3. DOM MANIPULATION: Render projects into the table
function renderProjects(selectedCategory = "all") {
  try {
    const tableBody = document.getElementById("project-table-body");
    const statusMessage = document.getElementById("status-message");

    if (!tableBody) {
      throw new Error("Could not find #project-table-body in the HTML.");
    }

    tableBody.innerHTML = "";

    const filteredProjects = loadedProjects.filter(
      item => selectedCategory === "all" || item.category === selectedCategory
    );

    if (filteredProjects.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="4">No projects found for "${selectedCategory}".</td></tr>`;
      if (statusMessage) {
        statusMessage.textContent = "Showing 0 projects.";
      }
      return;
    }

    filteredProjects.forEach(item => {
      tableBody.appendChild(item.toTableRow());
    });

    if (statusMessage) {
      statusMessage.textContent = `Showing ${filteredProjects.length} project(s).`;
    }
  } catch (error) {
    console.error("Error rendering projects:", error.message);
  }
}

// 4. INTERACTIVE FEATURE: Category filter buttons with accessibility states
function setupFilterButtons() {
  const filterButtons = document.querySelectorAll(".filter-btn[data-category]");

  filterButtons.forEach(button => {
    button.addEventListener("click", function () {
      filterButtons.forEach(btn => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      this.classList.add("active");
      this.setAttribute("aria-pressed", "true");
      const category = this.getAttribute("data-category");
      renderProjects(category);
    });
  });
}

// 5. FORM VALIDATION: Contact section validation & feedback
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    try {
      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const messageInput = document.getElementById("contact-message");

      const nameError = document.getElementById("name-error");
      const emailError = document.getElementById("email-error");
      const messageError = document.getElementById("message-error");
      const formStatus = document.getElementById("form-status");

      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      formStatus.textContent = "";
      nameInput.removeAttribute("aria-invalid");
      emailInput.removeAttribute("aria-invalid");
      messageInput.removeAttribute("aria-invalid");

      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Please enter your name (at least 2 characters).";
        nameInput.setAttribute("aria-invalid", "true");
        isValid = false;
      }

      if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.setAttribute("aria-invalid", "true");
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Please enter a message (at least 10 characters).";
        messageInput.setAttribute("aria-invalid", "true");
        isValid = false;
      }

      if (!isValid) {
        formStatus.textContent = "Please fix the errors above before sending.";
        return;
      }

      formStatus.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been sent.`;
      form.reset();
    } catch (error) {
      console.error("Form validation error:", error.message);
    }
  });
}

// 6. INITIALIZE: Load data asynchronously once DOM is ready
document.addEventListener("DOMContentLoaded", async function () {
  const statusMessage = document.getElementById("status-message");
  try {
    if (statusMessage) {
      statusMessage.textContent = "Loading projects...";
    }
    loadedProjects = await fetchProjects();
    setupFilterButtons();
    setupContactForm();
    renderProjects("all");
  } catch (error) {
    console.error("Initialization error:", error.message);
    if (statusMessage) {
      statusMessage.textContent = "Error loading projects.";
    }
  }
});
