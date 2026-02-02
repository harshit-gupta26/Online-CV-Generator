// LIVE PREVIEW
document.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", updateCV);
});

function updateCV() {
  document.getElementById("cv-name").innerText =
    document.getElementById("name").value || "Your Name";

  document.getElementById("cv-contact").innerText =
    document.getElementById("email").value +
    " | " +
    document.getElementById("phone").value;

  document.getElementById("cv-summary").innerText =
    document.getElementById("summary").value;

  document.getElementById("cv-skills").innerText =
    document.getElementById("skills").value;

  document.getElementById("cv-education").innerText =
    document.getElementById("education").value;

  document.getElementById("cv-experience").innerText =
    document.getElementById("experience").value;
}

// DOWNLOAD PDF
function downloadCV() {
  html2pdf().from(document.getElementById("cv")).save("ATS_Resume.pdf");
}

// AI-STYLE SUGGESTIONS
function showSuggestions() {
  let suggestions = [];

  let summary = document.getElementById("summary").value;
  let skills = document.getElementById("skills").value;
  let experience = document.getElementById("experience").value;

  if (summary.length < 50) {
    suggestions.push("• Add a stronger professional summary (2–3 lines).");
  }

  if (!skills.includes(",")) {
    suggestions.push("• Separate skills using commas for ATS parsing.");
  }

  if (!experience.match(/\d/)) {
    suggestions.push("• Add numbers (e.g., 'Improved performance by 20%').");
  }

  if (suggestions.length === 0) {
    suggestions.push("• Your resume looks ATS-ready 👍");
  }

  document.getElementById("ai-suggestions").innerHTML =
    "<strong>AI Suggestions:</strong><br>" + suggestions.join("<br>");
}

function setTemplate(template) {
  const cv = document.getElementById("cv");
  cv.classList.remove("classic", "modern", "minimal");
  cv.classList.add(template);
}
setTemplate("classic");

function formatBullets(inputId, outputId) {
  const input = document.getElementById(inputId).value;
  const output = document.getElementById(outputId);

  output.innerHTML = "";

  if (!input.trim()) return;

  const items = input
    .split(/[\n,]/) // split by newline OR comma
    .map((item) => item.trim())
    .filter((item) => item !== "");

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    output.appendChild(li);
  });
}

document.getElementById("skills").addEventListener("input", () => {
  formatBullets("skills", "cv-skills");
});

document.getElementById("education").addEventListener("input", () => {
  formatBullets("education", "cv-education");
});

document.getElementById("experience").addEventListener("input", () => {
  formatBullets("experience", "cv-experience");
});

function saveData() {
  const data = {
    name: name.value,
    email: email.value,
    phone: phone.value,
    summary: summary.value,
    skills: skills.value,
    education: education.value,
    experience: experience.value,
  };

  localStorage.setItem("cvData", JSON.stringify(data));
}

function loadData() {
  const savedData = localStorage.getItem("cvData");
  if (!savedData) return;

  const data = JSON.parse(savedData);

  // form fields
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const phoneField = document.getElementById("phone");
  const summaryField = document.getElementById("summary");
  const skillsField = document.getElementById("skills");
  const educationField = document.getElementById("education");
  const experienceField = document.getElementById("experience");

  // preview field
  const cvName = document.getElementById("cv-name");

  nameField.value = data.name || "";
  emailField.value = data.email || "";
  phoneField.value = data.phone || "";
  summaryField.value = data.summary || "";
  skillsField.value = data.skills || "";
  educationField.value = data.education || "";
  experienceField.value = data.experience || "";

  // update preview
  cvName.textContent = nameField.value;
}

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const summaryInput = document.getElementById("summary");
const skillsInput = document.getElementById("skills");
const educationInput = document.getElementById("education");
const experienceInput = document.getElementById("experience");

function saveData() {
  const data = {
    name: nameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    summary: summaryInput.value,
    skills: skillsInput.value,
    education: educationInput.value,
    experience: experienceInput.value,
  };

  localStorage.setItem("cvData", JSON.stringify(data));
}

