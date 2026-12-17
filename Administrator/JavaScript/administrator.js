(() => {
  const LANGUAGE_KEY = "beedi-worker-language";
  const translations = {
    en: {
      dashboardPageTitle: "Administrator Dashboard | Beedi Works",
      profilePageTitle: "Administrator Profile | Beedi Works",
      administratorWorkspace: "ADMINISTRATOR WORKSPACE",
      menuOpen: "Open Administrator menu",
      profile: "Administrator Profile",
      logout: "Log out",
      welcome: "Welcome,",
      administratorId: "Administrator ID",
      brand: "BEEDI WORKS",
      dashboardTitle: "Administrator Dashboard",
      dashboardIntro: "You are signed in to the Administrator workspace.",
      managerManagement: "Manager Management",
      backDashboard: "Back to Administrator Dashboard",
      profileTitle: "Administrator Profile",
      name: "Name",
      phone: "Phone number",
      notProvided: "Not provided",
      saveProfile: "Save profile",
      profileSaved: "Profile updated.",
      accountSecurity: "ACCOUNT SECURITY",
      changePassword: "Change password",
      passwordIntro: "Enter your current password to set a new one.",
      currentPassword: "Current password",
      newPassword: "New password",
      confirmPassword: "Confirm new password",
      savePassword: "Update password",
      passwordChanged: "Password updated.",
      currentPasswordIncorrect: "The current password is incorrect.",
      passwordMismatch: "The passwords do not match.",
      preferences: "PREFERENCES",
      language: "Language",
      languageIntro: "Choose the language used in the Administrator workspace.",
      chooseLanguage: "Choose language"
    },
    kn: {
      dashboardPageTitle: "ನಿರ್ವಾಹಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      profilePageTitle: "ನಿರ್ವಾಹಕರ ವಿವರ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      administratorWorkspace: "ನಿರ್ವಾಹಕರ ಕಾರ್ಯಸ್ಥಳ",
      menuOpen: "ನಿರ್ವಾಹಕರ ಮೆನು ತೆರೆಯಿರಿ",
      profile: "ನಿರ್ವಾಹಕರ ವಿವರ",
      logout: "ಲಾಗ್‌ಔಟ್",
      welcome: "ಸ್ವಾಗತ,",
      administratorId: "ನಿರ್ವಾಹಕರ ಐಡಿ",
      brand: "ಬೀಡಿ ವರ್ಕ್ಸ್",
      dashboardTitle: "ನಿರ್ವಾಹಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      dashboardIntro: "ನೀವು ನಿರ್ವಾಹಕರ ಕಾರ್ಯಸ್ಥಳಕ್ಕೆ ಲಾಗಿನ್ ಆಗಿದ್ದೀರಿ.",
      managerManagement: "ವ್ಯವಸ್ಥಾಪಕರ ನಿರ್ವಹಣೆ",
      backDashboard: "ನಿರ್ವಾಹಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      profileTitle: "ನಿರ್ವಾಹಕರ ವಿವರ",
      name: "ಹೆಸರು",
      phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
      notProvided: "ನಮೂದಿಸಿಲ್ಲ",
      saveProfile: "ವಿವರ ಉಳಿಸಿ",
      profileSaved: "ವಿವರ ನವೀಕರಿಸಲಾಗಿದೆ.",
      accountSecurity: "ಖಾತೆಯ ಸುರಕ್ಷತೆ",
      changePassword: "ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ",
      passwordIntro: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಲು ಪ್ರಸ್ತುತ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
      currentPassword: "ಪ್ರಸ್ತುತ ಪಾಸ್‌ವರ್ಡ್",
      newPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್",
      confirmPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
      savePassword: "ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಿ",
      passwordChanged: "ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಲಾಗಿದೆ.",
      currentPasswordIncorrect: "ಪ್ರಸ್ತುತ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.",
      passwordMismatch: "ಎರಡೂ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.",
      preferences: "ಆದ್ಯತೆಗಳು",
      language: "ಭಾಷೆ",
      languageIntro: "ನಿರ್ವಾಹಕರ ಕಾರ್ಯಸ್ಥಳದಲ್ಲಿ ಬಳಸುವ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      chooseLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ"
    }
  };
  let currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "kn" ? "kn" : "en";
  const pageTitleKeys = {
    dashboard: "dashboardPageTitle",
    profile: "profilePageTitle"
  };

  function applyTranslations() {
    const strings = translations[currentLanguage];
    const pageTitleKey = pageTitleKeys[document.body.dataset.administratorPage];
    if (pageTitleKey) document.title = strings[pageTitleKey];
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const translation = strings[element.dataset.i18n];
      if (typeof translation !== "string") {
        throw new Error(`Missing ${currentLanguage} Administrator translation: ${element.dataset.i18n}`);
      }
      element.textContent = translation;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const translation = strings[element.dataset.i18nAriaLabel];
      if (typeof translation !== "string") {
        throw new Error(`Missing ${currentLanguage} Administrator translation: ${element.dataset.i18nAriaLabel}`);
      }
      element.setAttribute("aria-label", translation);
    });
    document.querySelectorAll("[data-language-choice]").forEach((button) => {
      const isActive = button.dataset.languageChoice === currentLanguage;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  let session;
  try {
    session = window.BeediDemo.getSession();
  } catch (error) {
    window.alert(error.message || "The Administrator session could not be verified.");
    window.BeediDemo.logout();
    window.location.replace("../../login.html");
    return;
  }

  if (!session || session.role !== "administrator") {
    if (session) window.BeediDemo.logout();
    window.location.replace("../../login.html");
    return;
  }

  let administrator;
  try {
    administrator = window.BeediDemo.getAdministratorAccount();
    const name = document.querySelector("#administrator-name");
    const id = document.querySelector("#administrator-id");
    if (name) name.textContent = administrator.name;
    if (id) id.textContent = administrator.id;
  } catch (error) {
    window.alert(error.message || "The Administrator workspace could not be opened.");
    window.BeediDemo.logout();
    window.location.replace("../../login.html");
    return;
  }

  try {
    applyTranslations();
  } catch (error) {
    window.alert(error.message || "The Administrator language could not be applied.");
    return;
  }

  const logoutButton = document.querySelector("#administrator-logout");
  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      window.BeediDemo.logout();
      window.location.replace("../../login.html");
    });
  }

  function initializeMenu() {
    const toggle = document.querySelector("#administrator-menu-toggle");
    const panel = document.querySelector("#administrator-menu-panel");
    if (!toggle && !panel) return;
    if (!toggle || !panel) throw new Error("The Administrator menu could not be initialized.");

    function closeMenu() {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", () => {
      const opening = panel.hidden;
      panel.hidden = !opening;
      toggle.setAttribute("aria-expanded", String(opening));
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".worker-menu")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  function initializeLanguageSelection() {
    document.querySelectorAll("[data-language-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        currentLanguage = button.dataset.languageChoice;
        localStorage.setItem(LANGUAGE_KEY, currentLanguage);
        applyTranslations();
        if (document.body.dataset.administratorPage === "profile") {
          renderAdministratorProfile(window.BeediDemo.getAdministratorAccount());
        }
      });
    });
  }

  function setFeedback(element, message, isError = false) {
    element.textContent = message;
    element.classList.toggle("is-error", isError);
  }

  function renderAdministratorProfile(profile) {
    document.querySelector("#administrator-profile-id").textContent = profile.id;
    document.querySelector("#administrator-profile-name").textContent = profile.name;
    document.querySelector("#administrator-profile-phone").textContent = profile.phone || translations[currentLanguage].notProvided;
    document.querySelector("#administrator-name-input").value = profile.name;
    document.querySelector("#administrator-phone-input").value = profile.phone || "";
  }

  function initializeAdministratorProfile() {
    const profileForm = document.querySelector("#administrator-profile-form");
    const passwordForm = document.querySelector("#administrator-password-form");
    const confirmPassword = document.querySelector("#administrator-confirm-password");
    const profileFeedback = document.querySelector("#administrator-profile-feedback");
    const passwordFeedback = document.querySelector("#administrator-password-feedback");
    renderAdministratorProfile(administrator);

    profileForm.addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        administrator = window.BeediDemo.updateAdministratorProfile({
          name: document.querySelector("#administrator-name-input").value,
          phone: document.querySelector("#administrator-phone-input").value
        });
        renderAdministratorProfile(administrator);
        setFeedback(profileFeedback, translations[currentLanguage].profileSaved);
      } catch (error) {
        setFeedback(profileFeedback, error.message, true);
      }
    });

    confirmPassword.addEventListener("input", () => {
      confirmPassword.setCustomValidity("");
    });
    passwordForm.addEventListener("submit", (event) => {
      event.preventDefault();
      passwordFeedback.textContent = "";
      passwordFeedback.classList.remove("is-error");
      confirmPassword.setCustomValidity(
        confirmPassword.value === document.querySelector("#administrator-new-password").value
          ? ""
          : translations[currentLanguage].passwordMismatch
      );
      if (!passwordForm.reportValidity()) return;

      try {
        window.BeediDemo.changeAdministratorPassword(
          document.querySelector("#administrator-current-password").value,
          document.querySelector("#administrator-new-password").value
        );
        passwordForm.reset();
        setFeedback(passwordFeedback, translations[currentLanguage].passwordChanged);
      } catch (error) {
        const message = error.message === "The current password is incorrect."
          ? translations[currentLanguage].currentPasswordIncorrect
          : error.message;
        setFeedback(passwordFeedback, message, true);
      }
    });
  }

  function createActionButton(action, manager, label) {
    const button = document.createElement("button");
    button.className = "button button-outline";
    button.type = "button";
    button.dataset.managerAction = action;
    button.dataset.managerId = manager.id;
    button.textContent = label;
    return button;
  }

  function initializeManagerManagement() {
    const createForm = document.querySelector("#manager-create-form");
    const editForm = document.querySelector("#manager-edit-form");
    const rows = document.querySelector("#administrator-manager-rows");
    const emptyState = document.querySelector("#administrator-manager-empty");
    const actionFeedback = document.querySelector("#manager-action-feedback");
    let managers = [];

    function renderManagerRows() {
      managers = window.BeediDemo.getAdministratorManagers();
      rows.replaceChildren();
      emptyState.hidden = managers.length > 0;
      managers.forEach((manager) => {
        const row = document.createElement("tr");
        [manager.id, manager.name, manager.phone || "—", manager.address || "—"].forEach((value) => {
          const cell = document.createElement("td");
          cell.textContent = value;
          row.append(cell);
        });

        const statusCell = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = "administrator-status-badge";
        if (manager.authorized === false) {
          badge.classList.add("is-pending");
          badge.textContent = "Pending Authorization";
        } else if (manager.active) {
          badge.textContent = "Active";
        } else {
          badge.classList.add("is-inactive");
          badge.textContent = "Inactive";
        }
        statusCell.append(badge);
        row.append(statusCell);

        const actionsCell = document.createElement("td");
        const actions = document.createElement("div");
        actions.className = "administrator-actions";
        actions.append(createActionButton("edit", manager, "Edit"));
        if (manager.authorized === false) {
          actions.append(createActionButton("authorize", manager, "Authorize"));
        } else {
          actions.append(createActionButton(
            manager.active ? "deactivate" : "activate",
            manager,
            manager.active ? "Deactivate" : "Activate"
          ));
        }
        actions.append(createActionButton("reset-password", manager, "Reset password"));
        actionsCell.append(actions);
        row.append(actionsCell);
        rows.append(row);
      });
    }

    function showCredentials(manager, temporaryPassword, message) {
      document.querySelector("#credential-manager-id").textContent = manager.id;
      document.querySelector("#credential-manager-password").textContent = temporaryPassword;
      document.querySelector("#manager-credentials").hidden = false;
      setFeedback(actionFeedback, message);
    }

    createForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const details = Object.fromEntries(new FormData(createForm).entries());
      try {
        const result = window.BeediDemo.createManager(details);
        createForm.reset();
        renderManagerRows();
        showCredentials(
          result.manager,
          result.temporaryPassword,
          "Manager created. This account is pending authorization."
        );
        setFeedback(document.querySelector("#manager-create-feedback"), "");
      } catch (error) {
        setFeedback(document.querySelector("#manager-create-feedback"), error.message, true);
      }
    });

    rows.addEventListener("click", (event) => {
      const button = event.target.closest("[data-manager-action]");
      if (!button) return;
      const managerId = button.dataset.managerId;

      try {
        if (button.dataset.managerAction === "edit") {
          const manager = managers.find((item) => item.id === managerId);
          if (!manager) throw new Error("The selected manager account is not available.");
          document.querySelector("#edit-manager-id").textContent = manager.id;
          document.querySelector("#edit-manager-id-value").value = manager.id;
          document.querySelector("#edit-manager-name").value = manager.name;
          document.querySelector("#edit-manager-phone").value = manager.phone || "";
          document.querySelector("#edit-manager-address").value = manager.address || "";
          editForm.hidden = false;
          editForm.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (button.dataset.managerAction === "authorize") {
          window.BeediDemo.authorizeManager(managerId);
          renderManagerRows();
          setFeedback(actionFeedback, "Manager account authorized and activated.");
        } else if (button.dataset.managerAction === "activate") {
          window.BeediDemo.setManagerActive(managerId, true);
          renderManagerRows();
          setFeedback(actionFeedback, "Manager account activated.");
        } else if (button.dataset.managerAction === "deactivate") {
          window.BeediDemo.setManagerActive(managerId, false);
          renderManagerRows();
          setFeedback(actionFeedback, "Manager account deactivated.");
        } else if (button.dataset.managerAction === "reset-password") {
          const result = window.BeediDemo.resetManagerPassword(managerId);
          renderManagerRows();
          showCredentials(
            result.manager,
            result.temporaryPassword,
            "Temporary password generated. Show it to the Manager once."
          );
        }
      } catch (error) {
        setFeedback(actionFeedback, error.message, true);
      }
    });

    editForm.addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        window.BeediDemo.updateManager(
          document.querySelector("#edit-manager-id-value").value,
          {
            name: document.querySelector("#edit-manager-name").value,
            phone: document.querySelector("#edit-manager-phone").value,
            address: document.querySelector("#edit-manager-address").value
          }
        );
        editForm.reset();
        editForm.hidden = true;
        renderManagerRows();
        setFeedback(actionFeedback, "Manager details updated.");
      } catch (error) {
        setFeedback(actionFeedback, error.message, true);
      }
    });

    document.querySelector("#cancel-manager-edit").addEventListener("click", () => {
      editForm.reset();
      editForm.hidden = true;
      setFeedback(actionFeedback, "");
    });

    document.querySelector("#dismiss-manager-credentials").addEventListener("click", () => {
      document.querySelector("#manager-credentials").hidden = true;
      document.querySelector("#credential-manager-id").textContent = "";
      document.querySelector("#credential-manager-password").textContent = "";
    });

    try {
      renderManagerRows();
    } catch (error) {
      setFeedback(actionFeedback, error.message, true);
    }
  }

  if (document.body.dataset.administratorPage === "manager-management") {
    initializeManagerManagement();
  }
  if (document.body.dataset.administratorPage === "profile") {
    initializeAdministratorProfile();
  }
  initializeMenu();
  initializeLanguageSelection();
})();
