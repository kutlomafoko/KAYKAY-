
/* =========================================
   KAYKAY - SUPABASE CONNECTION
========================================= */

const SUPABASE_URL = "https://vbwiwyvcxxdktaiwvzsl.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_ViAQ7RxNb6KmUP84fSGchQ_fpuz2_lQ";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

/* =========================================
   PAGE ELEMENTS
========================================= */

const authPage = document.getElementById("authPage");
const successPage = document.getElementById("successPage");
const worldPage = document.getElementById("worldPage");

const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const authButton = document.getElementById("authButton");
const authMessage = document.getElementById("authMessage");

const nameField = document.getElementById("nameField");
const fullName = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const switchMode = document.getElementById("switchMode");
const switchPrompt = document.getElementById("switchPrompt");

const enterWorld = document.getElementById("enterWorld");
const logoutSuccess = document.getElementById("logoutSuccess");
const logoutWorld = document.getElementById("logoutWorld");

const welcomeText = document.getElementById("welcomeText");

let isRegistering = false;
let currentUser = null;

/* =========================================
   PAGE NAVIGATION
========================================= */

function showPage(page) {
  [authPage, successPage, worldPage].forEach(element => {
    element.classList.add("hidden");
  });

  page.classList.remove("hidden");
  window.scrollTo(0, 0);
}

function showMessage(message, isError = false) {
  authMessage.textContent = message;
  authMessage.style.color = isError ? "#ff9c9c" : "#a5ffd0";
}

function showAuthMode() {
  isRegistering = !isRegistering;

  authForm.reset();
  showMessage("");

  if (isRegistering) {
    authTitle.innerHTML = 'Create your <span>account.</span>';
    authDescription.textContent =
      "A private little universe starts with you.";
    authButton.innerHTML = 'CREATE ACCOUNT <span>↗</span>';
    switchPrompt.textContent = "Already have an account?";
    switchMode.textContent = "Log in";
    nameField.classList.remove("hidden");
    fullName.required = true;
  } else {
    authTitle.innerHTML = 'Welcome <span>back.</span>';
    authDescription.textContent =
      "Your little corner of the universe is waiting.";
    authButton.innerHTML = 'LOG IN <span>↗</span>';
    switchPrompt.textContent = "New to KAYKAY?";
    switchMode.textContent = "Create account";
    nameField.classList.add("hidden");
    fullName.required = false;
  }
}

switchMode.addEventListener("click", showAuthMode);

/* =========================================
   LOGIN AND REGISTRATION
========================================= */

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  authButton.disabled = true;
  authButton.textContent = "PLEASE WAIT...";
  showMessage("");

  try {
    if (isRegistering) {
      const name = fullName.value.trim();

      if (!name) throw new Error("Please enter your name.");

      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
          emailRedirectTo: "https://kutlomafoko.github.io/KAYKAY-/"
        }
      });

      if (error) throw error;

      if (data.session) {
        currentUser = data.user;
        showPage(successPage);
      } else {
        showMessage(
          "Account created! Please check your email and confirm your address before logging in."
        );
      }
    } else {
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      currentUser = data.user;
      showPage(successPage);
    }
  } catch (error) {
    showMessage(error.message, true);
  } finally {
    authButton.disabled = false;
    authButton.innerHTML = isRegistering
      ? 'CREATE ACCOUNT <span>↗</span>'
      : 'LOG IN <span>↗</span>';
  }
});

/* =========================================
   ENTER KAYKAY WORLD
========================================= */

enterWorld.addEventListener("click", () => {
  if (!currentUser) {
    showPage(authPage);
    return;
  }

  const name =
    currentUser.user_metadata?.full_name ||
    currentUser.email?.split("@")[0] ||
    "Beautiful human";

  welcomeText.textContent =
    `Welcome home, ${name}. Your world is ready.`;

  showPage(worldPage);
});

/* =========================================
   LOG OUT
========================================= */

async function logOut() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  currentUser = null;
  showPage(authPage);
}

logoutSuccess.addEventListener("click", logOut);
logoutWorld.addEventListener("click", logOut);

/* =========================================
   IN-APP NAVIGATION
========================================= */

const featureWorkspace = document.getElementById("featureWorkspace");
const workspaceTitle = document.getElementById("workspaceTitle");
const homeButton = document.getElementById("homeButton");

const worldIntro = document.querySelector(".world-intro");
const robotArea = document.querySelector(".robot-area");
const navigationArea = document.querySelector(".navigation-area");

const chatFeature = document.getElementById("chatFeature");
const otherFeature = document.getElementById("otherFeature");

