(() => {
  const DATA_KEY = "beedi-demo-data";
  const SESSION_KEY = "beedi-demo-session";

  const demoAdministrator = {
    id: "ADMIN001",
    role: "administrator",
    name: "System Administrator",
    password: "admin123",
    active: true
  };

  const seedData = {
    users: [
      {
        id: "M001",
        role: "manager",
        name: "Ravi Kumar",
        password: "manager123",
        active: true,
        workerIds: ["W001", "W002"]
      },
      {
        id: "W001",
        role: "worker",
        name: "Lakshmi",
        password: "worker123",
        active: true,
        managerId: "M001"
      },
      {
        id: "W002",
        role: "worker",
        name: "Geetha",
        password: "worker123",
        active: true,
        managerId: "M001"
      },
      {
        ...demoAdministrator
      }
    ],
    productions: [
      {
        id: "BATCH-DEMO-001",
        workerId: "W001",
        managerId: "M001",
        batchNumber: "BW-1001",
        quantity: 800,
        productionDate: "2026-12-08",
        productionTime: "16:30",
        submittedAt: "2026-12-08T11:00:00.000Z"
      },
      {
        id: "BATCH-DEMO-002",
        workerId: "W002",
        managerId: "M001",
        batchNumber: "BW-1002",
        quantity: 650,
        productionDate: "2026-12-09",
        productionTime: "15:45",
        submittedAt: "2026-12-09T10:15:00.000Z"
      }
    ],
    payments: [
      {
        id: "PAYMENT-DEMO-001",
        workerId: "W001",
        paymentDate: "2026-12-10",
        amount: 1200,
        method: "UPI",
        status: "Paid",
        isSample: true
      },
      {
        id: "PAYMENT-DEMO-002",
        workerId: "W001",
        paymentDate: "2026-12-03",
        amount: 950,
        method: "Cash",
        status: "Paid",
        isSample: true
      },
      {
        id: "PAYMENT-DEMO-003",
        workerId: "W002",
        paymentDate: "2026-12-09",
        amount: 1100,
        method: "Bank transfer",
        status: "Paid",
        isSample: true
      },
      {
        id: "PAYMENT-DEMO-004",
        workerId: "W002",
        paymentDate: "2026-12-02",
        amount: 700,
        method: "Cash",
        status: "Pending",
        isSample: true
      }
    ],
    messages: [
      {
        id: "MESSAGE-DEMO-001",
        workerId: "W001",
        managerId: "M001",
        senderId: "W001",
        senderRole: "worker",
        text: "I submitted my latest production batch. Please confirm when you have reviewed it.",
        sentAt: "2026-12-10T04:00:00.000Z",
        readAt: "2026-12-10T04:20:00.000Z",
        isSample: true
      },
      {
        id: "MESSAGE-DEMO-002",
        workerId: "W001",
        managerId: "M001",
        senderId: "M001",
        senderRole: "manager",
        text: "Thank you. I have received your batch update.",
        sentAt: "2026-12-10T04:30:00.000Z",
        readAt: null,
        isSample: true
      },
      {
        id: "MESSAGE-DEMO-003",
        workerId: "W002",
        managerId: "M001",
        senderId: "W002",
        senderRole: "worker",
        text: "Could you let me know when my next assignment is ready?",
        sentAt: "2026-12-09T04:00:00.000Z",
        readAt: null,
        isSample: true
      },
      {
        id: "MESSAGE-DEMO-004",
        workerId: "W002",
        managerId: "M001",
        senderId: "M001",
        senderRole: "manager",
        text: "I will share an update with you soon.",
        sentAt: "2026-12-09T04:30:00.000Z",
        readAt: "2026-12-09T05:00:00.000Z",
        isSample: true
      }
    ],
    notifications: []
  };

  function readData() {
    const storedData = localStorage.getItem(DATA_KEY);
    if (storedData === null) {
      localStorage.setItem(DATA_KEY, JSON.stringify(seedData));
      return JSON.parse(JSON.stringify(seedData));
    }

    const data = JSON.parse(storedData);
    let needsWrite = false;
    if (!Array.isArray(data.users)) {
      throw new Error("The saved user accounts are invalid.");
    }

    if (!data.users.some((user) => user.id === demoAdministrator.id && user.role === "administrator")) {
      data.users.push({ ...demoAdministrator });
      needsWrite = true;
    }

    if (!Object.prototype.hasOwnProperty.call(data, "payments")) {
      data.payments = seedData.payments.map((payment) => ({ ...payment }));
      needsWrite = true;
    } else if (!Array.isArray(data.payments)) {
      throw new Error("The saved payment records are invalid.");
    }

    if (!Object.prototype.hasOwnProperty.call(data, "messages")) {
      data.messages = seedData.messages.map((message) => ({ ...message }));
      needsWrite = true;
    } else if (!Array.isArray(data.messages)) {
      throw new Error("The saved messages are invalid.");
    }

    if (!Object.prototype.hasOwnProperty.call(data, "notifications")) {
      data.notifications = [];
      needsWrite = true;
    } else if (!Array.isArray(data.notifications)) {
      throw new Error("The saved notifications are invalid.");
    }

    ["wageRates", "inspections", "inspectionHistory", "wageStatements"].forEach((key) => {
      if (!Object.prototype.hasOwnProperty.call(data, key)) {
        data[key] = [];
        needsWrite = true;
      } else if (!Array.isArray(data[key])) {
        throw new Error(`The saved ${key} records are invalid.`);
      }
    });

    if (needsWrite) writeData(data);
    return data;
  }

  function writeData(data) {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  }

  function publicUser(user) {
    const { password, ...safeUser } = user;
    return safeUser;
  }

  function requireRole(role) {
    const session = getSession();
    if (!session || session.role !== role) {
      throw new Error(`This action requires a ${role} demo account.`);
    }
    if ((role === "worker" || role === "manager") && session.mustChangePassword) {
      throw new Error("Change your temporary password before continuing.");
    }
    return session;
  }

  function getSession() {
    const session = localStorage.getItem(SESSION_KEY);
    return session === null ? null : JSON.parse(session);
  }

  function getWorkerProfile() {
    const session = requireRole("worker");
    const worker = readData().users.find(
      (user) => user.id === session.id && user.role === "worker" && user.active
    );
    if (!worker) {
      throw new Error("The signed-in worker account is no longer available.");
    }
    return publicUser(worker);
  }

  function getMyProductionRecords() {
    const session = requireRole("worker");
    return readData().productions
      .filter((record) => record.workerId === session.id)
      .sort((first, second) => second.submittedAt.localeCompare(first.submittedAt));
  }

  function getMyPayments() {
    const session = requireRole("worker");
    const data = readData();
    const worker = data.users.find(
      (user) => user.id === session.id && user.role === "worker" && user.active
    );
    if (!worker) {
      throw new Error("The signed-in worker account is no longer available.");
    }

    return data.payments
      .filter((payment) => payment.workerId === worker.id)
      .sort((first, second) => second.paymentDate.localeCompare(first.paymentDate));
  }

  function getApplicableWageRate(data, productionDate) {
    return data.wageRates
      .filter((rate) => rate.effectiveDate <= productionDate)
      .sort((first, second) =>
        second.effectiveDate.localeCompare(first.effectiveDate) ||
        second.createdAt.localeCompare(first.createdAt)
      )[0] || null;
  }

  function calculateBatchWage(production, inspection, rate) {
    const gradeWages = {
      gradeA: inspection.gradeA * rate.gradeA / 1000,
      gradeB: inspection.gradeB * rate.gradeB / 1000,
      gradeC: inspection.gradeC * rate.gradeC / 1000,
      rejected: inspection.rejected * rate.rejected / 1000
    };
    const unroundedWage = Object.values(gradeWages).reduce((total, wage) => total + wage, 0);
    return {
      productionId: production.id,
      batchNumber: production.batchNumber,
      productionDate: production.productionDate,
      quantity: production.quantity,
      grades: {
        gradeA: inspection.gradeA,
        gradeB: inspection.gradeB,
        gradeC: inspection.gradeC,
        rejected: inspection.rejected
      },
      rates: {
        gradeA: rate.gradeA,
        gradeB: rate.gradeB,
        gradeC: rate.gradeC,
        rejected: rate.rejected
      },
      rateEffectiveDate: rate.effectiveDate,
      wageRateId: rate.id,
      rateAdministratorId: rate.administratorId,
      rateCreatedAt: rate.createdAt,
      inspectedBy: inspection.managerId,
      inspectedAt: inspection.inspectedAt,
      gradeWages,
      unroundedWage,
      wage: Math.round(unroundedWage),
      calculatedWage: Math.round(unroundedWage)
    };
  }

  function mondayOf(date) {
    const [year, month, day] = date.split("-").map(Number);
    const value = new Date(Date.UTC(year, month - 1, day));
    value.setUTCDate(value.getUTCDate() - (value.getUTCDay() + 6) % 7);
    return value.toISOString().slice(0, 10);
  }

  function getStatementBalance(data, workerId) {
    const approved = data.wageStatements
      .filter((statement) => statement.workerId === workerId && statement.status === "Approved")
      .reduce((total, statement) => total + statement.totalWages, 0);
    const paid = data.payments
      .filter((payment) => payment.workerId === workerId && payment.status === "Paid" && !payment.isSample)
      .reduce((total, payment) => total + Number(payment.amount), 0);
    return Math.max(0, approved - paid);
  }

  function materializeWageStatements(data, workerIds) {
    const allowedWorkers = new Set(workerIds);
    const groups = new Map();
    data.productions.forEach((production) => {
      if (!allowedWorkers.has(production.workerId)) return;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(production.productionDate || "")) return;
      const [year, month, day] = production.productionDate.split("-").map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));
      if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 ||
          date.getUTCDate() !== day) return;
      const inspection = data.inspections.find((item) => item.productionId === production.id);
      if (!inspection) return;
      const rate = getApplicableWageRate(data, production.productionDate);
      if (!rate) return;
      const weekStart = mondayOf(production.productionDate);
      const key = `${production.workerId}|${weekStart}`;
      if (!groups.has(key)) groups.set(key, { workerId: production.workerId, weekStart, batches: [] });
      groups.get(key).batches.push(calculateBatchWage(production, inspection, rate));
    });

    let changed = false;
    groups.forEach((group) => {
      const weekEndDate = new Date(`${group.weekStart}T00:00:00.000Z`);
      weekEndDate.setUTCDate(weekEndDate.getUTCDate() + 6);
      const weekEnd = weekEndDate.toISOString().slice(0, 10);
      let statements = data.wageStatements.filter((statement) =>
        statement.workerId === group.workerId &&
        statement.weekStart === group.weekStart
      );
      const approved = statements.find((statement) =>
        statement.status === "Approved" && !statement.supplementOf
      );
      if (!approved) {
        let statement = statements.find((item) => item.status !== "Approved" && !item.supplementOf);
        if (!statement) {
          statement = {
            id: `WAGE-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            workerId: group.workerId,
            weekStart: group.weekStart,
            weekEnd,
            status: "Pending",
            createdAt: new Date().toISOString(),
            batches: [],
            totalWages: 0
          };
          data.wageStatements.push(statement);
        }
        statement.batches = group.batches;
        statement.totalWages = group.batches.reduce((total, batch) => total + batch.wage, 0);
        changed = true;
        return;
      }

      const latestBatchSnapshots = new Map();
      statements
        .filter((statement) => statement.status === "Approved")
        .sort((first, second) =>
          String(first.approvedAt || "").localeCompare(String(second.approvedAt || ""))
        )
        .forEach((statement) => statement.batches.forEach((batch) =>
          latestBatchSnapshots.set(batch.productionId, batch)
        ));
      const changedBatches = group.batches.flatMap((batch) => {
        const previous = latestBatchSnapshots.get(batch.productionId);
        if (!previous) return [batch];
        const difference = batch.calculatedWage - Number(previous.calculatedWage ?? previous.wage);
        return difference
          ? [{ ...batch, previousWage: Number(previous.calculatedWage ?? previous.wage), wage: difference, isCorrection: true }]
          : [];
      });
      if (!changedBatches.length) return;
      let supplementary = statements.find((statement) =>
        statement.status !== "Approved" && statement.supplementOf === approved.id
      );
      if (!supplementary) {
        supplementary = {
          id: `WAGE-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          workerId: group.workerId,
          weekStart: group.weekStart,
          weekEnd,
          supplementOf: approved.id,
          status: "Pending",
          createdAt: new Date().toISOString(),
          batches: [],
          totalWages: 0
        };
        data.wageStatements.push(supplementary);
      }
      supplementary.batches = changedBatches;
      supplementary.totalWages = changedBatches.reduce((total, batch) => total + batch.wage, 0);
      changed = true;
    });
    if (changed) writeData(data);
  }

  function getAdministratorWageRates() {
    const { data } = requireAdministratorContext();
    return data.wageRates.slice().sort((first, second) =>
      second.effectiveDate.localeCompare(first.effectiveDate) ||
      second.createdAt.localeCompare(first.createdAt)
    );
  }

  function setAdministratorWageRate(details) {
    const { data, administrator } = requireAdministratorContext();
    const effectiveDate = String(details.effectiveDate || "");
    const reason = String(details.reason || "").trim();
    const rates = {
      gradeA: Number(details.gradeA),
      gradeB: Number(details.gradeB),
      gradeC: Number(details.gradeC),
      rejected: Number(details.rejected)
    };
    if (!effectiveDate) throw new Error("Choose a wage rate effective date.");
    managerDateFilter({ fromDate: effectiveDate });
    if (!Object.values(rates).every((rate) => Number.isFinite(rate) && rate >= 0)) {
      throw new Error("Enter valid non-negative rates for all four grades.");
    }
    if (rates.rejected >= rates.gradeC) {
      throw new Error("The rejected rate must be lower than the Grade C rate.");
    }
    if (!reason) throw new Error("Enter a reason for changing the wage rates.");
    if (data.wageRates.some((rate) => rate.effectiveDate === effectiveDate)) {
      throw new Error("A wage rate already exists for this effective date.");
    }
    const rate = {
      id: `RATE-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      ...rates,
      effectiveDate,
      administratorId: administrator.id,
      createdAt: new Date().toISOString(),
      reason
    };
    data.wageRates.push(rate);
    writeData(data);
    return { ...rate };
  }

  function getMyWageStatements() {
    const session = requireRole("worker");
    const data = readData();
    const worker = getActiveWorker(data, session);
    materializeWageStatements(data, [worker.id]);
    return data.wageStatements
      .filter((statement) => statement.workerId === worker.id)
      .map((statement) => ({ ...statement }))
      .sort((first, second) => second.weekStart.localeCompare(first.weekStart));
  }

  function getManagedWageStatements() {
    const { data, manager } = requireManagerContext();
    const workerIds = getManagedWorkerIds(data, manager);
    materializeWageStatements(data, workerIds);
    return data.wageStatements
      .filter((statement) => workerIds.has(statement.workerId))
      .map((statement) => ({ ...statement }))
      .sort((first, second) =>
        second.weekStart.localeCompare(first.weekStart) ||
        first.workerId.localeCompare(second.workerId)
      );
  }

  function approveManagedWageStatement(statementId) {
    const { data, manager } = requireManagerContext();
    const statement = data.wageStatements.find((item) => item.id === statementId);
    if (!statement) throw new Error("The wage statement is not available.");
    getManagedWorker(data, manager, statement.workerId);
    if (statement.status === "Approved") throw new Error("Approved wage statements cannot be changed.");
    if (!statement.batches.length) throw new Error("The statement has no inspected batches to approve.");
    statement.status = "Approved";
    statement.approvedBy = manager.id;
    statement.approvedAt = new Date().toISOString();
    writeData(data);
    return { ...statement };
  }

  function inspectManagedProduction(productionId, details) {
    const { data, manager } = requireManagerContext();
    const production = data.productions.find((item) => item.id === productionId);
    if (!production) throw new Error("The production batch is not available.");
    getManagedWorker(data, manager, production.workerId);
    if (production.managerId && production.managerId !== manager.id) {
      throw new Error("Only the owning manager can inspect this production.");
    }
    const quantities = {
      gradeA: Number(details.gradeA),
      gradeB: Number(details.gradeB),
      gradeC: Number(details.gradeC),
      rejected: Number(details.rejected)
    };
    if (!Object.values(quantities).every((quantity) => Number.isInteger(quantity) && quantity >= 0) ||
        Object.values(quantities).reduce((total, quantity) => total + quantity, 0) !== production.quantity) {
      throw new Error("Grade A, B, C and Rejected quantities must be whole numbers that total the submitted quantity.");
    }
    const existing = data.inspections.find((item) => item.productionId === production.id);
    const correctionReason = String(details.correctionReason || "").trim();
    if (existing && !correctionReason) {
      throw new Error("A correction reason is required to change an approved inspection.");
    }
    if (existing) {
      data.inspectionHistory.push({
        ...existing,
        historyId: `INSPECTION-HISTORY-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        changedAt: new Date().toISOString(),
        changedBy: manager.id,
        correctionReason
      });
    }
    const inspection = {
      productionId: production.id,
      workerId: production.workerId,
      managerId: manager.id,
      ...quantities,
      status: "Approved",
      inspectedAt: new Date().toISOString(),
      correctionReason: existing ? correctionReason : ""
    };
    if (existing) Object.assign(existing, inspection);
    else data.inspections.push(inspection);
    data.inspectionHistory.push({
      ...inspection,
      historyId: `INSPECTION-HISTORY-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      changedAt: inspection.inspectedAt,
      changedBy: manager.id
    });
    writeData(data);
    materializeWageStatements(data, [production.workerId]);
    return { ...inspection };
  }

  function getActiveWorker(data, session) {
    const worker = data.users.find(
      (user) => user.id === session.id && user.role === "worker" && user.active
    );
    if (!worker) {
      throw new Error("The signed-in worker account is no longer available.");
    }
    return worker;
  }

  function getAssignedManager(data, worker) {
    const managerId = String(worker.managerId || "").trim().toUpperCase();
    const manager = data.users.find(
      (user) => user.id === managerId && user.role === "manager" && user.active
    );
    if (!manager) {
      throw new Error("This worker account does not have an active assigned manager.");
    }
    return manager;
  }

  function getMyMessages() {
    const session = requireRole("worker");
    const data = readData();
    const worker = getActiveWorker(data, session);
    const manager = getAssignedManager(data, worker);
    const messages = data.messages.filter(
      (message) => message.workerId === worker.id && message.managerId === manager.id
    );
    let messagesChanged = false;

    messages.forEach((message) => {
      if (message.senderRole === "manager" && message.senderId === manager.id && !message.readAt) {
        message.readAt = new Date().toISOString();
        messagesChanged = true;
      }
    });

    if (messagesChanged) writeData(data);
    return messages.sort((first, second) => Date.parse(first.sentAt) - Date.parse(second.sentAt));
  }

  function createMessageId(messages) {
    let id;
    do {
      id = `MESSAGE-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    } while (messages.some((message) => message.id === id));
    return id;
  }

  function sendWorkerMessage(text) {
    const session = requireRole("worker");
    const data = readData();
    const worker = getActiveWorker(data, session);
    const manager = getAssignedManager(data, worker);
    const messageText = String(text || "").trim();

    if (!messageText) {
      throw new Error("Write a message before sending.");
    }
    if (messageText.length > 1000) {
      throw new Error("Messages must be 1,000 characters or fewer.");
    }

    const message = {
      id: createMessageId(data.messages),
      workerId: worker.id,
      managerId: manager.id,
      senderId: worker.id,
      senderRole: "worker",
      text: messageText,
      sentAt: new Date().toISOString(),
      readAt: null,
      isSample: false
    };
    data.messages.push(message);
    writeData(data);
    return message;
  }

  function submitProduction(details) {
    const session = requireRole("worker");
    const data = readData();
    const worker = data.users.find(
      (user) => user.id === session.id && user.role === "worker" && user.active
    );
    if (!worker) {
      throw new Error("The signed-in worker account is no longer available.");
    }

    const batchNumber = String(details.batchNumber || "").trim();
    const quantity = Number(details.quantity);
    const productionDate = String(details.productionDate || "");
    const productionTime = String(details.productionTime || "");

    if (!batchNumber || !Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Enter a batch number and a whole-number quantity greater than zero.");
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(productionDate) || !/^\d{2}:\d{2}$/.test(productionTime)) {
      throw new Error("Enter a valid production date and time.");
    }

    const record = {
      id: `BATCH-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      workerId: worker.id,
      managerId: worker.managerId,
      batchNumber,
      quantity,
      productionDate,
      productionTime,
      submittedAt: new Date().toISOString()
    };
    data.productions.push(record);
    if (worker.managerId) {
      data.notifications.push({
        id: `NOTICE-${record.id}`,
        managerId: worker.managerId,
        workerId: worker.id,
        productionId: record.id,
        createdAt: record.submittedAt,
        read: false
      });
    }
    writeData(data);
    return record;
  }

  function getActiveManager(data, session) {
    const manager = data.users.find(
      (user) =>
        user.id === session.id &&
        user.role === "manager" &&
        user.authorized !== false &&
        user.active
    );
    if (!manager) {
      throw new Error("The signed-in manager account is no longer available.");
    }
    return manager;
  }

  function requireManagerContext() {
    const session = requireRole("manager");
    const data = readData();
    return { data, manager: getActiveManager(data, session) };
  }

  function getActiveAdministrator(data, session) {
    const administrator = data.users.find(
      (user) => user.id === session.id && user.role === "administrator" && user.active
    );
    if (!administrator) {
      throw new Error("The signed-in administrator account is no longer available.");
    }
    return administrator;
  }

  function requireAdministratorContext() {
    const session = requireRole("administrator");
    const data = readData();
    return { data, administrator: getActiveAdministrator(data, session) };
  }

  function getManagedWorker(data, manager, workerId) {
    const normalizedId = String(workerId || "").trim().toUpperCase();
    const worker = data.users.find(
      (user) =>
        user.id === normalizedId &&
        user.role === "worker" &&
        String(user.managerId || "").trim().toUpperCase() === manager.id
    );
    if (!worker) {
      throw new Error("The worker is not assigned to this manager.");
    }
    return worker;
  }

  function getManagedWorkerIds(data, manager) {
    return new Set(
      data.users
        .filter((user) =>
          user.role === "worker" &&
          String(user.managerId || "").trim().toUpperCase() === manager.id
        )
        .map((worker) => worker.id)
    );
  }

  function managerDateFilter(filters) {
    const fromDate = String(filters.fromDate || "");
    const toDate = String(filters.toDate || "");
    const validDate = (date) => {
      if (!date) return true;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
      const [year, month, day] = date.split("-").map(Number);
      const parsed = new Date(Date.UTC(year, month - 1, day));
      return parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() === month - 1 &&
        parsed.getUTCDate() === day;
    };

    if (!validDate(fromDate) || !validDate(toDate)) {
      throw new Error("Enter valid report start and end dates.");
    }
    if (fromDate && toDate && fromDate > toDate) {
      throw new Error("The report start date must not be after the end date.");
    }
    return { fromDate, toDate };
  }

  function getManagerReportScope(data, manager, filters) {
    const dateRange = managerDateFilter(filters || {});
    const allWorkerIds = getManagedWorkerIds(data, manager);
    const workerId = String(filters && filters.workerId || "").trim().toUpperCase();
    if (workerId) {
      getManagedWorker(data, manager, workerId);
    }
    return {
      dateRange,
      workerIds: workerId ? new Set([workerId]) : allWorkerIds
    };
  }

  function isWithinDateRange(value, dateRange) {
    return Boolean(value) &&
      (!dateRange.fromDate || value >= dateRange.fromDate) &&
      (!dateRange.toDate || value <= dateRange.toDate);
  }

  function nextWorkerId(data) {
    const numericIds = data.users
      .filter((user) => user.role === "worker")
      .map((user) => /^W(\d+)$/i.exec(String(user.id)))
      .filter(Boolean)
      .map((match) => Number(match[1]));
    let nextNumber = numericIds.length ? Math.max(...numericIds) + 1 : 1;
    let workerId = `W${String(nextNumber).padStart(3, "0")}`;
    const existingIds = new Set(data.users.map((user) => String(user.id).toUpperCase()));
    while (existingIds.has(workerId)) {
      nextNumber += 1;
      workerId = `W${String(nextNumber).padStart(3, "0")}`;
    }
    return workerId;
  }

  function nextManagerId(data) {
    const numericIds = data.users
      .filter((user) => user.role === "manager")
      .map((user) => /^M(\d+)$/i.exec(String(user.id)))
      .filter(Boolean)
      .map((match) => Number(match[1]));
    let nextNumber = numericIds.length ? Math.max(...numericIds) + 1 : 1;
    let managerId = `M${String(nextNumber).padStart(3, "0")}`;
    const existingIds = new Set(data.users.map((user) => String(user.id).toUpperCase()));
    while (existingIds.has(managerId)) {
      nextNumber += 1;
      managerId = `M${String(nextNumber).padStart(3, "0")}`;
    }
    return managerId;
  }

  function createTemporaryPassword() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";
    if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
      throw new Error("Secure random password generation is not available in this browser.");
    }

    const password = [];
    while (password.length < 14) {
      const bytes = window.crypto.getRandomValues(new Uint8Array(24));
      bytes.forEach((byte) => {
        if (password.length < 14 && byte < 248) {
          password.push(alphabet[byte % alphabet.length]);
        }
      });
    }
    return password.join("");
  }

  function normalizeWorkerDetails(details, currentWorker) {
    const name = String(details.name || "").trim();
    const phone = String(details.phone || "").trim();
    const address = String(details.address || "").trim();
    if (!name || name.length > 120) {
      throw new Error("Enter a worker name no longer than 120 characters.");
    }
    if (phone.length > 40 || address.length > 500) {
      throw new Error("Phone numbers must be 40 characters or fewer and addresses 500 characters or fewer.");
    }
    return {
      ...currentWorker,
      name,
      phone,
      address
    };
  }

  function normalizeManagerDetails(details) {
    if (!details || typeof details !== "object") {
      throw new Error("Enter the manager's details.");
    }
    const name = String(details.name || "").trim();
    const phone = String(details.phone || "").trim();
    const address = String(details.address || "").trim();
    if (!name || name.length > 120) {
      throw new Error("Enter a manager name no longer than 120 characters.");
    }
    if (phone.length > 40 || address.length > 500) {
      throw new Error("Phone numbers must be 40 characters or fewer and addresses 500 characters or fewer.");
    }
    return { name, phone, address };
  }

  function getAdministratorManagedManager(data, managerId) {
    const normalizedId = String(managerId || "").trim().toUpperCase();
    const manager = data.users.find(
      (user) =>
        user.id === normalizedId &&
        user.role === "manager"
    );
    if (!manager) {
      throw new Error("The selected manager account is not available.");
    }
    return manager;
  }

  function getManagerProfile() {
    const { data, manager } = requireManagerContext();
    return {
      id: manager.id,
      name: manager.name,
      role: manager.role,
      active: manager.active,
      workerCount: getManagedWorkerIds(data, manager).size
    };
  }

  function getAdministratorAccount() {
    const { administrator } = requireAdministratorContext();
    return publicUser(administrator);
  }

  function updateAdministratorProfile(details) {
    const { data, administrator } = requireAdministratorContext();
    if (!details || typeof details !== "object") {
      throw new Error("Enter the Administrator's profile details.");
    }
    const name = String(details.name || "").trim();
    const phone = String(details.phone || "").trim();
    if (!name || name.length > 120) {
      throw new Error("Enter a name no longer than 120 characters.");
    }
    if (phone.length > 40) {
      throw new Error("Phone numbers must be 40 characters or fewer.");
    }
    administrator.name = name;
    administrator.phone = phone;
    writeData(data);
    return publicUser(administrator);
  }

  function changeAdministratorPassword(currentPassword, newPassword) {
    const { data, administrator } = requireAdministratorContext();
    if (String(currentPassword || "") !== administrator.password) {
      throw new Error("The current password is incorrect.");
    }
    const password = String(newPassword || "");
    if (password.length < 8 || password.length > 128) {
      throw new Error("Choose a password between 8 and 128 characters.");
    }
    if (password === administrator.password) {
      throw new Error("Choose a password different from your current password.");
    }
    administrator.password = password;
    writeData(data);
    return publicUser(administrator);
  }

  function getAdministratorManagers() {
    const { data } = requireAdministratorContext();
    return data.users
      .filter((user) => user.role === "manager")
      .sort((first, second) => first.id.localeCompare(second.id, undefined, { numeric: true }))
      .map(publicUser);
  }

  function createManager(details) {
    const { data } = requireAdministratorContext();
    const managerDetails = normalizeManagerDetails(details);
    const manager = {
      ...managerDetails,
      id: nextManagerId(data),
      role: "manager",
      password: createTemporaryPassword(),
      active: false,
      authorized: false,
      mustChangePassword: true,
      workerIds: []
    };
    data.users.push(manager);
    writeData(data);
    return { manager: publicUser(manager), temporaryPassword: manager.password };
  }

  function authorizeManager(managerId) {
    const { data } = requireAdministratorContext();
    const manager = getAdministratorManagedManager(data, managerId);
    if (manager.authorized !== false) {
      throw new Error("This manager account has already been authorized.");
    }
    manager.authorized = true;
    manager.active = true;
    writeData(data);
    return publicUser(manager);
  }

  function updateManager(managerId, details) {
    const { data } = requireAdministratorContext();
    const manager = getAdministratorManagedManager(data, managerId);
    const managerDetails = normalizeManagerDetails(details);
    Object.assign(manager, managerDetails);
    writeData(data);
    return publicUser(manager);
  }

  function setManagerActive(managerId, active) {
    const { data } = requireAdministratorContext();
    if (typeof active !== "boolean") {
      throw new Error("Choose whether the manager account should be active.");
    }
    const manager = getAdministratorManagedManager(data, managerId);
    if (active && manager.authorized === false) {
      throw new Error("Authorize this manager account before activating it.");
    }
    manager.active = active;
    writeData(data);
    return publicUser(manager);
  }

  function resetManagerPassword(managerId) {
    const { data } = requireAdministratorContext();
    const manager = getAdministratorManagedManager(data, managerId);
    const temporaryPassword = createTemporaryPassword();
    manager.password = temporaryPassword;
    manager.mustChangePassword = true;
    writeData(data);
    return { manager: publicUser(manager), temporaryPassword };
  }

  function getManagedWorkers() {
    const { data, manager } = requireManagerContext();
    return data.users
      .filter((worker) =>
        worker.role === "worker" &&
        String(worker.managerId || "").trim().toUpperCase() === manager.id
      )
      .sort((first, second) => first.id.localeCompare(second.id, undefined, { numeric: true }))
      .map(publicUser);
  }

  function registerManagedWorker(details) {
    const { data, manager } = requireManagerContext();
    if (!details || typeof details !== "object") {
      throw new Error("Enter the worker's details.");
    }
    const workerId = nextWorkerId(data);
    const temporaryPassword = createTemporaryPassword();
    const worker = normalizeWorkerDetails(details, {
      id: workerId,
      role: "worker",
      active: true,
      managerId: manager.id,
      password: temporaryPassword,
      mustChangePassword: true
    });
    data.users.push(worker);
    if (!Array.isArray(manager.workerIds)) manager.workerIds = [];
    manager.workerIds.push(workerId);
    writeData(data);
    return { worker: publicUser(worker), temporaryPassword };
  }

  function updateManagedWorker(workerId, details) {
    const { data, manager } = requireManagerContext();
    const worker = getManagedWorker(data, manager, workerId);
    if (!details || typeof details !== "object") {
      throw new Error("Enter the worker's details.");
    }
    const updatedWorker = normalizeWorkerDetails(details, worker);
    Object.assign(worker, {
      name: updatedWorker.name,
      phone: updatedWorker.phone,
      address: updatedWorker.address
    });
    writeData(data);
    return publicUser(worker);
  }

  function resetManagedWorkerPassword(workerId) {
    const { data, manager } = requireManagerContext();
    const worker = getManagedWorker(data, manager, workerId);
    const temporaryPassword = createTemporaryPassword();
    worker.password = temporaryPassword;
    worker.mustChangePassword = true;
    writeData(data);
    return { worker: publicUser(worker), temporaryPassword };
  }

  function getManagedProduction(filters = {}) {
    const { data, manager } = requireManagerContext();
    const { dateRange, workerIds } = getManagerReportScope(data, manager, filters);
    return data.productions
      .filter((record) =>
        workerIds.has(record.workerId) &&
        (!record.managerId || record.managerId === manager.id) &&
        isWithinDateRange(record.productionDate, dateRange)
      )
      .map((record) => ({
        ...record,
        inspection: data.inspections.find((inspection) => inspection.productionId === record.id) || null
      }))
      .sort((first, second) => second.submittedAt.localeCompare(first.submittedAt));
  }

  function getManagedPayments(filters = {}) {
    const { data, manager } = requireManagerContext();
    const { dateRange, workerIds } = getManagerReportScope(data, manager, filters);
    return data.payments
      .filter((payment) =>
        workerIds.has(payment.workerId) &&
        (!payment.managerId || payment.managerId === manager.id) &&
        isWithinDateRange(payment.paymentDate, dateRange)
      )
      .sort((first, second) => second.paymentDate.localeCompare(first.paymentDate));
  }

  function createPaymentId(payments) {
    let id;
    do {
      id = `PAYMENT-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    } while (payments.some((payment) => payment.id === id));
    return id;
  }

  function recordManagedPayment(details) {
    const { data, manager } = requireManagerContext();
    const worker = getManagedWorker(data, manager, details.workerId);
    const amount = Number(details.amount);
    const paymentDate = String(details.paymentDate || "");
    const method = String(details.method || "");
    const validMethod = ["Cash", "UPI", "Bank transfer"].includes(method);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Enter a payment amount greater than zero.");
    }
    if (!paymentDate) {
      throw new Error("Enter a valid payment date.");
    }
    managerDateFilter({ fromDate: paymentDate });
    if (!validMethod) {
      throw new Error("Choose a supported payment method.");
    }
    materializeWageStatements(data, [worker.id]);
    const outstanding = getStatementBalance(data, worker.id);
    if (amount > outstanding) {
      throw new Error("Payment cannot exceed the worker's approved outstanding wages.");
    }
    if (outstanding <= 0) throw new Error("There are no approved outstanding wages to pay.");

    const payment = {
      id: createPaymentId(data.payments),
      workerId: worker.id,
      managerId: manager.id,
      paymentDate,
      amount,
      method,
      status: "Paid",
      isSample: false,
      recordedAt: new Date().toISOString()
    };
    data.payments.push(payment);
    writeData(data);
    return payment;
  }

  function getManagedConversation(workerId) {
    const { data, manager } = requireManagerContext();
    const worker = getManagedWorker(data, manager, workerId);
    const messages = data.messages.filter(
      (message) => message.workerId === worker.id && message.managerId === manager.id
    );
    let messagesChanged = false;
    messages.forEach((message) => {
      if (message.senderRole === "worker" && message.senderId === worker.id && !message.readAt) {
        message.readAt = new Date().toISOString();
        messagesChanged = true;
      }
    });
    if (messagesChanged) writeData(data);
    return messages.sort((first, second) => Date.parse(first.sentAt) - Date.parse(second.sentAt));
  }

  function sendManagerMessage(workerId, text) {
    const { data, manager } = requireManagerContext();
    const worker = getManagedWorker(data, manager, workerId);
    const messageText = String(text || "").trim();
    if (!messageText) {
      throw new Error("Write a message before sending.");
    }
    if (messageText.length > 1000) {
      throw new Error("Messages must be 1,000 characters or fewer.");
    }

    const message = {
      id: createMessageId(data.messages),
      workerId: worker.id,
      managerId: manager.id,
      senderId: manager.id,
      senderRole: "manager",
      text: messageText,
      sentAt: new Date().toISOString(),
      readAt: null,
      isSample: false
    };
    data.messages.push(message);
    writeData(data);
    return message;
  }

  function getManagerNotifications() {
    const { data, manager } = requireManagerContext();
    const workerIds = getManagedWorkerIds(data, manager);
    return data.notifications
      .filter((notification) =>
        notification.managerId === manager.id && workerIds.has(notification.workerId)
      )
      .map((notification) => {
        const worker = data.users.find((user) => user.id === notification.workerId);
        const production = data.productions.find((record) => record.id === notification.productionId);
        return {
          ...notification,
          workerName: worker ? worker.name : "",
          batchNumber: production ? production.batchNumber : ""
        };
      })
      .sort((first, second) => second.createdAt.localeCompare(first.createdAt));
  }

  function markManagerNotificationRead(notificationId) {
    const { data, manager } = requireManagerContext();
    const workerIds = getManagedWorkerIds(data, manager);
    const notification = data.notifications.find(
      (item) =>
        item.id === notificationId &&
        item.managerId === manager.id &&
        workerIds.has(item.workerId)
    );
    if (!notification) {
      throw new Error("The notification is not available to this manager.");
    }
    notification.read = true;
    writeData(data);
    return { ...notification };
  }

  function changeOwnTemporaryPassword(newPassword) {
    const session = getSession();
    if (!session || session.role !== "worker" || !session.mustChangePassword) {
      throw new Error("No temporary-password change is required for this session.");
    }
    const password = String(newPassword || "");
    if (password.length < 8 || password.length > 128) {
      throw new Error("Choose a password between 8 and 128 characters.");
    }
    const data = readData();
    const worker = data.users.find(
      (user) => user.id === session.id && user.role === "worker" && user.active
    );
    if (!worker || !worker.mustChangePassword) {
      throw new Error("The temporary-password account is no longer available.");
    }
    if (password === worker.password) {
      throw new Error("Choose a password different from the temporary password.");
    }
    worker.password = password;
    worker.mustChangePassword = false;
    writeData(data);
    session.mustChangePassword = false;
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return publicUser(worker);
  }

  function changeOwnManagerTemporaryPassword(newPassword) {
    const session = getSession();
    if (!session || session.role !== "manager" || !session.mustChangePassword) {
      throw new Error("No temporary-password change is required for this session.");
    }
    const password = String(newPassword || "");
    if (password.length < 8 || password.length > 128) {
      throw new Error("Choose a password between 8 and 128 characters.");
    }
    const data = readData();
    const manager = data.users.find(
      (user) =>
        user.id === session.id &&
        user.role === "manager" &&
        user.authorized !== false &&
        user.active
    );
    if (!manager || !manager.mustChangePassword) {
      throw new Error("The temporary-password account is no longer available.");
    }
    if (password === manager.password) {
      throw new Error("Choose a password different from the temporary password.");
    }
    manager.password = password;
    manager.mustChangePassword = false;
    writeData(data);
    session.mustChangePassword = false;
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return publicUser(manager);
  }

  window.BeediDemo = Object.freeze({
    authenticate(userId, password, role) {
      const normalizedId = String(userId || "").trim().toUpperCase();
      const user = readData().users.find(
        (candidate) =>
          candidate.id === normalizedId &&
          candidate.role === role &&
          candidate.active &&
          (candidate.role !== "manager" || candidate.authorized !== false) &&
          candidate.password === password
      );
      if (!user) return null;

      const session = publicUser(user);
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return session;
    },
    getSession,
    logout() {
      localStorage.removeItem(SESSION_KEY);
    },
    getWorkerProfile,
    getMyProductionRecords,
    getMyPayments,
    getMyMessages,
    sendWorkerMessage,
    submitProduction,
    getManagerProfile,
    getAdministratorAccount,
    updateAdministratorProfile,
    changeAdministratorPassword,
    getAdministratorManagers,
    createManager,
    authorizeManager,
    updateManager,
    setManagerActive,
    resetManagerPassword,
    getManagedWorkers,
    registerManagedWorker,
    updateManagedWorker,
    resetManagedWorkerPassword,
    getManagedProduction,
    getManagedPayments,
    recordManagedPayment,
    getAdministratorWageRates,
    setAdministratorWageRate,
    inspectManagedProduction,
    getManagedWageStatements,
    approveManagedWageStatement,
    getMyWageStatements,
    getManagedConversation,
    sendManagerMessage,
    getManagerNotifications,
    markManagerNotificationRead,
    changeOwnTemporaryPassword,
    changeOwnManagerTemporaryPassword
  });
})();