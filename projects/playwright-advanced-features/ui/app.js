const authKey = "release-radar-auth";

const readSession = () => {
  const raw = localStorage.getItem(authKey);
  return raw ? JSON.parse(raw) : null;
};

const writeSession = (workspace) => {
  localStorage.setItem(
    authKey,
    JSON.stringify({
      user: "Demo User",
      workspace,
    }),
  );
};

const route = window.location.pathname;

if (route.endsWith("/login.html") || route === "/") {
  const form = document.querySelector("#login-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const workspace = document.querySelector("#workspace").value;
    writeSession(workspace);
    window.location.href = "/dashboard.html";
  });
}

if (route.endsWith("/dashboard.html")) {
  const session = readSession();

  if (!session) {
    window.location.href = "/login.html";
  } else {
    document.querySelector("[data-testid='greeting']").textContent =
      `${session.user} · ${session.workspace.replaceAll("-", " ")}`;

    document.querySelector("#logout-button")?.addEventListener("click", () => {
      localStorage.removeItem(authKey);
      window.location.href = "/login.html";
    });

    fetch("/api/metrics")
      .then((response) => response.json())
      .then((metrics) => {
        document.querySelector("[data-testid='metric-blockers']").textContent = String(
          metrics.blockers,
        );
        document.querySelector("[data-testid='metric-releases']").textContent = String(
          metrics.releasesToday,
        );
        document.querySelector("[data-testid='metric-flaky']").textContent = String(
          metrics.flakyTests,
        );
        document.querySelector("[data-testid='metric-stability']").textContent = String(
          metrics.stability,
        );
        document.querySelector("[data-testid='data-source']").textContent = metrics.source;
      });
  }
}

