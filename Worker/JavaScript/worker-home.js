const session = window.BeediDemo.getSession();

if (!session || session.role !== "worker") {
  window.location.replace("../../login.html");
} else {
  try {
    const worker = window.BeediDemo.getWorkerProfile();
    window.WorkerUI.init(worker);
    const profileFields = {
      "#home-worker-name": worker.name,
      "#profile-name": worker.name,
      "#profile-worker-id": worker.id,
      "#profile-manager-id": worker.managerId || window.WorkerUI.translate("profile.notAssigned")
    };
    Object.entries(profileFields).forEach(([selector, value]) => {
      const field = document.querySelector(selector);
      if (field) field.textContent = value;
    });
  } catch (error) {
    window.alert(window.WorkerUI.errorMessage(error));
    window.BeediDemo.logout();
    window.location.replace("../../login.html");
  }
}
