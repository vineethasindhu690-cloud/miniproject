const productionForm = document.querySelector("#production-form");
const historyBody = document.querySelector("#production-history");
const emptyHistory = document.querySelector("#empty-history");
const formMessage = document.querySelector("#form-message");
const dateInput = document.querySelector("#production-date");
const timeInput = document.querySelector("#production-time");
const paymentHistoryBody = document.querySelector("#payment-history");
const emptyPayments = document.querySelector("#empty-payments");
const messageForm = document.querySelector("#message-form");
const messageInput = document.querySelector("#manager-message");
const messageFormFeedback = document.querySelector("#message-form-feedback");
const messageList = document.querySelector("#message-list");
const emptyMessages = document.querySelector("#empty-messages");

function setCurrentDateAndTime() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  dateInput.value = localDate.toISOString().slice(0, 10);
  timeInput.value = localDate.toISOString().slice(11, 16);
}

function formatDate(date) {
  return window.WorkerUI.formatDate(date);
}

function addCell(row, value) {
  const cell = document.createElement("td");
  cell.textContent = value;
  row.append(cell);
}

function renderPayments(payments) {
  const totalEarnings = payments.reduce((total, payment) => total + Number(payment.amount), 0);
  document.querySelector("#total-earnings").textContent = window.WorkerUI.formatCurrency(totalEarnings);

  const mostRecentPayment = payments[0];
  document.querySelector("#most-recent-payment-amount").textContent = mostRecentPayment
    ? window.WorkerUI.formatCurrency(mostRecentPayment.amount)
    : "—";
  document.querySelector("#most-recent-payment-date").textContent = mostRecentPayment
    ? formatDate(mostRecentPayment.paymentDate)
    : window.WorkerUI.translate("payments.noPayments");

  paymentHistoryBody.replaceChildren();
  emptyPayments.hidden = payments.length > 0;
  payments.forEach((payment) => {
    const row = document.createElement("tr");
    addCell(row, formatDate(payment.paymentDate));
    addCell(row, window.WorkerUI.formatCurrency(payment.amount));
    addCell(row, window.WorkerUI.paymentMethod(payment.method));
    const status = window.WorkerUI.paymentStatus(payment.status);
    addCell(row, payment.isSample
      ? `${status} (${window.WorkerUI.translate("payments.sample")})`
      : status);
    paymentHistoryBody.append(row);
  });
}

function formatMessageDateTime(timestamp) {
  return window.WorkerUI.formatDateTime(timestamp);
}

function renderMessages(messages) {
  messageList.replaceChildren();
  emptyMessages.hidden = messages.length > 0;

  messages.forEach((message) => {
    const item = document.createElement("li");
    item.classList.add("message-item");
    if (message.senderRole === "manager") item.classList.add("is-manager");

    const meta = document.createElement("div");
    meta.className = "message-meta";

    const sender = document.createElement("span");
    sender.className = "message-sender";
    sender.textContent = window.WorkerUI.translate(
      message.senderRole === "worker" ? "message.you" : "message.manager"
    );

    const timestamp = document.createElement("time");
    timestamp.dateTime = message.sentAt;
    timestamp.textContent = formatMessageDateTime(message.sentAt);

    const status = document.createElement("span");
    status.className = "message-status";
    status.textContent = message.senderRole === "worker"
      ? window.WorkerUI.translate(message.readAt ? "message.readByManager" : "message.unreadByManager")
      : window.WorkerUI.translate(message.readAt ? "message.read" : "message.unread");

    meta.append(sender, timestamp, status);
    if (message.isSample) {
      const sampleLabel = document.createElement("span");
      sampleLabel.className = "message-sample-label";
      sampleLabel.textContent = window.WorkerUI.translate("message.sample");
      meta.append(sampleLabel);
    }

    const body = document.createElement("p");
    body.className = "message-body";
    body.textContent = window.WorkerUI.messageText(message);

    item.append(meta, body);
    messageList.append(item);
  });
}

