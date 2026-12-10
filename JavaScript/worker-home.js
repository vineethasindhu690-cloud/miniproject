const session = window.BeediDemo.getSession();

if (!session || session.role !== "worker") {
  window.location.replace("login.html");
} else {
  try {
    const worker = window.BeediDemo.getWorkerProfile();
    window.WorkerUI.init(worker);
    document.querySelector("#worker-name").textContent = worker.name;
    document.querySelector("#worker-id").textContent = worker.id;
  } catch (error) {
    window.alert(window.WorkerUI.errorMessage(error));
    window.BeediDemo.logout();
    window.location.replace("login.html");
  }
}