function loadData() {
  const savedData = localStorage.getItem("cvData");
  if (!savedData) return;

  const data = JSON.parse(savedData);

  nameInput.value = data.name || "";
  emailInput.value = data.email || "";
  phoneInput.value = data.phone || "";
  summaryInput.value = data.summary || "";
  skillsInput.value = data.skills || "";
  educationInput.value = data.education || "";
  experienceInput.value = data.experience || "";

  // Update CV preview
  document.getElementById("cv-name").textContent = nameInput.value;
  document.getElementById("cv-contact").textContent =
    emailInput.value + " | " + phoneInput.value;
  document.getElementById("cv-summary").textContent = summaryInput.value;

  formatBullets("skills", "cv-skills");
  formatBullets("education", "cv-education");
  formatBullets("experience", "cv-experience");

  updateStrength();
}

document.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    saveData();
  });
});
window.onload = loadData;

function applyJobMode() {
  const role = document.getElementById("jobRole").value;

  let summaryText = "";
  let skillsText = "";

  if (role === "frontend") {
    summaryText =
      "Frontend Developer with strong skills in building responsive and user-friendly web interfaces.";
    skillsText = "HTML, CSS, JavaScript, React, UI/UX, Responsive Design";
  }

  if (role === "backend") {
    summaryText =
      "Backend Developer experienced in server-side logic, APIs, and database management.";
    skillsText = "Node.js, Express, MongoDB, SQL, REST APIs, Authentication";
  }

  if (role === "fullstack") {
    summaryText =
      "Full Stack Developer capable of handling both frontend and backend development efficiently.";
    skillsText = "HTML, CSS, JavaScript, React, Node.js, MongoDB, APIs";
  }

  if (role === "fresher") {
    summaryText =
      "Motivated fresher eager to learn, grow, and contribute to real-world projects.";
    skillsText =
      "HTML, CSS, JavaScript, Basics of Programming, Problem Solving";
  }

  // Fill inputs
  document.getElementById("summary").value = summaryText;
  document.getElementById("skills").value = skillsText;

  // Update CV preview
  document.getElementById("cv-summary").textContent = summaryText;
  formatBullets("skills", "cv-skills");

  // Update strength & save
  updateStrength();
  saveData();
}

function togglePrintMode() {
  document.body.classList.toggle("print-mode");
}
function downloadCV() {
  document.body.classList.add("print-mode");

  const cv = document.getElementById("cv");

  html2pdf()
    .from(cv)
    .save()
    .then(() => {
      document.body.classList.remove("print-mode");
    });
}

// Change text color (paragraphs & lists)
function changeTextColor() {
  const color = document.getElementById("textColor").value;
  const cv = document.getElementById("cv");
  // Apply to paragraphs and lists
  const textElements = cv.querySelectorAll("p, li");
  textElements.forEach((el) => (el.style.color = color));
}

// Change heading color (h1, h3, h4)
function changeHeadingColor() {
  const color = document.getElementById("headingColor").value;
  const cv = document.getElementById("cv");
  const headingElements = cv.querySelectorAll("h1, h3, h4");
  headingElements.forEach((el) => (el.style.color = color));
}
function updateCV() {
  // Existing update logic
  document.getElementById("cv-name").innerText = name.value || "Your Name";
  document.getElementById("cv-contact").innerText =
    (email.value || "Email") + " | " + (phone.value || "Phone");
  document.getElementById("cv-summary").innerText = summary.value;

  // Skills, education, experience as bullet lists
  setList("cv-skills", skills.value);
  setList("cv-education", education.value);
  setList("cv-experience", experience.value);

  // Apply selected colors
  changeTextColor();
  changeHeadingColor();
}

// Helper function for bullet lists
function setList(id, text) {
  const ul = document.getElementById(id);
  ul.innerHTML = text
    .split("\n")
    .map((item) => `<li>${item}</li>`)
    .join("");
}