function renderDashboard() {
  const worker = window.BeediDemo.getWorkerProfile();
  const workerName = document.querySelector("#worker-name");
  const workerId = document.querySelector("#worker-id");
  if (workerName) workerName.textContent = worker.name;
  if (workerId) workerId.textContent = worker.id;

  if (historyBody) {
    const records = window.BeediDemo.getMyProductionRecords();
    document.querySelector("#batch-count").textContent = window.WorkerUI.formatNumber(records.length);
    document.querySelector("#total-quantity").textContent = window.WorkerUI.formatNumber(
      records.reduce((total, record) => total + record.quantity, 0)
    );
    historyBody.replaceChildren();
    emptyHistory.hidden = records.length > 0;
    records.forEach((record) => {
      const row = document.createElement("tr");
      addCell(row, record.batchNumber);
      addCell(row, window.WorkerUI.formatNumber(record.quantity));
      addCell(row, formatDate(record.productionDate));
      addCell(row, record.productionTime);
      historyBody.append(row);
    });
  }

  if (paymentHistoryBody) renderPayments(window.BeediDemo.getMyPayments());
  if (messageList) {
    document.querySelector("#contact-manager-info").textContent = window.WorkerUI.translate(
      "contact.withManager",
      { managerId: worker.managerId }
    );
    renderMessages(window.BeediDemo.getMyMessages());
  }
}

function setFeedback(element, key, error) {
  if (key) {
    element.dataset.translationKey = key;
    delete element.dataset.errorMessage;
    element.textContent = window.WorkerUI.translate(key);
    return;
  }

  delete element.dataset.translationKey;
  element.dataset.errorMessage = error.message;
  element.textContent = window.WorkerUI.errorMessage(error);
}

function refreshFeedback(element) {
  if (element.dataset.translationKey) {
    element.textContent = window.WorkerUI.translate(element.dataset.translationKey);
  } else if (element.dataset.errorMessage) {
    element.textContent = window.WorkerUI.errorMessage({ message: element.dataset.errorMessage });
  }
}

const workerSession = window.BeediDemo.getSession();
if (!workerSession || workerSession.role !== "worker") {
  window.location.replace("../../login.html");
} else {
  try {
    renderDashboard();
    if (dateInput && timeInput) setCurrentDateAndTime();
    window.addEventListener("worker-language-change", () => {
      renderDashboard();
      if (formMessage) refreshFeedback(formMessage);
      if (messageFormFeedback) refreshFeedback(messageFormFeedback);
      if (messageInput) {
        messageInput.setCustomValidity(
          messageInput.value.trim() ? "" : window.WorkerUI.translate("error.emptyMessage")
        );
      }
    });
  } catch (error) {
    window.alert(window.WorkerUI.errorMessage(error));
    window.BeediDemo.logout();
    window.location.replace("../../login.html");
  }

  if (productionForm) productionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "";
    delete formMessage.dataset.translationKey;
    delete formMessage.dataset.errorMessage;
    formMessage.classList.remove("is-error");
    if (!productionForm.reportValidity()) return;

    const formData = new FormData(productionForm);
    try {
      window.BeediDemo.submitProduction({
        batchNumber: formData.get("batchNumber"),
        quantity: formData.get("quantity"),
        productionDate: formData.get("productionDate"),
        productionTime: formData.get("productionTime")
      });
      productionForm.reset();
      setCurrentDateAndTime();
      renderDashboard();
      setFeedback(formMessage, "production.saved");
    } catch (error) {
      setFeedback(formMessage, null, error);
      formMessage.classList.add("is-error");
    }
  });

  if (messageInput) messageInput.addEventListener("input", () => {
    messageInput.setCustomValidity("");
  });

  if (messageForm) messageForm.addEventListener("submit", (event) => {
    event.preventDefault();
    messageFormFeedback.textContent = "";
    delete messageFormFeedback.dataset.translationKey;
    delete messageFormFeedback.dataset.errorMessage;
    messageFormFeedback.classList.remove("is-error");
    messageInput.setCustomValidity(
      messageInput.value.trim() ? "" : window.WorkerUI.translate("error.emptyMessage")
    );
    if (!messageForm.reportValidity()) return;

    try {
      window.BeediDemo.sendWorkerMessage(messageInput.value);
      messageForm.reset();
      renderMessages(window.BeediDemo.getMyMessages());
      setFeedback(messageFormFeedback, "contact.sent");
    } catch (error) {
      setFeedback(messageFormFeedback, null, error);
      messageFormFeedback.classList.add("is-error");
    }
  });
}