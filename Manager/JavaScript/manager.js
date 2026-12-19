(() => {
  const LANGUAGE_KEY = "beedi-worker-language";
  const translations = {
    en: {
      homeTitle: "Manager Home | Beedi Works",
      profileTitle: "Manager Profile | Beedi Works",
      workersTitle: "Worker Management | Beedi Works",
      productionTitle: "Production Monitoring | Beedi Works",
      paymentsTitle: "Wage & Payments | Beedi Works",
      reportsTitle: "Reports | Beedi Works",
      messagesTitle: "Messages & Notifications | Beedi Works",
      managerWorkspace: "MANAGER WORKSPACE",
      menuOpen: "Open manager menu",
      profile: "Manager Profile",
      workers: "Worker Management",
      production: "Production Monitoring",
      wagePayments: "Wage & Payments",
      reports: "Reports",
      messages: "Messages & Notifications",
      language: "Language",
      chooseLanguage: "Choose language",
      logout: "Log out",
      welcome: "Welcome,",
      managerId: "Manager ID",
      managerName: "Name",
      accountStatus: "Account status",
      active: "Active",
      inactive: "Inactive",
      managedWorkers: "Managed workers",
      managerNavigation: "Manager dashboard features",
      mainMenu: "MAIN MENU",
      dashboard: "Dashboard",
      pendingInspections: "Batches awaiting inspection",
      pendingApprovals: "Wage statements awaiting approval",
      profileDescription: "View your manager details.",
      workersDescription: "Register, update, and support your workers.",
      productionDescription: "Review production from your workers.",
      wagePaymentsDescription: "Record actual payments and view history.",
      reportsDescription: "Filter production and payment records.",
      messagesDescription: "Reply to your workers and review notices.",
      backHome: "Back to Manager Home",
      workerManagementIntro: "Register workers assigned to your account, update their basic details, or issue a temporary password.",
      workerName: "Worker name",
      phone: "Phone number",
      address: "Address",
      registerWorker: "Register worker",
      temporaryCredentials: "Temporary credentials — show to the worker once",
      workerId: "Worker ID",
      temporaryPassword: "Temporary password",
      temporaryPasswordNote: "The password is not shown again. The worker must change it at first login.",
      dismissCredentials: "Dismiss credentials",
      editWorker: "Edit worker details",
      cancel: "Cancel",
      saveChanges: "Save changes",
      yourWorkers: "YOUR WORKERS",
      actions: "Actions",
      noWorkers: "No workers are assigned to your account yet.",
      edit: "Edit",
      resetPassword: "Reset password",
      passwordChangeRequired: "Password change required",
      workerRegistered: "Worker registered. Show the temporary credentials now.",
      workerUpdated: "Worker details updated.",
      passwordReset: "Temporary password generated. Show it to the worker once.",
      fromDate: "From date",
      toDate: "To date",
      filterWorker: "Worker",
      allWorkers: "All workers",
      selectWorker: "Select a worker",
      applyFilters: "Apply filters",
      clearFilters: "Clear",
      batchNumber: "Batch number",
      quantity: "Quantity",
      productionDate: "Production date",
      time: "Time",
      noProduction: "No production records match these filters.",
      wageCalculation: "WAGE CALCULATION",
      actualPayments: "ACTUAL PAYMENTS",
      recordPayment: "Record a payment",
      paymentDate: "Payment date",
      amount: "Amount (INR)",
      paymentMethod: "Payment method",
      cash: "Cash",
      bankTransfer: "Bank Transfer",
      paymentStatus: "Status",
      paid: "Paid",
      pending: "Pending",
      savePayment: "Save payment",
      paymentHistory: "Payment history",
      noPayments: "No payment records are available.",
      paymentSaved: "Payment recorded.",
      sample: "sample",
      updates: "UPDATES",
      productionNotifications: "Production notifications",
      noNotifications: "No production notifications are available.",
      workerConversation: "Worker conversation",
      noMessages: "No messages yet for this worker.",
      yourReply: "Your reply",
      replyPlaceholder: "Write a reply to this worker...",
      sendReply: "Send reply",
      managerSender: "Manager",
      workerSender: "Worker",
      unreadByWorker: "Unread by worker",
      readByWorker: "Read by worker",
      notificationText: "New production from {worker} — batch {batch}.",
      markRead: "Mark read",
      unread: "Unread",
      read: "Read",
      productionReport: "Production report",
      paymentReport: "Payment report"
    },
    kn: {
      homeTitle: "ವ್ಯವಸ್ಥಾಪಕರ ಮುಖಪುಟ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      profileTitle: "ವ್ಯವಸ್ಥಾಪಕರ ವಿವರ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      workersTitle: "ಕಾರ್ಮಿಕರ ನಿರ್ವಹಣೆ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      productionTitle: "ಉತ್ಪಾದನಾ ಮೇಲ್ವಿಚಾರಣೆ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      paymentsTitle: "ವೇತನ ಮತ್ತು ಪಾವತಿಗಳು | ಬೀಡಿ ವರ್ಕ್ಸ್",
      reportsTitle: "ವರದಿಗಳು | ಬೀಡಿ ವರ್ಕ್ಸ್",
      messagesTitle: "ಸಂದೇಶಗಳು ಮತ್ತು ಅಧಿಸೂಚನೆಗಳು | ಬೀಡಿ ವರ್ಕ್ಸ್",
      managerWorkspace: "ವ್ಯವಸ್ಥಾಪಕರ ಕಾರ್ಯಸ್ಥಳ",
      menuOpen: "ವ್ಯವಸ್ಥಾಪಕರ ಮೆನು ತೆರೆಯಿರಿ",
      profile: "ವ್ಯವಸ್ಥಾಪಕರ ವಿವರ",
      workers: "ಕಾರ್ಮಿಕರ ನಿರ್ವಹಣೆ",
      production: "ಉತ್ಪಾದನಾ ಮೇಲ್ವಿಚಾರಣೆ",
      wagePayments: "ವೇತನ ಮತ್ತು ಪಾವತಿಗಳು",
      reports: "ವರದಿಗಳು",
      messages: "ಸಂದೇಶಗಳು ಮತ್ತು ಅಧಿಸೂಚನೆಗಳು",
      language: "ಭಾಷೆ",
      chooseLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      logout: "ಲಾಗ್‌ಔಟ್",
      welcome: "ಸ್ವಾಗತ,",
      managerId: "ವ್ಯವಸ್ಥಾಪಕರ ಐಡಿ",
      managerName: "ಹೆಸರು",
      accountStatus: "ಖಾತೆಯ ಸ್ಥಿತಿ",
      active: "ಸಕ್ರಿಯ",
      inactive: "ನಿಷ್ಕ್ರಿಯ",
      managedWorkers: "ನಿರ್ವಹಿಸುವ ಕಾರ್ಮಿಕರು",
      managerNavigation: "ವ್ಯವಸ್ಥಾಪಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ವೈಶಿಷ್ಟ್ಯಗಳು",
      mainMenu: "ಮುಖ್ಯ ಮೆನು",
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      pendingInspections: "ಪರಿಶೀಲನೆಗೆ ಬಾಕಿ ಇರುವ ಬ್ಯಾಚ್‌ಗಳು",
      pendingApprovals: "ಅನುಮೋದನೆಗೆ ಬಾಕಿ ಇರುವ ವೇತನ ಹೇಳಿಕೆಗಳು",
      profileDescription: "ನಿಮ್ಮ ವ್ಯವಸ್ಥಾಪಕರ ವಿವರಗಳನ್ನು ನೋಡಿ.",
      workersDescription: "ಕಾರ್ಮಿಕರನ್ನು ನೋಂದಾಯಿಸಿ, ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ ಮತ್ತು ಸಹಾಯ ಮಾಡಿ.",
      productionDescription: "ನಿಮ್ಮ ಕಾರ್ಮಿಕರ ಉತ್ಪಾದನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
      wagePaymentsDescription: "ನೈಜ ಪಾವತಿಗಳನ್ನು ದಾಖಲಿಸಿ ಮತ್ತು ಇತಿಹಾಸ ನೋಡಿ.",
      reportsDescription: "ಉತ್ಪಾದನೆ ಮತ್ತು ಪಾವತಿ ದಾಖಲೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ.",
      messagesDescription: "ಕಾರ್ಮಿಕರಿಗೆ ಉತ್ತರಿಸಿ ಮತ್ತು ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
      backHome: "ವ್ಯವಸ್ಥಾಪಕರ ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
      workerManagementIntro: "ನಿಮ್ಮ ಖಾತೆಗೆ ಸೇರಿದ ಕಾರ್ಮಿಕರನ್ನು ನೋಂದಾಯಿಸಿ, ಮೂಲ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ ಅಥವಾ ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ನೀಡಿ.",
      workerName: "ಕಾರ್ಮಿಕರ ಹೆಸರು",
      phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
      address: "ವಿಳಾಸ",
      registerWorker: "ಕಾರ್ಮಿಕರನ್ನು ನೋಂದಾಯಿಸಿ",
      temporaryCredentials: "ತಾತ್ಕಾಲಿಕ ಪ್ರವೇಶ ವಿವರಗಳು — ಕಾರ್ಮಿಕರಿಗೆ ಒಮ್ಮೆ ಮಾತ್ರ ತೋರಿಸಿ",
      workerId: "ಕಾರ್ಮಿಕರ ಐಡಿ",
      temporaryPassword: "ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್",
      temporaryPasswordNote: "ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತೆ ತೋರಿಸಲಾಗುವುದಿಲ್ಲ. ಮೊದಲ ಲಾಗಿನ್‌ನಲ್ಲಿ ಕಾರ್ಮಿಕರು ಅದನ್ನು ಬದಲಾಯಿಸಬೇಕು.",
      dismissCredentials: "ಪ್ರವೇಶ ವಿವರಗಳನ್ನು ಮುಚ್ಚಿ",
      editWorker: "ಕಾರ್ಮಿಕರ ವಿವರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ",
      cancel: "ರದ್ದುಮಾಡಿ",
      saveChanges: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
      yourWorkers: "ನಿಮ್ಮ ಕಾರ್ಮಿಕರು",
      actions: "ಕ್ರಿಯೆಗಳು",
      noWorkers: "ನಿಮ್ಮ ಖಾತೆಗೆ ಇನ್ನೂ ಕಾರ್ಮಿಕರನ್ನು ನಿಯೋಜಿಸಿಲ್ಲ.",
      edit: "ತಿದ್ದುಪಡಿ",
      resetPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
      passwordChangeRequired: "ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾವಣೆ ಅಗತ್ಯವಿದೆ",
      workerRegistered: "ಕಾರ್ಮಿಕರನ್ನು ನೋಂದಾಯಿಸಲಾಗಿದೆ. ತಾತ್ಕಾಲಿಕ ಪ್ರವೇಶ ವಿವರಗಳನ್ನು ಈಗ ತೋರಿಸಿ.",
      workerUpdated: "ಕಾರ್ಮಿಕರ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ.",
      passwordReset: "ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಲಾಗಿದೆ. ಅದನ್ನು ಕಾರ್ಮಿಕರಿಗೆ ಒಮ್ಮೆ ತೋರಿಸಿ.",
      fromDate: "ಪ್ರಾರಂಭ ದಿನಾಂಕ",
      toDate: "ಅಂತಿಮ ದಿನಾಂಕ",
      filterWorker: "ಕಾರ್ಮಿಕ",
      allWorkers: "ಎಲ್ಲಾ ಕಾರ್ಮಿಕರು",
      selectWorker: "ಕಾರ್ಮಿಕರನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      applyFilters: "ಫಿಲ್ಟರ್ ಅನ್ವಯಿಸಿ",
      clearFilters: "ತೆರವುಗೊಳಿಸಿ",
      batchNumber: "ಬ್ಯಾಚ್ ಸಂಖ್ಯೆ",
      quantity: "ಪ್ರಮಾಣ",
      productionDate: "ಉತ್ಪಾದನಾ ದಿನಾಂಕ",
      time: "ಸಮಯ",
      noProduction: "ಈ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಉತ್ಪಾದನಾ ದಾಖಲೆಗಳಿಲ್ಲ.",
      wageCalculation: "ವೇತನ ಲೆಕ್ಕಾಚಾರ",
      actualPayments: "ನೈಜ ಪಾವತಿಗಳು",
      recordPayment: "ಪಾವತಿ ದಾಖಲಿಸಿ",
      paymentDate: "ಪಾವತಿ ದಿನಾಂಕ",
      amount: "ಮೊತ್ತ (INR)",
      paymentMethod: "ಪಾವತಿ ವಿಧಾನ",
      cash: "ನಗದು",
      bankTransfer: "ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ",
      paymentStatus: "ಸ್ಥಿತಿ",
      paid: "ಪಾವತಿಸಲಾಗಿದೆ",
      pending: "ಬಾಕಿ",
      savePayment: "ಪಾವತಿ ಉಳಿಸಿ",
      paymentHistory: "ಪಾವತಿ ಇತಿಹಾಸ",
      noPayments: "ಪಾವತಿ ದಾಖಲೆಗಳಿಲ್ಲ.",
      paymentSaved: "ಪಾವತಿ ದಾಖಲಿಸಲಾಗಿದೆ.",
      sample: "ಮಾದರಿ",
      updates: "ನವೀಕರಣಗಳು",
      productionNotifications: "ಉತ್ಪಾದನಾ ಅಧಿಸೂಚನೆಗಳು",
      noNotifications: "ಉತ್ಪಾದನಾ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ.",
      workerConversation: "ಕಾರ್ಮಿಕರ ಸಂಭಾಷಣೆ",
      noMessages: "ಈ ಕಾರ್ಮಿಕರಿಗೆ ಇನ್ನೂ ಸಂದೇಶಗಳಿಲ್ಲ.",
      yourReply: "ನಿಮ್ಮ ಉತ್ತರ",
      replyPlaceholder: "ಈ ಕಾರ್ಮಿಕರಿಗೆ ಉತ್ತರ ಬರೆಯಿರಿ...",
      sendReply: "ಉತ್ತರ ಕಳುಹಿಸಿ",
      managerSender: "ವ್ಯವಸ್ಥಾಪಕ",
      workerSender: "ಕಾರ್ಮಿಕ",
      unreadByWorker: "ಕಾರ್ಮಿಕರು ಓದಿಲ್ಲ",
      readByWorker: "ಕಾರ್ಮಿಕರು ಓದಿದ್ದಾರೆ",
      notificationText: "{worker} ಅವರ ಹೊಸ ಉತ್ಪಾದನೆ — ಬ್ಯಾಚ್ {batch}.",
      markRead: "ಓದಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
      unread: "ಓದಿಲ್ಲ",
      read: "ಓದಲಾಗಿದೆ",
      productionReport: "ಉತ್ಪಾದನಾ ವರದಿ",
      paymentReport: "ಪಾವತಿ ವರದಿ"
    }
  };

  const pageTitles = {
    home: "homeTitle",
    profile: "profileTitle",
    workers: "workersTitle",
    production: "productionTitle",
    payments: "paymentsTitle",
    reports: "reportsTitle",
    messages: "messagesTitle"
  };
  let currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "kn" ? "kn" : "en";
  let currentManager = null;
  let currentWorkers = [];
  let refreshCurrentPage = () => {};

  function translate(key, values = {}) {
    const text = translations[currentLanguage][key];
    if (typeof text !== "string") {
      throw new Error(`Missing ${currentLanguage} manager translation: ${key}`);
    }
    return Object.entries(values).reduce(
      (translated, [name, value]) => translated.replaceAll(`{${name}}`, String(value)),
      text
    );
  }

  function applyTranslations() {
    const page = document.body.dataset.managerPage;
    document.documentElement.lang = currentLanguage;
    document.title = translate(pageTitles[page]);
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = translate(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = translate(element.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-language-choice]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.languageChoice === currentLanguage));
    });
  }

  function formatDate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(currentLanguage === "kn" ? "kn-IN" : "en-IN");
  }

  function formatDateTime(value) {
    return new Date(value).toLocaleString(currentLanguage === "kn" ? "kn-IN" : "en-IN");
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat(currentLanguage === "kn" ? "kn-IN" : "en-IN", {
      style: "currency",
      currency: "INR"
    }).format(Number(value));
  }

  function formatNumber(value) {
    return new Intl.NumberFormat(currentLanguage === "kn" ? "kn-IN" : "en-IN").format(Number(value));
  }

  function setFeedback(element, message, isError = false) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle("is-error", isError);
  }

  function workerName(workerId) {
    const worker = currentWorkers.find((item) => item.id === workerId);
    return worker ? worker.name : workerId;
  }

  function fillWorkerSelect(select, includeAll) {
    const selected = select.value;
    select.replaceChildren();
    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = translate(includeAll ? "allWorkers" : "selectWorker");
    select.append(firstOption);
    currentWorkers.forEach((worker) => {
      const option = document.createElement("option");
      option.value = worker.id;
      option.textContent = `${worker.id} — ${worker.name}`;
      select.append(option);
    });
    if (currentWorkers.some((worker) => worker.id === selected)) select.value = selected;
  }

  function refreshProfile() {
    currentManager = window.BeediDemo.getManagerProfile();
    currentWorkers = window.BeediDemo.getManagedWorkers();
    const name = document.querySelector("#manager-name");
    const id = document.querySelector("#manager-id");
    const count = document.querySelector("#manager-worker-count");
    if (name) name.textContent = currentManager.name;
    if (id) id.textContent = currentManager.id;
    if (count) count.textContent = formatNumber(currentManager.workerCount);
    const inspectionCount = document.querySelector("#manager-inspection-count");
    const approvalCount = document.querySelector("#manager-pending-approval-count");
    if (inspectionCount || approvalCount) {
      if (inspectionCount) {
        const uninspected = window.BeediDemo.getManagedProduction()
          .filter((record) => !record.inspection).length;
        inspectionCount.textContent = formatNumber(uninspected);
      }
      if (approvalCount) {
        const pending = window.BeediDemo.getManagedWageStatements()
          .filter((statement) => statement.status !== "Approved").length;
        approvalCount.textContent = formatNumber(pending);
      }
    }

    const profileName = document.querySelector("#manager-profile-name");
    const profileId = document.querySelector("#manager-profile-id");
    const profileStatus = document.querySelector("#manager-profile-status");
    const profileCount = document.querySelector("#manager-profile-worker-count");
    if (profileName) profileName.textContent = currentManager.name;
    if (profileId) profileId.textContent = currentManager.id;
    if (profileStatus) profileStatus.textContent = translate(currentManager.active ? "active" : "inactive");
    if (profileCount) profileCount.textContent = formatNumber(currentManager.workerCount);
  }

  function renderWorkerRows() {
    const tbody = document.querySelector("#managed-worker-rows");
    if (!tbody) return;
    currentWorkers = window.BeediDemo.getManagedWorkers();
    tbody.replaceChildren();
    document.querySelector("#managed-worker-empty").hidden = currentWorkers.length > 0;
    currentWorkers.forEach((worker) => {
      const row = document.createElement("tr");
      [worker.id, worker.name, worker.phone || "—", worker.address || "—"].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      const status = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `manager-status-badge${worker.active ? "" : " is-inactive"}`;
      badge.textContent = translate(worker.active ? "active" : "inactive");
      if (worker.mustChangePassword) {
        badge.textContent = `${badge.textContent} · ${translate("passwordChangeRequired")}`;
      }
      status.append(badge);
      row.append(status);

      const actions = document.createElement("td");
      const actionGroup = document.createElement("div");
      actionGroup.className = "manager-actions";
      const editButton = document.createElement("button");
      editButton.className = "button button-outline";
      editButton.type = "button";
      editButton.dataset.workerAction = "edit";
      editButton.dataset.workerId = worker.id;
      editButton.textContent = translate("edit");
      const resetButton = document.createElement("button");
      resetButton.className = "button button-outline";
      resetButton.type = "button";
      resetButton.dataset.workerAction = "reset";
      resetButton.dataset.workerId = worker.id;
      resetButton.textContent = translate("resetPassword");
      actionGroup.append(editButton, resetButton);
      actions.append(actionGroup);
      row.append(actions);
      tbody.append(row);
    });
  }

  function showCredentials(worker, temporaryPassword, feedback) {
    document.querySelector("#credential-worker-id").textContent = worker.id;
    document.querySelector("#credential-worker-password").textContent = temporaryPassword;
    document.querySelector("#worker-credentials").hidden = false;
    setFeedback(feedback, translate("workerRegistered"));
  }

  function initWorkerManagement() {
    const registerForm = document.querySelector("#worker-register-form");
    const editForm = document.querySelector("#worker-edit-form");
    const rows = document.querySelector("#managed-worker-rows");
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(registerForm);
      try {
        const result = window.BeediDemo.registerManagedWorker({
          name: formData.get("name"),
          phone: formData.get("phone"),
          address: formData.get("address")
        });
        registerForm.reset();
        renderWorkerRows();
        refreshProfile();
        showCredentials(result.worker, result.temporaryPassword, document.querySelector("#worker-register-feedback"));
      } catch (error) {
        setFeedback(document.querySelector("#worker-register-feedback"), error.message, true);
      }
    });

    rows.addEventListener("click", (event) => {
      const button = event.target.closest("[data-worker-action]");
      if (!button) return;
      try {
        if (button.dataset.workerAction === "edit") {
          const worker = currentWorkers.find((item) => item.id === button.dataset.workerId);
          if (!worker) throw new Error("The selected worker is not available.");
          document.querySelector("#edit-worker-id").textContent = worker.id;
          document.querySelector("#edit-worker-id-value").value = worker.id;
          document.querySelector("#edit-worker-name").value = worker.name;
          document.querySelector("#edit-worker-phone").value = worker.phone || "";
          document.querySelector("#edit-worker-address").value = worker.address || "";
          editForm.hidden = false;
          editForm.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (button.dataset.workerAction === "reset") {
          const result = window.BeediDemo.resetManagedWorkerPassword(button.dataset.workerId);
          document.querySelector("#credential-worker-id").textContent = result.worker.id;
          document.querySelector("#credential-worker-password").textContent = result.temporaryPassword;
          document.querySelector("#worker-credentials").hidden = false;
          setFeedback(document.querySelector("#worker-register-feedback"), translate("passwordReset"));
          renderWorkerRows();
        }
      } catch (error) {
        setFeedback(document.querySelector("#worker-register-feedback"), error.message, true);
      }
    });

    editForm.addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        window.BeediDemo.updateManagedWorker(
          document.querySelector("#edit-worker-id-value").value,
          {
            name: document.querySelector("#edit-worker-name").value,
            phone: document.querySelector("#edit-worker-phone").value,
            address: document.querySelector("#edit-worker-address").value
          }
        );
        editForm.hidden = true;
        renderWorkerRows();
        refreshProfile();
        setFeedback(document.querySelector("#worker-register-feedback"), translate("workerUpdated"));
      } catch (error) {
        setFeedback(document.querySelector("#worker-edit-feedback"), error.message, true);
      }
    });

    document.querySelector("#cancel-worker-edit").addEventListener("click", () => {
      editForm.reset();
      editForm.hidden = true;
      setFeedback(document.querySelector("#worker-edit-feedback"), "");
    });
    document.querySelector("#dismiss-worker-credentials").addEventListener("click", () => {
      document.querySelector("#worker-credentials").hidden = true;
      document.querySelector("#credential-worker-id").textContent = "";
      document.querySelector("#credential-worker-password").textContent = "";
    });
    refreshCurrentPage = renderWorkerRows;
    renderWorkerRows();
  }

  function renderProduction() {
    const form = document.querySelector("#production-filter-form");
    const feedback = document.querySelector("#production-filter-feedback");
    const filters = Object.fromEntries(new FormData(form).entries());
    try {
      const records = window.BeediDemo.getManagedProduction(filters);
      const tbody = document.querySelector("#production-monitor-rows");
      tbody.replaceChildren();
      document.querySelector("#production-monitor-empty").hidden = records.length > 0;
      records.forEach((record) => {
        const row = document.createElement("tr");
        [record.workerId, workerName(record.workerId), record.batchNumber, formatNumber(record.quantity), formatDate(record.productionDate), record.productionTime]
          .forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.append(cell);
          });
        const inspectionCell = document.createElement("td");
        inspectionCell.textContent = record.inspection ? "Approved" : "Not inspected";
        row.append(inspectionCell);
        const actionCell = document.createElement("td");
        const inspectButton = document.createElement("button");
        inspectButton.className = "button button-outline";
        inspectButton.type = "button";
        inspectButton.dataset.inspectProduction = record.id;
        inspectButton.textContent = record.inspection ? "Correct inspection" : "Inspect batch";
        actionCell.append(inspectButton);
        row.append(actionCell);
        tbody.append(row);
      });
      setFeedback(feedback, "");
    } catch (error) {
      setFeedback(feedback, error.message, true);
    }
  }

  function initProductionMonitoring() {
    const form = document.querySelector("#production-filter-form");
    fillWorkerSelect(document.querySelector("#production-worker-filter"), true);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      renderProduction();
    });
    document.querySelector("#clear-production-filters").addEventListener("click", () => {
      form.reset();
      renderProduction();
    });
    const inspectionForm = document.querySelector("#production-inspection-form");
    const inspectionFeedback = document.querySelector("#inspection-feedback");
    const rows = document.querySelector("#production-monitor-rows");
    rows.addEventListener("click", (event) => {
      const button = event.target.closest("[data-inspect-production]");
      if (!button) return;
      try {
        const record = window.BeediDemo.getManagedProduction().find(
          (item) => item.id === button.dataset.inspectProduction
        );
        if (!record) throw new Error("The selected production batch is not available.");
        inspectionForm.reset();
        document.querySelector("#inspection-production-id").value = record.id;
        document.querySelector("#inspection-heading").textContent =
          `${record.inspection ? "Correct inspection" : "Inspect batch"} ${record.batchNumber} — ${record.quantity}`;
        if (record.inspection) {
          ["gradeA", "gradeB", "gradeC", "rejected"].forEach((grade) => {
            inspectionForm.elements[grade].value = record.inspection[grade];
          });
        }
        inspectionForm.hidden = false;
        inspectionForm.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (error) {
        setFeedback(document.querySelector("#production-filter-feedback"), error.message, true);
      }
    });
    inspectionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(inspectionForm).entries());
      try {
        window.BeediDemo.inspectManagedProduction(
          document.querySelector("#inspection-production-id").value,
          values
        );
        inspectionForm.hidden = true;
        renderProduction();
        setFeedback(inspectionFeedback, "Inspection approved and recorded.");
      } catch (error) {
        setFeedback(inspectionFeedback, error.message, true);
      }
    });
    document.querySelector("#cancel-inspection").addEventListener("click", () => {
      inspectionForm.reset();
      inspectionForm.hidden = true;
      setFeedback(inspectionFeedback, "");
    });
    refreshCurrentPage = renderProduction;
    renderProduction();
  }

  function renderManagerWages() {
    const statements = window.BeediDemo.getManagedWageStatements();
    const tbody = document.querySelector("#manager-wage-rows");
    tbody.replaceChildren();
    document.querySelector("#manager-wage-empty").hidden = statements.length > 0;
    statements.forEach((statement) => {
      statement.batches.forEach((batch, index) => {
        const row = document.createElement("tr");
        const values = [
          `${workerName(statement.workerId)} (${statement.workerId})`,
          `${formatDate(statement.weekStart)} - ${formatDate(statement.weekEnd)}`,
          `${batch.batchNumber}${batch.isCorrection ? " (Correction adjustment)" : ""}`,
          `${batch.grades.gradeA} / ${batch.grades.gradeB} / ${batch.grades.gradeC} / ${batch.grades.rejected}`,
          `${batch.rates.gradeA} / ${batch.rates.gradeB} / ${batch.rates.gradeC} / ${batch.rates.rejected}`,
          `${batch.gradeWages.gradeA.toFixed(2)} / ${batch.gradeWages.gradeB.toFixed(2)} / ${batch.gradeWages.gradeC.toFixed(2)} / ${batch.gradeWages.rejected.toFixed(2)}`,
          batch.isCorrection
            ? `${formatCurrency(batch.wage)} adjustment; revised from ${formatCurrency(batch.previousWage)} to ${formatCurrency(batch.calculatedWage)}`
            : formatCurrency(batch.wage),
          formatCurrency(statement.totalWages),
          statement.status + (statement.supplementOf ? ` · Supplement of ${statement.supplementOf}` : "")
        ];
        values.forEach((value) => {
          const cell = document.createElement("td");
          cell.textContent = value;
          row.append(cell);
        });
        const actionCell = document.createElement("td");
        if (index === 0 && statement.status !== "Approved") {
          const approveButton = document.createElement("button");
          approveButton.className = "button button-primary";
          approveButton.type = "button";
          approveButton.dataset.approveStatement = statement.id;
          approveButton.textContent = "Approve statement";
          actionCell.append(approveButton);
        }
        row.append(actionCell);
        tbody.append(row);
      });
    });
  }

  function renderManagerPayments() {
    const payments = window.BeediDemo.getManagedPayments();
    const tbody = document.querySelector("#manager-payment-rows");
    tbody.replaceChildren();
    document.querySelector("#manager-payment-empty").hidden = payments.length > 0;
    payments.forEach((payment) => {
      const row = document.createElement("tr");
      const values = [
        payment.workerId,
        workerName(payment.workerId),
        formatDate(payment.paymentDate),
        formatCurrency(payment.amount),
        payment.method === "Bank transfer" ? translate("bankTransfer") : payment.method,
        translate(payment.status === "Paid" ? "paid" : "pending")
      ];
      if (payment.isSample) values[5] += ` (${translate("sample")})`;
      values.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      tbody.append(row);
    });
  }

  function initPayments() {
    const form = document.querySelector("#manager-payment-form");
    fillWorkerSelect(document.querySelector("#payment-worker"), false);
    const dateInput = document.querySelector("#payment-date");
    function setPaymentDate() {
      const now = new Date();
      dateInput.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    }
    setPaymentDate();
    function renderOutstanding() {
      const workerId = document.querySelector("#payment-worker").value;
      if (!workerId) {
        document.querySelector("#payment-outstanding").textContent = "Select a worker to view approved outstanding wages.";
        return;
      }
      const statements = window.BeediDemo.getManagedWageStatements()
        .filter((statement) => statement.workerId === workerId && statement.status === "Approved");
      const outstanding = statements.length
        ? Math.max(0, statements.reduce((total, statement) => total + statement.totalWages, 0) -
          window.BeediDemo.getManagedPayments().filter((payment) =>
            payment.workerId === workerId && payment.status === "Paid" && !payment.isSample
          ).reduce((total, payment) => total + Number(payment.amount), 0))
        : 0;
      document.querySelector("#payment-outstanding").textContent =
        `Approved outstanding wages: ${formatCurrency(outstanding)}. Advances are not allowed.`;
      document.querySelector("#payment-amount").max = String(outstanding);
    }
    document.querySelector("#payment-worker").addEventListener("change", renderOutstanding);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      try {
        window.BeediDemo.recordManagedPayment({
          workerId: formData.get("workerId"),
          paymentDate: formData.get("paymentDate"),
          amount: formData.get("amount"),
          method: formData.get("method")
        });
        form.reset();
        setPaymentDate();
        renderManagerPayments();
        renderOutstanding();
        setFeedback(document.querySelector("#payment-feedback"), translate("paymentSaved"));
      } catch (error) {
        setFeedback(document.querySelector("#payment-feedback"), error.message, true);
      }
    });
    refreshCurrentPage = renderManagerPayments;
    renderManagerPayments();
    renderOutstanding();
    document.querySelector("#manager-wage-rows").addEventListener("click", (event) => {
      const button = event.target.closest("[data-approve-statement]");
      if (!button) return;
      try {
        window.BeediDemo.approveManagedWageStatement(button.dataset.approveStatement);
        renderManagerWages();
        renderOutstanding();
      } catch (error) {
        setFeedback(document.querySelector("#payment-feedback"), error.message, true);
      }
    });
    renderManagerWages();
    refreshCurrentPage = () => {
      renderManagerPayments();
      renderManagerWages();
      renderOutstanding();
    };
  }

  function renderManagerNotifications() {
    const notices = window.BeediDemo.getManagerNotifications();
    const list = document.querySelector("#manager-notification-list");
    list.replaceChildren();
    document.querySelector("#manager-notifications-empty").hidden = notices.length > 0;
    notices.forEach((notice) => {
      const item = document.createElement("li");
      item.className = `manager-notification${notice.read ? "" : " is-unread"}`;
      const content = document.createElement("div");
      const text = document.createElement("p");
      text.textContent = translate("notificationText", {
        worker: notice.workerName || notice.workerId,
        batch: notice.batchNumber || notice.productionId
      });
      const time = document.createElement("time");
      time.dateTime = notice.createdAt;
      time.textContent = formatDateTime(notice.createdAt);
      content.append(text, time);
      item.append(content);
      if (!notice.read) {
        const button = document.createElement("button");
        button.className = "button button-outline";
        button.type = "button";
        button.dataset.notificationId = notice.id;
        button.textContent = translate("markRead");
        item.append(button);
      }
      list.append(item);
    });
  }

  function renderConversation(workerId) {
    const list = document.querySelector("#manager-message-list");
    const form = document.querySelector("#manager-message-form");
    const empty = document.querySelector("#manager-message-empty");
    list.replaceChildren();
    form.hidden = !workerId;
    if (!workerId) {
      empty.hidden = false;
      return;
    }
    const messages = window.BeediDemo.getManagedConversation(workerId);
    empty.hidden = messages.length > 0;
    messages.forEach((message) => {
      const item = document.createElement("li");
      item.className = `message-item${message.senderRole === "manager" ? " is-manager" : ""}`;
      const meta = document.createElement("div");
      meta.className = "message-meta";
      const sender = document.createElement("span");
      sender.className = "message-sender";
      sender.textContent = translate(message.senderRole === "manager" ? "managerSender" : "workerSender");
      const time = document.createElement("time");
      time.dateTime = message.sentAt;
      time.textContent = formatDateTime(message.sentAt);
      const status = document.createElement("span");
      status.className = "message-status";
      status.textContent = translate(message.senderRole === "manager"
        ? (message.readAt ? "readByWorker" : "unreadByWorker")
        : (message.readAt ? "read" : "unread"));
      meta.append(sender, time, status);
      if (message.isSample) {
        const sample = document.createElement("span");
        sample.className = "message-sample-label";
        sample.textContent = translate("sample");
        meta.append(sample);
      }
      const body = document.createElement("p");
      body.className = "message-body";
      body.textContent = message.text;
      item.append(meta, body);
      list.append(item);
    });
  }

  function initMessages() {
    fillWorkerSelect(document.querySelector("#conversation-worker"), false);
    const workerSelect = document.querySelector("#conversation-worker");
    workerSelect.addEventListener("change", () => {
      try {
        renderConversation(workerSelect.value);
      } catch (error) {
        setFeedback(document.querySelector("#manager-message-feedback"), error.message, true);
      }
    });
    document.querySelector("#manager-message-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = document.querySelector("#manager-message-feedback");
      const text = document.querySelector("#manager-reply").value;
      try {
        window.BeediDemo.sendManagerMessage(workerSelect.value, text);
        event.currentTarget.reset();
        renderConversation(workerSelect.value);
        setFeedback(feedback, "");
      } catch (error) {
        setFeedback(feedback, error.message, true);
      }
    });
    document.querySelector("#manager-notification-list").addEventListener("click", (event) => {
      const button = event.target.closest("[data-notification-id]");
      if (!button) return;
      try {
        window.BeediDemo.markManagerNotificationRead(button.dataset.notificationId);
        renderManagerNotifications();
      } catch (error) {
        window.alert(error.message);
      }
    });
    refreshCurrentPage = () => {
      renderManagerNotifications();
      renderConversation(workerSelect.value);
    };
    renderManagerNotifications();
    if (currentWorkers.length) workerSelect.value = currentWorkers[0].id;
    renderConversation(workerSelect.value);
  }

  function initializeMenu() {
    const toggle = document.querySelector("#manager-menu-toggle");
    const panel = document.querySelector("#manager-menu-panel");
    const languageToggle = document.querySelector("#manager-language-toggle");
    const languageOptions = document.querySelector("#manager-language-options");
    if (!toggle || !panel || !languageToggle || !languageOptions) {
      throw new Error("The manager menu could not be initialized.");
    }
    if (!panel.querySelector(".sidebar-navigation")) {
      const links = Array.from(panel.querySelectorAll("a.worker-menu-item[href]"));
      const brand = document.createElement("div");
      brand.className = "sidebar-brand";
      const mark = document.createElement("span");
      mark.className = "sidebar-brand-mark";
      mark.textContent = "BW";
      const title = document.createElement("span");
      title.textContent = "BEEDI WORKS";
      brand.append(mark, title);

      const sectionLabel = document.createElement("p");
      sectionLabel.className = "sidebar-section-label";
      sectionLabel.dataset.i18n = "mainMenu";
      sectionLabel.textContent = translate("mainMenu");

      const nav = document.createElement("nav");
      nav.className = "sidebar-navigation";
      nav.dataset.i18nAriaLabel = "managerNavigation";
      nav.setAttribute("aria-label", translate("managerNavigation"));
      const dashboardLink = document.createElement("a");
      dashboardLink.className = "worker-menu-item";
      dashboardLink.href = "manager-dashboard.html";
      dashboardLink.setAttribute("role", "menuitem");
      const dashboardLabel = document.createElement("span");
      dashboardLabel.dataset.i18n = "dashboard";
      dashboardLabel.textContent = translate("dashboard");
      dashboardLink.append(dashboardLabel);
      nav.append(dashboardLink);

      links.forEach((link) => {
        const translationKey = link.dataset.i18n;
        if (translationKey) {
          const label = document.createElement("span");
          label.dataset.i18n = translationKey;
          label.textContent = translate(translationKey);
          link.replaceChildren(label);
          delete link.dataset.i18n;
        }
        nav.append(link);
      });
      const currentPage = window.location.pathname.split("/").pop();
      nav.querySelectorAll("a").forEach((link) => {
        if (link.getAttribute("href") === currentPage) {
          link.classList.add("is-active");
          link.setAttribute("aria-current", "page");
        }
      });
      panel.prepend(nav);
      panel.prepend(sectionLabel);
      panel.prepend(brand);
    }
    function closeMenu() {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      languageOptions.hidden = true;
      languageToggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", () => {
      const opening = panel.hidden;
      panel.hidden = !opening;
      toggle.setAttribute("aria-expanded", String(opening));
      if (!opening) {
        languageOptions.hidden = true;
        languageToggle.setAttribute("aria-expanded", "false");
      }
    });
    panel.addEventListener("click", (event) => {
      const languageButton = event.target.closest("[data-language-choice]");
      if (languageButton) {
        currentLanguage = languageButton.dataset.languageChoice;
        localStorage.setItem(LANGUAGE_KEY, currentLanguage);
        applyTranslations();
        refreshProfile();
        refreshCurrentPage();
        window.dispatchEvent(new CustomEvent("manager-language-change"));
        return;
      }
      const action = event.target.closest("[data-menu-action]");
      if (!action) return;
      if (action.dataset.menuAction === "language") {
        const opening = languageOptions.hidden;
        languageOptions.hidden = !opening;
        languageToggle.setAttribute("aria-expanded", String(opening));
      } else if (action.dataset.menuAction === "logout") {
        window.BeediDemo.logout();
        window.location.replace("../../login.html");
      }
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".worker-menu")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  function initializePage() {
    const page = document.body.dataset.managerPage;
    if (page === "workers") initWorkerManagement();
    else if (page === "production") initProductionMonitoring();
    else if (page === "payments") initPayments();
    else if (page === "messages") initMessages();
  }

  window.ManagerUI = Object.freeze({
    translate,
    formatDate,
    formatCurrency,
    formatNumber,
    fillWorkerSelect,
    getWorkers: () => currentWorkers.slice(),
    setRefresh: (callback) => {
      refreshCurrentPage = callback;
    }
  });

  const session = window.BeediDemo.getSession();
  if (!session || session.role !== "manager") {
    window.location.replace("../../login.html");
  } else {
    try {
      refreshProfile();
      applyTranslations();
      initializeMenu();
      initializePage();
    } catch (error) {
      window.alert(error.message || "The manager workspace could not be opened.");
      window.BeediDemo.logout();
      window.location.replace("../../login.html");
    }
  }
})();