const otherFeatureTitle = document.getElementById("otherFeatureTitle");
const otherFeatureDescription =
  document.getElementById("otherFeatureDescription");

const workspaceTabs = document.querySelectorAll(".workspace-tab");

const featureDescriptions = {
  "Calls": "Your private voice and video calling space is coming next.",
  "KAYKAY AI": "Your little AI companion will live here.",
  "Games": "Enjoy fun games and challenges together.",
  "Our World": "Your relationship timeline, anniversaries and shared calendar.",
  "Memories": "Your favourite pictures, videos and special moments.",
  "Notifications": "Your messages, reminders and important updates.",
  "Settings": "Manage your profile, privacy and preferences."
};

function openFeature(feature) {
  worldIntro.classList.add("hidden");
  robotArea.classList.add("hidden");
  navigationArea.classList.add("hidden");

  featureWorkspace.classList.remove("hidden");

  workspaceTitle.textContent =
    feature === "Chat" ? "Our Chat" : feature;

  workspaceTabs.forEach(tab => {
    tab.classList.toggle(
      "active",
      tab.dataset.feature === feature
    );
  });

  if (feature === "Chat") {
    chatFeature.classList.remove("hidden");
    otherFeature.classList.add("hidden");

    setTimeout(() => {
      const chatArea = document.getElementById("chatArea");
      chatArea.scrollTop = chatArea.scrollHeight;
    }, 50);
  } else {
    chatFeature.classList.add("hidden");
    otherFeature.classList.remove("hidden");

    otherFeatureTitle.textContent = feature;
    otherFeatureDescription.textContent =
      featureDescriptions[feature] || "We're building this part of your world.";
  }
}

/* Homepage floating cards */

document.querySelectorAll(".nav-card").forEach(card => {
  card.addEventListener("click", () => {
    openFeature(card.dataset.feature);
  });
});

/* Switch between features inside KAYKAY */

workspaceTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    openFeature(tab.dataset.feature);
  });
});

/* Return to the world homepage when wanted */

homeButton.addEventListener("click", () => {
  featureWorkspace.classList.add("hidden");

  worldIntro.classList.remove("hidden");
  robotArea.classList.remove("hidden");
  navigationArea.classList.remove("hidden");

  window.scrollTo(0, 0);
});

/* =========================================
   CHAT INTERACTIONS
========================================= */

const chatArea = document.getElementById("chatArea");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");

const emojiButton = document.getElementById("emojiButton");
const emojiPanel = document.getElementById("emojiPanel");

const attachButton = document.getElementById("attachButton");
const fileInput = document.getElementById("fileInput");
const filePreview = document.getElementById("filePreview");

const voiceButton = document.getElementById("voiceButton");

function getTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function addMessage(text) {
  if (!text.trim()) return;

  const row = document.createElement("div");
  row.className = "message-row sent";

  const bubble = document.createElement("div");
  bubble.className = "message";
  bubble.textContent = text;

  const time = document.createElement("span");
  time.className = "message-time";
  time.textContent = getTime();

  row.appendChild(bubble);
  row.appendChild(time);
  chatArea.appendChild(row);

  chatArea.scrollTop = chatArea.scrollHeight;
}

messageForm.addEventListener("submit", event => {
  event.preventDefault();

  const text = messageInput.value.trim();

  if (!text) return;

  addMessage(text);
  messageInput.value = "";
});

emojiButton.addEventListener("click", () => {
  emojiPanel.style.display =
    emojiPanel.style.display === "flex" ? "none" : "flex";
});

emojiPanel.querySelectorAll("span").forEach(emoji => {
  emoji.addEventListener("click", () => {
    messageInput.value += emoji.textContent;
    messageInput.focus();
  });
});

attachButton.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];

  if (file) {
    filePreview.textContent =
      "Selected: " + file.name +
      " (Preview only — uploading is not connected yet)";
  }
});

voiceButton.addEventListener("click", () => {
  alert("Voice notes will be connected in a later step.");
});

/* =========================================
   CHECK EXISTING LOGIN SESSION
========================================= */

async function checkSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error(error.message);
    showPage(authPage);
    return;
  }

  if (data.session) {
    currentUser = data.session.user;
    showPage(successPage);
  } else {
    showPage(authPage);
  }
}

supabaseClient.auth.onAuthStateChange((event, session) => {
  if (session) {
    currentUser = session.user;
  } else if (event === "SIGNED_OUT") {
    currentUser = null;
    showPage(authPage);
  }
});

checkSession();
