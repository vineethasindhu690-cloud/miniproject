(() => {
  const strings = {
    en: {
      title: "Change Temporary Password | Beedi Works",
      eyebrow: "ACCOUNT SECURITY",
      heading: "Change your temporary password",
      intro: "Set a new password before continuing to your Manager workspace.",
      newPassword: "New password",
      confirmPassword: "Confirm new password",
      save: "Save password",
      logout: "Log out",
      mismatch: "The passwords do not match.",
      success: "Password updated. Opening your Manager workspace…"
    },
    kn: {
      title: "ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      eyebrow: "ಖಾತೆಯ ಸುರಕ್ಷತೆ",
      heading: "ನಿಮ್ಮ ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ",
      intro: "ವ್ಯವಸ್ಥಾಪಕರ ಕಾರ್ಯಸ್ಥಳಕ್ಕೆ ಮುಂದುವರಿಯುವ ಮೊದಲು ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಿ.",
      newPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್",
      confirmPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
      save: "ಪಾಸ್‌ವರ್ಡ್ ಉಳಿಸಿ",
      logout: "ಲಾಗ್‌ಔಟ್",
      mismatch: "ಎರಡೂ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.",
      success: "ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಕಾರ್ಯಸ್ಥಳ ತೆರೆಯಲಾಗುತ್ತಿದೆ…"
    }
  };
  const language = localStorage.getItem("beedi-worker-language") === "kn" ? "kn" : "en";
  let session;
  try {
    session = window.BeediDemo.getSession();
  } catch (error) {
    window.alert(error.message || "The Manager session could not be verified.");
    window.BeediDemo.logout();
    window.location.replace("../../login.html");
    return;
  }

  if (!session || session.role !== "manager") {
    if (session) window.BeediDemo.logout();
    window.location.replace("../../login.html");
    return;
  }
  if (!session.mustChangePassword) {
    window.location.replace("manager-dashboard.html");
    return;
  }

  const copy = strings[language];
  const form = document.querySelector("#manager-password-change-form");
  const newPassword = document.querySelector("#manager-new-password");
  const confirmPassword = document.querySelector("#manager-confirm-password");
  const feedback = document.querySelector("#manager-password-change-feedback");
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector("[data-i18n='eyebrow']").textContent = copy.eyebrow;
  document.querySelector("#manager-password-change-title").textContent = copy.heading;
  document.querySelector("[data-i18n='intro']").textContent = copy.intro;
  document.querySelector("[data-i18n='newPassword']").textContent = copy.newPassword;
  document.querySelector("[data-i18n='confirmPassword']").textContent = copy.confirmPassword;
  document.querySelector("[data-i18n='save']").textContent = copy.save;
  document.querySelector("[data-i18n='logout']").textContent = copy.logout;

  confirmPassword.addEventListener("input", () => {
    confirmPassword.setCustomValidity("");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent = "";
    feedback.classList.remove("is-error");
    confirmPassword.setCustomValidity(
      confirmPassword.value === newPassword.value ? "" : copy.mismatch
    );
    if (!form.reportValidity()) return;

    try {
      window.BeediDemo.changeOwnManagerTemporaryPassword(newPassword.value);
      feedback.textContent = copy.success;
      window.location.replace("manager-dashboard.html");
    } catch (error) {
      feedback.textContent = error.message || "The password could not be changed.";
      feedback.classList.add("is-error");
    }
  });

  document.querySelector("#manager-password-change-logout").addEventListener("click", () => {
    window.BeediDemo.logout();
    window.location.replace("../../login.html");
  });
})();
