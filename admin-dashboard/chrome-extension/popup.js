const TARGETS = {
  cloudflare: { url: "https://dash.cloudflare.com/", match: "https://dash.cloudflare.com/*" },
  firebase: { url: "https://console.firebase.google.com/project/gen-lang-client-0931013854/overview", match: "https://console.firebase.google.com/*" },
  payu: { url: "https://payu.in/business/buttons/113912660", match: "https://payu.in/*" }
};

const $ = (id) => document.getElementById(id);
const log = (message) => {
  const stamp = new Date().toLocaleTimeString();
  $("log").textContent = stamp + "  " + message + "\n" + $("log").textContent;
};

async function openService(name) {
  await chrome.tabs.create({ url: TARGETS[name].url, active: true });
  log("Opened " + name + ". Sign in manually if requested.");
}

async function findServiceTab(name) {
  const tabs = await chrome.tabs.query({ url: TARGETS[name].match });
  return tabs.find(t => t.active) || tabs[0] || null;
}

async function verifyService(name) {
  const tab = await findServiceTab(name);
  const status = $(name === "cloudflare" ? "cf-status" : name === "firebase" ? "fb-status" : "payu-status");
  if (!tab) {
    status.textContent = "TAB NOT OPEN";
    status.className = "status bad";
    log(name + ": open the service in Chrome first.");
    return false;
  }
  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (service) => {
        const text = (document.body?.innerText || "").toLowerCase();
        const url = location.href.toLowerCase();
        if (service === "cloudflare") {
          const login = /login|sign in|log in/.test(url) || /sign in to cloudflare|log in to cloudflare/.test(text.slice(0, 1800));
          const app = /dash.cloudflare.com/.test(url) && /workers|r2|account home|websites|compute/.test(text);
          return { loggedIn: !login && app, reason: login ? "login page detected" : app ? "dashboard content detected" : "session not confidently identified" };
        }
        if (service === "firebase") {
          const login = /accounts.google.com/.test(url) || /sign in|choose an account/.test(text.slice(0, 1500));
          const app = /console.firebase.google.com/.test(url) && (/project overview|project settings|remote config|build/.test(text));
          return { loggedIn: !login && app, reason: login ? "Google sign-in detected" : app ? "Firebase console content detected" : "project console not confidently identified" };
        }
        const login = /login|signin|sign-in/.test(url) || /enter your email|payu password|login using otp|sign in to payu/.test(text.slice(0, 1800));
        const app = /payu\.in/.test(url) && (/button details|button id|update button|payment buttons|business summary|payment tools/.test(text));
        return { loggedIn: !login && app, reason: login ? "PayU sign-in page detected" : app ? "PayU button/dashboard content detected" : "PayU merchant page not confidently identified" };
      },
      args: [name]
    });
    if (result?.loggedIn) {
      status.textContent = "LOGIN DETECTED";
      status.className = "status ok";
      log(name + ": login detected — " + result.reason);
      return true;
    }
    status.textContent = "NOT VERIFIED";
    status.className = "status bad";
    log(name + ": not verified — " + (result?.reason || "unknown page"));
    return false;
  } catch (error) {
    status.textContent = "CHECK FAILED";
    status.className = "status bad";
    log(name + ": check failed — " + error.message);
    return false;
  }
}

document.querySelectorAll("[data-open]").forEach(button =>
  button.addEventListener("click", () => openService(button.dataset.open))
);
document.querySelectorAll("[data-check]").forEach(button =>
  button.addEventListener("click", () => verifyService(button.dataset.check))
);
$("check-all").addEventListener("click", async () => {
  $("check-all").disabled = true;
  const results = await Promise.all(["cloudflare", "firebase", "payu"].map(verifyService));
  log(results.every(Boolean) ? "All three login sessions detected." : "One or more services still need sign-in/verification.");
  $("check-all").disabled = false;
});
