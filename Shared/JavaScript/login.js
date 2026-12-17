const loginForm = document.querySelector("#login-form");
const roleOptions = document.querySelectorAll('input[name="role"]');
const userId = document.querySelector("#user-id");
const userIdLabel = document.querySelector("#user-id-label");
const password = document.querySelector("#password");
const passwordToggle = document.querySelector(".password-toggle");
const languageButtons = document.querySelectorAll("[data-language]");
const LANGUAGE_KEY = "beedi-worker-language";

const translations = {
  en: {
    pageTitle: "Sign in | Beedi Works",
    languageLabel: "Choose language",
    portal: "FIELD OPERATIONS PORTAL",
    heroLineOne: "Good work",
    heroLineTwo: "starts together.",
    brandCopy: "One place for the people who make every day run smoothly.",
    panelNoteFirst: "For our workers",
    panelNoteSecond: "and the people who support them.",
    workspace: "YOUR WORKSPACE",
    welcome: "Welcome back",
    intro: "Choose your account type to sign in.",
    roleLegend: "I am signing in as",
    workerRole: "Beedi worker",
    workerDetail: "Work & earnings",
    managerRole: "Manager",
    managerDetail: "Team & operations",
    administratorRole: "Administrator",
    administratorDetail: "Accounts & access",
    workerId: "Worker ID",
    managerId: "Manager ID",
    administratorId: "Administrator ID",
    workerPlaceholder: "Enter your worker ID",
    managerPlaceholder: "Enter your manager ID",
    administratorPlaceholder: "Enter your administrator ID",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    showPassword: "Show",
    hidePassword: "Hide",
    showPasswordAria: "Show password",
    hidePasswordAria: "Hide password",
    remember: "Remember me",
    signIn: "Sign in",
    help: "Having trouble signing in?",
    helpContact: "Contact your manager.",
    footerStatement: "MADE FOR THE PEOPLE BEHIND THE WORK"
  },
  kn: {
    pageTitle: "ಲಾಗಿನ್ | ಬೀಡಿ ವರ್ಕ್ಸ್",
    languageLabel: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    portal: "ಕಾರ್ಯ ನಿರ್ವಹಣಾ ಪೋರ್ಟಲ್",
    heroLineOne: "ಒಳ್ಳೆಯ ಕೆಲಸ",
    heroLineTwo: "ಒಟ್ಟಾಗಿ ಆರಂಭವಾಗುತ್ತದೆ.",
    brandCopy: "ಪ್ರತಿದಿನದ ಕೆಲಸ ಸುಗಮವಾಗಿ ನಡೆಯಲು ಶ್ರಮಿಸುವ ಎಲ್ಲರಿಗೂ ಒಂದೇ ಸ್ಥಳ.",
    panelNoteFirst: "ನಮ್ಮ ಕಾರ್ಮಿಕರಿಗಾಗಿ",
    panelNoteSecond: "ಮತ್ತು ಅವರಿಗೆ ಬೆಂಬಲ ನೀಡುವವರಿಗಾಗಿ.",
    workspace: "ನಿಮ್ಮ ಕಾರ್ಯಸ್ಥಳ",
    welcome: "ಮತ್ತೆ ಸ್ವಾಗತ",
    intro: "ಲಾಗಿನ್ ಮಾಡಲು ನಿಮ್ಮ ಖಾತೆಯ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ.",
    roleLegend: "ನಾನು ಲಾಗಿನ್ ಆಗುತ್ತಿರುವುದು",
    workerRole: "ಬೀಡಿ ಕಾರ್ಮಿಕ",
    workerDetail: "ಕೆಲಸ ಮತ್ತು ಗಳಿಕೆ",
    managerRole: "ವ್ಯವಸ್ಥಾಪಕ",
    managerDetail: "ತಂಡ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆ",
    administratorRole: "ನಿರ್ವಾಹಕರು",
    administratorDetail: "ಖಾತೆಗಳು ಮತ್ತು ಪ್ರವೇಶ",
    workerId: "ಕಾರ್ಮಿಕರ ಐಡಿ",
    managerId: "ವ್ಯವಸ್ಥಾಪಕರ ಐಡಿ",
    administratorId: "ನಿರ್ವಾಹಕರ ಐಡಿ",
    workerPlaceholder: "ನಿಮ್ಮ ಕಾರ್ಮಿಕರ ಐಡಿ ನಮೂದಿಸಿ",
    managerPlaceholder: "ನಿಮ್ಮ ವ್ಯವಸ್ಥಾಪಕರ ಐಡಿ ನಮೂದಿಸಿ",
    administratorPlaceholder: "ನಿಮ್ಮ ನಿರ್ವಾಹಕರ ಐಡಿ ನಮೂದಿಸಿ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    passwordPlaceholder: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
    showPassword: "ತೋರಿಸಿ",
    hidePassword: "ಮರೆಮಾಡಿ",
    showPasswordAria: "ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ",
    hidePasswordAria: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ",
    remember: "ನನ್ನನ್ನು ನೆನಪಿಡಿ",
    signIn: "ಲಾಗಿನ್",
    help: "ಲಾಗಿನ್ ಮಾಡಲು ತೊಂದರೆಯೇ?",
    helpContact: "ನಿಮ್ಮ ವ್ಯವಸ್ಥಾಪಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    footerStatement: "ಕೆಲಸದ ಹಿಂದಿರುವ ಜನರಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ"
  }
};

let currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "kn" ? "kn" : "en";

function updateRoleLabels() {
  const selectedRole = document.querySelector('input[name="role"]:checked').value;
  const strings = translations[currentLanguage];
  const roleLabels = {
    worker: { label: strings.workerId, placeholder: strings.workerPlaceholder },
    manager: { label: strings.managerId, placeholder: strings.managerPlaceholder },
    administrator: { label: strings.administratorId, placeholder: strings.administratorPlaceholder }
  };
  userIdLabel.textContent = roleLabels[selectedRole].label;
  userId.placeholder = roleLabels[selectedRole].placeholder;
}

function updateLanguage(language, persist = true) {
  currentLanguage = language;
  if (persist) localStorage.setItem(LANGUAGE_KEY, language);
  const strings = translations[language];
  document.documentElement.lang = language;
  document.title = strings.pageTitle;
  document.querySelector(".language-switch").setAttribute("aria-label", strings.languageLabel);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = strings[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = strings[element.dataset.i18nPlaceholder];
  });

  const passwordLabel = password.type === "password" ? strings.showPassword : strings.hidePassword;
  passwordToggle.textContent = passwordLabel;
  passwordToggle.setAttribute("aria-label", password.type === "password" ? strings.showPasswordAria : strings.hidePasswordAria);
  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  updateRoleLabels();
}

roleOptions.forEach((option) => {
  option.addEventListener("change", updateRoleLabels);
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => updateLanguage(button.dataset.language));
});

passwordToggle.addEventListener("click", () => {
  const shouldShowPassword = password.type === "password";
  password.type = shouldShowPassword ? "text" : "password";
  const strings = translations[currentLanguage];
  const passwordLabel = shouldShowPassword ? strings.hidePassword : strings.showPassword;
  passwordToggle.textContent = passwordLabel;
  passwordToggle.setAttribute("aria-label", shouldShowPassword ? strings.hidePasswordAria : strings.showPasswordAria);
  passwordToggle.setAttribute("aria-pressed", String(shouldShowPassword));
});

updateLanguage(currentLanguage, false);

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!loginForm.reportValidity()) return;

  const selectedRole = document.querySelector('input[name="role"]:checked').value;
  const user = window.BeediDemo.authenticate(userId.value, password.value, selectedRole);
  if (!user) {
    window.alert("The ID, password, or account type is incorrect.");
    return;
  }

  if (selectedRole === "administrator") {
    window.location.href = "Administrator/HTML/administrator-dashboard.html";
  } else if (selectedRole === "manager" && user.mustChangePassword) {
    window.location.href = "Manager/HTML/manager-password-change.html";
  } else if (selectedRole === "manager") {
    window.location.href = "Manager/HTML/manager-dashboard.html";
  } else if (selectedRole === "worker" && user.mustChangePassword) {
    window.location.href = "Worker/HTML/worker-password-change.html";
  } else {
    window.location.href = "Worker/HTML/worker-home.html";
  }
});