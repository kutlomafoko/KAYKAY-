
/* =========================================
   KAYKAY - SUPABASE CONNECTION
========================================= */

// Replace these two values with your own Supabase project details.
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
  authPage.classList.add("hidden");
  successPage.classList.add("hidden");
  worldPage.classList.add("hidden");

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

      if (!name) {
        throw new Error("Please enter your name.");
      }

      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name
          },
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
      const { data, error } = await supabaseClient.auth.signInWithPassword({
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
   ENTER THE KAYKAY WORLD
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

  welcomeText.textContent = `Welcome home, ${name}. Your world is ready.`;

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
   FLOATING NAVIGATION CARDS
========================================= */

const featureDescriptions = {
  "Chat": "Your private space for messages, photos, voice notes and reactions.",
  "Calls": "A place for private voice and video calls between the two of you.",
  "KAYKAY AI": "Meet your AI companion. Talk, ask questions and enjoy little surprises.",
  "Games": "Play fun games together and challenge each other.",
  "Our World": "Your relationship timeline, anniversaries and shared calendar.",
  "Memories": "Keep your favourite pictures, videos and special moments.",
  "Notifications": "Your reminders, messages and important little updates.",
  "Settings": "Manage your profile, privacy and app preferences."
};

const featureMessage = document.getElementById("featureMessage");
const featureTitle = document.getElementById("featureTitle");
const featureDescription = document.getElementById("featureDescription");
const closeFeature = document.getElementById("closeFeature");

document.querySelectorAll(".nav-card").forEach((card) => {
  card.addEventListener("click", () => {
    const feature = card.dataset.feature;

    featureTitle.textContent = feature;
    featureDescription.textContent =
      featureDescriptions[feature] || "This feature is being built.";

    featureMessage.classList.remove("hidden");
  });
});

closeFeature.addEventListener("click", () => {
  featureMessage.classList.add("hidden");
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
