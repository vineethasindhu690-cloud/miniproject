(() => {
  const DATA_KEY = "beedi-demo-data";
  const SESSION_KEY = "beedi-demo-session";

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

  window.BeediDemo = Object.freeze({
    authenticate(userId, password, role) {
      const normalizedId = String(userId || "").trim().toUpperCase();
      const user = readData().users.find(
        (candidate) =>
          candidate.id === normalizedId &&
          candidate.role === role &&
          candidate.active &&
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
    submitProduction
  });
})();