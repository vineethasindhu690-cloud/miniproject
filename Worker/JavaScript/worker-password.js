(() => {
  const strings = {
    en: {
      title: "Change Temporary Password | Beedi Works",
      eyebrow: "ACCOUNT SECURITY",
      heading: "Change your temporary password",
      intro: "Set a new password before continuing to your worker workspace.",
      newPassword: "New password",
      confirmPassword: "Confirm new password",
      save: "Save password",
      logout: "Log out",
      mismatch: "The passwords do not match.",
      success: "Password updated. Opening your worker workspace…",
      tooShort: "Choose a password with at least 8 characters."
    },
    kn: {
      title: "ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      eyebrow: "ಖಾತೆಯ ಸುರಕ್ಷತೆ",
      heading: "ನಿಮ್ಮ ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ",
      intro: "ಕಾರ್ಮಿಕರ ಕಾರ್ಯಸ್ಥಳಕ್ಕೆ ಮುಂದುವರಿಯುವ ಮೊದಲು ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಿ.",
      newPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್",
      confirmPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
      save: "ಪಾಸ್‌ವರ್ಡ್ ಉಳಿಸಿ",
      logout: "ಲಾಗ್‌ಔಟ್",
      mismatch: "ಎರಡೂ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.",
      success: "ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಕಾರ್ಯಸ್ಥಳ ತೆರೆಯಲಾಗುತ್ತಿದೆ…",
      tooShort: "ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳ ಪಾಸ್‌ವರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ."
    }
  };
  const language = localStorage.getItem("beedi-worker-language") === "kn" ? "kn" : "en";
  const session = window.BeediDemo.getSession();
  const form = document.querySelector("#worker-password-change-form");
  const newPassword = document.querySelector("#new-password");
  const confirmPassword = document.querySelector("#confirm-password");
  const feedback = document.querySelector("#password-change-feedback");
  const copy = strings[language];

  if (!session || session.role !== "worker" || !session.mustChangePassword) {
    window.location.replace("../../login.html");
  } else {
    document.documentElement.lang = language;
    document.title = copy.title;
    document.querySelector("[data-i18n='eyebrow']").textContent = copy.eyebrow;
    document.querySelector("#password-change-title").textContent = copy.heading;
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
        window.BeediDemo.changeOwnTemporaryPassword(newPassword.value);
        feedback.textContent = copy.success;
        window.location.replace("worker-home.html");
      } catch (error) {
        feedback.textContent = error.message || copy.tooShort;
        feedback.classList.add("is-error");
      }
    });

    document.querySelector("#password-change-logout").addEventListener("click", () => {
      window.BeediDemo.logout();
      window.location.replace("../../login.html");
    });
  }
})();
