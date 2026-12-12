(() => {
  const form = document.querySelector("#manager-report-filter-form");
  const workerFilter = document.querySelector("#report-worker-filter");
  const feedback = document.querySelector("#report-feedback");
  const productionRows = document.querySelector("#report-production-rows");
  const paymentRows = document.querySelector("#report-payment-rows");
  const productionEmpty = document.querySelector("#report-production-empty");
  const paymentEmpty = document.querySelector("#report-payment-empty");

  function addCells(row, values) {
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
  }

  function renderReports() {
    try {
      const filters = Object.fromEntries(new FormData(form).entries());
      const workers = new Map(window.ManagerUI.getWorkers().map((worker) => [worker.id, worker.name]));
      const productions = window.BeediDemo.getManagedProduction(filters);
      const payments = window.BeediDemo.getManagedPayments(filters);
      productionRows.replaceChildren();
      paymentRows.replaceChildren();
      productionEmpty.hidden = productions.length > 0;
      paymentEmpty.hidden = payments.length > 0;

      productions.forEach((record) => {
        const row = document.createElement("tr");
        addCells(row, [
          record.workerId,
          workers.get(record.workerId) || record.workerId,
          record.batchNumber,
          window.ManagerUI.formatNumber(record.quantity),
          window.ManagerUI.formatDate(record.productionDate),
          record.productionTime
        ]);
        productionRows.append(row);
      });

      payments.forEach((payment) => {
        const row = document.createElement("tr");
        const method = payment.method === "Bank transfer"
          ? window.ManagerUI.translate("bankTransfer")
          : payment.method;
        const status = window.ManagerUI.translate(payment.status === "Paid" ? "paid" : "pending");
        addCells(row, [
          payment.workerId,
          workers.get(payment.workerId) || payment.workerId,
          window.ManagerUI.formatDate(payment.paymentDate),
          window.ManagerUI.formatCurrency(payment.amount),
          method,
          payment.isSample ? `${status} (${window.ManagerUI.translate("sample")})` : status
        ]);
        paymentRows.append(row);
      });
      feedback.textContent = "";
      feedback.classList.remove("is-error");
    } catch (error) {
      feedback.textContent = error.message || "The report could not be loaded.";
      feedback.classList.add("is-error");
    }
  }

  window.ManagerUI.fillWorkerSelect(workerFilter, true);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderReports();
  });
  document.querySelector("#clear-report-filters").addEventListener("click", () => {
    form.reset();
    renderReports();
  });
  window.addEventListener("manager-language-change", renderReports);
  window.ManagerUI.setRefresh(renderReports);
  renderReports();
})();