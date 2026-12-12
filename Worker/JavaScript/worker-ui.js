(() => {
  const LANGUAGE_KEY = "beedi-worker-language";

  const translations = {
    en: {
      "page.homeTitle": "Worker Home | Beedi Works",
      "page.dashboardTitle": "Worker dashboard | Beedi Works",
      "page.profileTitle": "My Profile | Beedi Works",
      "page.workTitle": "Work Management | Beedi Works",
      "page.wagesTitle": "Wage Calculation | Beedi Works",
      "page.paymentsTitle": "Payment History | Beedi Works",
      "page.notificationsTitle": "Notifications | Beedi Works",
      "page.contactTitle": "Contact Manager | Beedi Works",
      "common.workerWorkspace": "WORKER WORKSPACE",
      "common.backHome": "Back to Home",
      "common.date": "Date",
      "common.time": "Time",
      "menu.open": "Open worker menu",
      "menu.profile": "My Profile",
      "menu.language": "Language",
      "menu.help": "Help & Support",
      "menu.logout": "Logout",
      "menu.helpContact": "Contact Manager",
      "language.choose": "Choose language",
      "profile.title": "My Profile",
      "profile.nameLabel": "Name",
      "profile.workerIdLabel": "Worker ID",
      "profile.managerIdLabel": "Assigned manager ID",
      "profile.notAssigned": "Not assigned",
      "dialog.close": "Close",
      "home.welcome": "Welcome,",
      "home.chooseSection": "Choose a section to get started.",
      "home.navigationLabel": "Worker dashboard sections",
      "home.profileDescription": "View your details",
      "home.workManagement": "Work Management",
      "home.workDescription": "Submit and review batches",
      "home.wageCalculation": "Wage Calculation",
      "home.wageDescription": "View wage details",
      "home.paymentHistory": "Payment History",
      "home.paymentDescription": "View payments and earnings",
      "home.notifications": "Notifications",
      "home.notificationsDescription": "Check updates and notices",
      "home.contactDescription": "Message your manager",
      "dashboard.greeting": "Good work,",
      "dashboard.intro": "Your production and batch history.",
      "production.summary": "Production summary",
      "production.batchCount": "Batches recorded",
      "production.totalQuantity": "Total quantity",
      "production.newRecord": "NEW RECORD",
      "production.submitTitle": "Submit a completed batch",
      "production.batchNumber": "Batch number",
      "production.quantity": "Quantity",
      "production.date": "Production date",
      "production.time": "Production time",
      "production.save": "Save production",
      "production.records": "YOUR RECORDS",
      "production.history": "Production history",
      "production.empty": "No production batches yet. Submit your first completed batch above.",
      "production.saved": "Batch saved. Your production history has been updated.",
      "payments.eyebrow": "YOUR EARNINGS",
      "payments.title": "My Payments",
      "payments.sampleNote": "Sample payment records are shown for demonstration only.",
      "payments.summary": "Payment summary",
      "payments.recent": "Most recent payment",
      "payments.noPayments": "No payments yet",
      "payments.totalEarnings": "Total earnings",
      "payments.date": "Payment date",
      "payments.amount": "Amount",
      "payments.method": "Payment method",
      "payments.status": "Status",
      "payments.empty": "No payment records yet.",
      "payments.status.Paid": "Paid",
      "payments.status.Pending": "Pending",
      "payments.method.Cash": "Cash",
      "payments.method.UPI": "UPI",
      "payments.method.Bank transfer": "Bank transfer",
      "payments.sample": "sample",
      "wages.eyebrow": "YOUR WAGES",
      "wages.unavailable": "Wage calculation is not available yet. The wage rate and calculation rules need to be set first.",
      "notifications.eyebrow": "UPDATES",
      "notifications.unavailable": "Worker notifications are not available yet. Updates will appear here when that feature is added.",
      "contact.eyebrow": "STAY IN TOUCH",
      "contact.withManager": "Your conversation with manager {managerId}.",
      "contact.sampleNote": "Sample messages are shown for demonstration only.",
      "contact.messageLabel": "Your message",
      "contact.messagePlaceholder": "Write a message to your manager...",
      "contact.send": "Send message",
      "contact.sent": "Your message has been sent to your manager.",
      "contact.conversation": "Conversation",
      "contact.messageListLabel": "Messages with your manager",
      "contact.emptyMessages": "No messages yet. Send your manager a message to start the conversation.",
      "message.you": "You",
      "message.manager": "Manager",
      "message.readByManager": "Read by manager",
      "message.unreadByManager": "Unread by manager",
      "message.read": "Read",
      "message.unread": "Unread",
      "message.sample": "Sample",
      "message.sampleText.MESSAGE-DEMO-001": "I submitted my latest production batch. Please confirm when you have reviewed it.",
      "message.sampleText.MESSAGE-DEMO-002": "Thank you. I have received your batch update.",
      "message.sampleText.MESSAGE-DEMO-003": "Could you let me know when my next assignment is ready?",
      "message.sampleText.MESSAGE-DEMO-004": "I will share an update with you soon.",
      "help.title": "Help & Support",
      "help.intro": "Use the dashboard cards to find the section you need.",
      "help.work": "Use Work Management to submit batches and review production.",
      "help.payments": "Use Payment History to review recorded payments and earnings.",
      "help.messages": "Use Contact Manager to message your assigned manager.",
      "error.workerUnavailable": "The signed-in worker account is no longer available.",
      "error.managerUnavailable": "This worker account does not have an active assigned manager.",
      "error.batchDetails": "Enter a batch number and a whole-number quantity greater than zero.",
      "error.productionDateTime": "Enter a valid production date and time.",
      "error.emptyMessage": "Write a message before sending.",
      "error.messageTooLong": "Messages must be 1,000 characters or fewer.",
      "error.workerRole": "This action requires a worker demo account.",
      "error.invalidPayments": "The saved payment records are invalid.",
      "error.invalidMessages": "The saved messages are invalid."
    },
    kn: {
      "page.homeTitle": "ಕಾರ್ಮಿಕರ ಮುಖಪುಟ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      "page.dashboardTitle": "ಕಾರ್ಮಿಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      "page.profileTitle": "ನನ್ನ ವಿವರ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      "page.workTitle": "ಕೆಲಸದ ನಿರ್ವಹಣೆ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      "page.wagesTitle": "ವೇತನ ಲೆಕ್ಕಾಚಾರ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      "page.paymentsTitle": "ಪಾವತಿ ಇತಿಹಾಸ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      "page.notificationsTitle": "ಅಧಿಸೂಚನೆಗಳು | ಬೀಡಿ ವರ್ಕ್ಸ್",
      "page.contactTitle": "ವ್ಯವಸ್ಥಾಪಕರನ್ನು ಸಂಪರ್ಕಿಸಿ | ಬೀಡಿ ವರ್ಕ್ಸ್",
      "common.workerWorkspace": "ಕಾರ್ಮಿಕರ ಕಾರ್ಯಸ್ಥಳ",
      "common.backHome": "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
      "common.date": "ದಿನಾಂಕ",
      "common.time": "ಸಮಯ",
      "menu.open": "ಕಾರ್ಮಿಕರ ಮೆನು ತೆರೆಯಿರಿ",
      "menu.profile": "ನನ್ನ ವಿವರ",
      "menu.language": "ಭಾಷೆ",
      "menu.help": "ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ",
      "menu.logout": "ಲಾಗ್‌ಔಟ್",
      "menu.helpContact": "ವ್ಯವಸ್ಥಾಪಕರನ್ನು ಸಂಪರ್ಕಿಸಿ",
      "language.choose": "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      "profile.title": "ನನ್ನ ವಿವರ",
      "profile.nameLabel": "ಹೆಸರು",
      "profile.workerIdLabel": "ಕಾರ್ಮಿಕರ ಐಡಿ",
      "profile.managerIdLabel": "ನಿಯೋಜಿತ ವ್ಯವಸ್ಥಾಪಕರ ಐಡಿ",
      "profile.notAssigned": "ನಿಯೋಜಿಸಲಾಗಿಲ್ಲ",
      "dialog.close": "ಮುಚ್ಚಿ",
      "home.welcome": "ಸ್ವಾಗತ,",
      "home.chooseSection": "ಪ್ರಾರಂಭಿಸಲು ಒಂದು ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      "home.navigationLabel": "ಕಾರ್ಮಿಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ವಿಭಾಗಗಳು",
      "home.profileDescription": "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನೋಡಿ",
      "home.workManagement": "ಕೆಲಸದ ನಿರ್ವಹಣೆ",
      "home.workDescription": "ಬ್ಯಾಚ್‌ಗಳನ್ನು ಸಲ್ಲಿಸಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ",
      "home.wageCalculation": "ವೇತನ ಲೆಕ್ಕಾಚಾರ",
      "home.wageDescription": "ವೇತನದ ವಿವರಗಳನ್ನು ನೋಡಿ",
      "home.paymentHistory": "ಪಾವತಿ ಇತಿಹಾಸ",
      "home.paymentDescription": "ಪಾವತಿಗಳು ಮತ್ತು ಗಳಿಕೆಯನ್ನು ನೋಡಿ",
      "home.notifications": "ಅಧಿಸೂಚನೆಗಳು",
      "home.notificationsDescription": "ನವೀಕರಣಗಳು ಮತ್ತು ಸೂಚನೆಗಳನ್ನು ನೋಡಿ",
      "home.contactDescription": "ವ್ಯವಸ್ಥಾಪಕರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ",
      "dashboard.greeting": "ಒಳ್ಳೆಯ ಕೆಲಸ,",
      "dashboard.intro": "ನಿಮ್ಮ ಉತ್ಪಾದನೆ ಮತ್ತು ಬ್ಯಾಚ್ ಇತಿಹಾಸ.",
      "production.summary": "ಉತ್ಪಾದನಾ ಸಾರಾಂಶ",
      "production.batchCount": "ದಾಖಲಾದ ಬ್ಯಾಚ್‌ಗಳು",
      "production.totalQuantity": "ಒಟ್ಟು ಪ್ರಮಾಣ",
      "production.newRecord": "ಹೊಸ ದಾಖಲೆ",
      "production.submitTitle": "ಪೂರ್ಣಗೊಂಡ ಬ್ಯಾಚ್ ಸಲ್ಲಿಸಿ",
      "production.batchNumber": "ಬ್ಯಾಚ್ ಸಂಖ್ಯೆ",
      "production.quantity": "ಪ್ರಮಾಣ",
      "production.date": "ಉತ್ಪಾದನಾ ದಿನಾಂಕ",
      "production.time": "ಉತ್ಪಾದನಾ ಸಮಯ",
      "production.save": "ಉತ್ಪಾದನೆ ಉಳಿಸಿ",
      "production.records": "ನಿಮ್ಮ ದಾಖಲೆಗಳು",
      "production.history": "ಉತ್ಪಾದನಾ ಇತಿಹಾಸ",
      "production.empty": "ಇನ್ನೂ ಉತ್ಪಾದನಾ ಬ್ಯಾಚ್‌ಗಳಿಲ್ಲ. ಮೇಲಿನ ಫಾರ್ಮ್ ಮೂಲಕ ನಿಮ್ಮ ಮೊದಲ ಬ್ಯಾಚ್ ಸಲ್ಲಿಸಿ.",
      "production.saved": "ಬ್ಯಾಚ್ ಉಳಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಉತ್ಪಾದನಾ ಇತಿಹಾಸವನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ.",
      "payments.eyebrow": "ನಿಮ್ಮ ಗಳಿಕೆ",
      "payments.title": "ನನ್ನ ಪಾವತಿಗಳು",
      "payments.sampleNote": "ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಮಾದರಿ ಪಾವತಿ ದಾಖಲೆಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ.",
      "payments.summary": "ಪಾವತಿ ಸಾರಾಂಶ",
      "payments.recent": "ಇತ್ತೀಚಿನ ಪಾವತಿ",
      "payments.noPayments": "ಇನ್ನೂ ಪಾವತಿಗಳಿಲ್ಲ",
      "payments.totalEarnings": "ಒಟ್ಟು ಗಳಿಕೆ",
      "payments.date": "ಪಾವತಿ ದಿನಾಂಕ",
      "payments.amount": "ಮೊತ್ತ",
      "payments.method": "ಪಾವತಿ ವಿಧಾನ",
      "payments.status": "ಸ್ಥಿತಿ",
      "payments.empty": "ಇನ್ನೂ ಪಾವತಿ ದಾಖಲೆಗಳಿಲ್ಲ.",
      "payments.status.Paid": "ಪಾವತಿಸಲಾಗಿದೆ",
      "payments.status.Pending": "ಬಾಕಿ",
      "payments.method.Cash": "ನಗದು",
      "payments.method.UPI": "UPI",
      "payments.method.Bank transfer": "ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ",
      "payments.sample": "ಮಾದರಿ",
      "wages.eyebrow": "ನಿಮ್ಮ ವೇತನ",
      "wages.unavailable": "ವೇತನ ಲೆಕ್ಕಾಚಾರ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ. ಮೊದಲು ವೇತನ ದರ ಮತ್ತು ಲೆಕ್ಕಾಚಾರದ ನಿಯಮಗಳನ್ನು ಹೊಂದಿಸಬೇಕು.",
      "notifications.eyebrow": "ನವೀಕರಣಗಳು",
      "notifications.unavailable": "ಕಾರ್ಮಿಕರ ಅಧಿಸೂಚನೆಗಳು ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ. ಈ ವೈಶಿಷ್ಟ್ಯ ಸೇರಿಸಿದಾಗ ನವೀಕರಣಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
      "contact.eyebrow": "ಸಂಪರ್ಕದಲ್ಲಿರಿ",
      "contact.withManager": "ವ್ಯವಸ್ಥಾಪಕ {managerId} ಅವರೊಂದಿಗಿನ ನಿಮ್ಮ ಸಂಭಾಷಣೆ.",
      "contact.sampleNote": "ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಮಾದರಿ ಸಂದೇಶಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ.",
      "contact.messageLabel": "ನಿಮ್ಮ ಸಂದೇಶ",
      "contact.messagePlaceholder": "ನಿಮ್ಮ ವ್ಯವಸ್ಥಾಪಕರಿಗೆ ಸಂದೇಶ ಬರೆಯಿರಿ...",
      "contact.send": "ಸಂದೇಶ ಕಳುಹಿಸಿ",
      "contact.sent": "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ವ್ಯವಸ್ಥಾಪಕರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.",
      "contact.conversation": "ಸಂಭಾಷಣೆ",
      "contact.messageListLabel": "ನಿಮ್ಮ ವ್ಯವಸ್ಥಾಪಕರೊಂದಿಗಿನ ಸಂದೇಶಗಳು",
      "contact.emptyMessages": "ಇನ್ನೂ ಸಂದೇಶಗಳಿಲ್ಲ. ಸಂಭಾಷಣೆ ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ವ್ಯವಸ್ಥಾಪಕರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ.",
      "message.you": "ನೀವು",
      "message.manager": "ವ್ಯವಸ್ಥಾಪಕ",
      "message.readByManager": "ವ್ಯವಸ್ಥಾಪಕರು ಓದಿದ್ದಾರೆ",
      "message.unreadByManager": "ವ್ಯವಸ್ಥಾಪಕರು ಇನ್ನೂ ಓದಿಲ್ಲ",
      "message.read": "ಓದಲಾಗಿದೆ",
      "message.unread": "ಓದಿಲ್ಲ",
      "message.sample": "ಮಾದರಿ",
      "message.sampleText.MESSAGE-DEMO-001": "ನಾನು ನನ್ನ ಇತ್ತೀಚಿನ ಉತ್ಪಾದನಾ ಬ್ಯಾಚ್ ಸಲ್ಲಿಸಿದ್ದೇನೆ. ನೀವು ಪರಿಶೀಲಿಸಿದಾಗ ದಯವಿಟ್ಟು ದೃಢೀಕರಿಸಿ.",
      "message.sampleText.MESSAGE-DEMO-002": "ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಬ್ಯಾಚ್ ನವೀಕರಣ ನನಗೆ ಬಂದಿದೆ.",
      "message.sampleText.MESSAGE-DEMO-003": "ನನ್ನ ಮುಂದಿನ ಕೆಲಸ ಸಿದ್ಧವಾದಾಗ ದಯವಿಟ್ಟು ತಿಳಿಸಬಹುದೇ?",
      "message.sampleText.MESSAGE-DEMO-004": "ನಾನು ಶೀಘ್ರದಲ್ಲೇ ನಿಮಗೆ ನವೀಕರಣ ಹಂಚಿಕೊಳ್ಳುತ್ತೇನೆ.",
      "help.title": "ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ",
      "help.intro": "ನಿಮಗೆ ಬೇಕಾದ ವಿಭಾಗಕ್ಕೆ ಹೋಗಲು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಕಾರ್ಡ್‌ಗಳನ್ನು ಬಳಸಿ.",
      "help.work": "ಬ್ಯಾಚ್ ಸಲ್ಲಿಸಲು ಮತ್ತು ಉತ್ಪಾದನೆ ಪರಿಶೀಲಿಸಲು ಕೆಲಸದ ನಿರ್ವಹಣೆಯನ್ನು ಬಳಸಿ.",
      "help.payments": "ದಾಖಲಾದ ಪಾವತಿಗಳು ಮತ್ತು ಗಳಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ಪಾವತಿ ಇತಿಹಾಸವನ್ನು ಬಳಸಿ.",
      "help.messages": "ನಿಮ್ಮ ನಿಯೋಜಿತ ವ್ಯವಸ್ಥಾಪಕರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಲು ವ್ಯವಸ್ಥಾಪಕರನ್ನು ಸಂಪರ್ಕಿಸಿ ಆಯ್ಕೆಮಾಡಿ.",
      "error.workerUnavailable": "ಲಾಗಿನ್ ಆಗಿರುವ ಕಾರ್ಮಿಕರ ಖಾತೆ ಈಗ ಲಭ್ಯವಿಲ್ಲ.",
      "error.managerUnavailable": "ಈ ಕಾರ್ಮಿಕ ಖಾತೆಗೆ ಸಕ್ರಿಯ ವ್ಯವಸ್ಥಾಪಕರನ್ನು ನಿಯೋಜಿಸಿಲ್ಲ.",
      "error.batchDetails": "ಬ್ಯಾಚ್ ಸಂಖ್ಯೆ ಮತ್ತು ಶೂನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಪೂರ್ಣ ಸಂಖ್ಯೆಯ ಪ್ರಮಾಣ ನಮೂದಿಸಿ.",
      "error.productionDateTime": "ಮಾನ್ಯ ಉತ್ಪಾದನಾ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ ನಮೂದಿಸಿ.",
      "error.emptyMessage": "ಕಳುಹಿಸುವ ಮೊದಲು ಸಂದೇಶ ಬರೆಯಿರಿ.",
      "error.messageTooLong": "ಸಂದೇಶವು 1,000 ಅಕ್ಷರಗಳು ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.",
      "error.workerRole": "ಈ ಕ್ರಮಕ್ಕೆ ಕಾರ್ಮಿಕರ ಡೆಮೊ ಖಾತೆ ಅಗತ್ಯವಿದೆ.",
      "error.invalidPayments": "ಉಳಿಸಿದ ಪಾವತಿ ದಾಖಲೆಗಳು ಅಮಾನ್ಯವಾಗಿವೆ.",
      "error.invalidMessages": "ಉಳಿಸಿದ ಸಂದೇಶಗಳು ಅಮಾನ್ಯವಾಗಿವೆ."
    }
  };

  const errorKeys = {
    "The signed-in worker account is no longer available.": "error.workerUnavailable",
    "This worker account does not have an active assigned manager.": "error.managerUnavailable",
    "Enter a batch number and a whole-number quantity greater than zero.": "error.batchDetails",
    "Enter a valid production date and time.": "error.productionDateTime",
    "Write a message before sending.": "error.emptyMessage",
    "Messages must be 1,000 characters or fewer.": "error.messageTooLong",
    "This action requires a worker demo account.": "error.workerRole",
    "The saved payment records are invalid.": "error.invalidPayments",
    "The saved messages are invalid.": "error.invalidMessages"
  };

  let currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "kn" ? "kn" : "en";

  function translate(key, values = {}) {
    const text = translations[currentLanguage][key];
    if (typeof text !== "string") {
      throw new Error(`Missing ${currentLanguage} translation: ${key}`);
    }
    return Object.entries(values).reduce(
      (translated, [name, value]) => translated.replaceAll(`{${name}}`, String(value)),
      text
    );
  }

  function applyTranslations() {
    const pageName = document.body.dataset.workerPage;
    document.documentElement.lang = currentLanguage;
    const pageTitleKey = `page.${pageName === "work-management" ? "work" : pageName === "wage-calculation" ? "wages" : pageName === "payment-history" ? "payments" : pageName}Title`;
    document.title = translate(pageTitleKey);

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

  function setLanguage(language) {
    if (!Object.prototype.hasOwnProperty.call(translations, language)) {
      throw new Error(`Unsupported worker language: ${language}`);
    }
    currentLanguage = language;
    localStorage.setItem(LANGUAGE_KEY, language);
    applyTranslations();
    window.dispatchEvent(new CustomEvent("worker-language-change", { detail: { language } }));
  }

  function closeMenu(toggle, panel, languageToggle, languageOptions) {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    languageOptions.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
  }

  function init(worker) {
    const menuToggle = document.querySelector("#worker-menu-toggle");
    const menuPanel = document.querySelector("#worker-menu-panel");
    const languageToggle = document.querySelector("#language-menu-toggle");
    const languageOptions = document.querySelector("#worker-language-options");
    const profileDialog = document.querySelector("#worker-profile-dialog");
    const helpDialog = document.querySelector("#worker-help-dialog");

    if (!menuToggle || !menuPanel || !languageToggle || !languageOptions || !profileDialog || !helpDialog) {
      throw new Error("The worker menu could not be initialized.");
    }

    document.querySelector("#menu-worker-name").textContent = worker.name;
    document.querySelector("#menu-worker-id").textContent = worker.id;
    document.querySelector("#menu-manager-id").textContent = worker.managerId || translate("profile.notAssigned");
    const helpContactLink = helpDialog.querySelector(".worker-help-link");
    helpContactLink.href = "contact-manager.html";

    applyTranslations();

    menuToggle.addEventListener("click", () => {
      const isOpening = menuPanel.hidden;
      menuPanel.hidden = !isOpening;
      menuToggle.setAttribute("aria-expanded", String(isOpening));
      if (!isOpening) {
        languageOptions.hidden = true;
        languageToggle.setAttribute("aria-expanded", "false");
      }
    });

    menuPanel.addEventListener("click", (event) => {
      const languageButton = event.target.closest("[data-language-choice]");
      if (languageButton) {
        setLanguage(languageButton.dataset.languageChoice);
        return;
      }

      const action = event.target.closest("[data-menu-action]");
      if (!action) return;

      if (action.dataset.menuAction === "language") {
        const isOpening = languageOptions.hidden;
        languageOptions.hidden = !isOpening;
        languageToggle.setAttribute("aria-expanded", String(isOpening));
      } else if (action.dataset.menuAction === "profile") {
        closeMenu(menuToggle, menuPanel, languageToggle, languageOptions);
        profileDialog.showModal();
      } else if (action.dataset.menuAction === "help") {
        closeMenu(menuToggle, menuPanel, languageToggle, languageOptions);
        helpDialog.showModal();
      } else if (action.dataset.menuAction === "logout") {
        window.BeediDemo.logout();
        window.location.replace("../../login.html");
      }
    });

    document.querySelectorAll("[data-dialog-close]").forEach((button) => {
      button.addEventListener("click", () => button.closest("dialog").close());
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".worker-menu")) {
        closeMenu(menuToggle, menuPanel, languageToggle, languageOptions);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu(menuToggle, menuPanel, languageToggle, languageOptions);
      }
    });
  }

  function formatDate(date) {
    const [year, month, day] = date.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(currentLanguage === "kn" ? "kn-IN" : "en-IN");
  }

  function formatDateTime(timestamp) {
    return new Date(timestamp).toLocaleString(currentLanguage === "kn" ? "kn-IN" : "en-IN");
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat(currentLanguage === "kn" ? "kn-IN" : "en-IN", {
      style: "currency",
      currency: "INR"
    }).format(amount);
  }

  function formatNumber(value) {
    return new Intl.NumberFormat(currentLanguage === "kn" ? "kn-IN" : "en-IN").format(value);
  }

  function paymentStatus(status) {
    const key = `payments.status.${status}`;
    return translations[currentLanguage][key] || status;
  }

  function paymentMethod(method) {
    const key = `payments.method.${method}`;
    return translations[currentLanguage][key] || method;
  }

  function messageText(message) {
    const key = `message.sampleText.${message.id}`;
    if (message.isSample && translations[currentLanguage][key]) {
      return translations[currentLanguage][key];
    }
    return message.text;
  }

  function errorMessage(error) {
    const message = error && error.message ? error.message : String(error);
    const key = errorKeys[message];
    return key ? translate(key) : message;
  }

  window.WorkerUI = Object.freeze({
    init,
    translate,
    formatDate,
    formatDateTime,
    formatCurrency,
    formatNumber,
    paymentStatus,
    paymentMethod,
    messageText,
    errorMessage
  });
})();
