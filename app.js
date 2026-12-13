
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


/* =========================================
   KAYKAY - WORKING VOICE RECORDER
========================================= */

const voiceRecorderPanel = document.getElementById("voiceRecorderPanel");
const startRecording = document.getElementById("startRecording");
const stopRecording = document.getElementById("stopRecording");
const discardRecording = document.getElementById("discardRecording");
const sendVoiceNote = document.getElementById("sendVoiceNote");

const recordingStatus = document.getElementById("recordingStatus");
const recordingTimer = document.getElementById("recordingTimer");
const recordingDot = document.getElementById("recordingDot");
const voicePreview = document.getElementById("voicePreview");

let mediaRecorder = null;
let audioChunks = [];
let audioBlob = null;
let audioUrl = null;
let microphoneStream = null;
let recordingInterval = null;
let recordingSeconds = 0;

/* Open and close the recorder panel */

voiceButton.addEventListener("click", () => {
    voiceRecorderPanel.classList.toggle("hidden");
});

/* Update the recording timer */

function updateRecordingTimer() {
    const minutes = String(
        Math.floor(recordingSeconds / 60)
    ).padStart(2, "0");

    const seconds = String(
        recordingSeconds % 60
    ).padStart(2, "0");

    recordingTimer.textContent = `${minutes}:${seconds}`;
}

/* Start recording */

startRecording.addEventListener("click", async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        recordingStatus.textContent =
            "Voice recording is not supported in this browser.";
        return;
    }

    try {
        audioChunks = [];
        audioBlob = null;

        if (audioUrl) {
            URL.revokeObjectURL(audioUrl);
            audioUrl = null;
        }

        voicePreview.pause();
        voicePreview.removeAttribute("src");
        voicePreview.classList.add("hidden");

        microphoneStream =
            await navigator.mediaDevices.getUserMedia({ audio: true });

        const mimeType = [
            "audio/webm;codecs=opus",
            "audio/webm",
            "audio/mp4"
        ].find(type => MediaRecorder.isTypeSupported(type));

        mediaRecorder = mimeType
            ? new MediaRecorder(microphoneStream, { mimeType })
            : new MediaRecorder(microphoneStream);

        mediaRecorder.ondataavailable = event => {
            if (event.data.size > 0) {
                audioChunks.push(event.data);
            }
        };

        mediaRecorder.onstop = () => {
            audioBlob = new Blob(audioChunks, {
                type: mediaRecorder.mimeType || "audio/webm"
            });

            audioUrl = URL.createObjectURL(audioBlob);

            voicePreview.src = audioUrl;
            voicePreview.classList.remove("hidden");

            recordingStatus.textContent = "Your voice note is ready 💚";
            recordingDot.classList.remove("active");

            sendVoiceNote.disabled = false;
            startRecording.disabled = false;
            stopRecording.disabled = true;

            if (microphoneStream) {
                microphoneStream.getTracks().forEach(track => track.stop());
                microphoneStream = null;
            }
        };

        mediaRecorder.start();

        recordingSeconds = 0;
        updateRecordingTimer();

        recordingStatus.textContent = "Recording...";
        recordingDot.classList.add("active");

        startRecording.disabled = true;
        stopRecording.disabled = false;
        sendVoiceNote.disabled = true;

        recordingInterval = setInterval(() => {
            recordingSeconds++;
            updateRecordingTimer();
        }, 1000);

    } catch (error) {
        recordingStatus.textContent =
            error.name === "NotAllowedError"
                ? "Microphone permission was denied."
                : "Could not start recording. Please try again.";

        console.error("Voice recording error:", error);
    }
});

/* Stop recording */

stopRecording.addEventListener("click", () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
        mediaRecorder.stop();
    }

    clearInterval(recordingInterval);
});

/* Discard recording */

discardRecording.addEventListener("click", () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
        mediaRecorder.stop();
    }

    clearInterval(recordingInterval);

    if (microphoneStream) {
        microphoneStream.getTracks().forEach(track => track.stop());
        microphoneStream = null;
    }

    if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        audioUrl = null;
    }

    audioBlob = null;
    audioChunks = [];

    voicePreview.pause();
    voicePreview.removeAttribute("src");
    voicePreview.classList.add("hidden");

    recordingSeconds = 0;
    updateRecordingTimer();

    recordingStatus.textContent = "Ready to record";
    recordingDot.classList.remove("active");

    startRecording.disabled = false;
    stopRecording.disabled = true;
    sendVoiceNote.disabled = true;

    voiceRecorderPanel.classList.add("hidden");
});

/* Add the recorded voice note to the chat */

sendVoiceNote.addEventListener("click", () => {
    if (!audioBlob || !audioUrl) return;

    const row = document.createElement("div");
    row.className = "message-row sent";

    const bubble = document.createElement("div");
    bubble.className = "voice-message";

    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = audioUrl;

    const caption = document.createElement("small");
    caption.textContent = `🎙 Voice note · ${recordingTimer.textContent}`;

    bubble.appendChild(audio);
    bubble.appendChild(caption);

    const time = document.createElement("span");
    time.className = "message-time";
    time.textContent = getTime();

    row.appendChild(bubble);
    row.appendChild(time);
    chatArea.appendChild(row);

    chatArea.scrollTop = chatArea.scrollHeight;

    // Keep the audio URL alive for playback in the chat.
    audioUrl = null;
    audioBlob = null;
    audioChunks = [];

    voicePreview.pause();
    voicePreview.removeAttribute("src");
    voicePreview.classList.add("hidden");

    recordingSeconds = 0;
    updateRecordingTimer();

    recordingStatus.textContent = "Ready to record";
    recordingDot.classList.remove("active");

    startRecording.disabled = false;
    stopRecording.disabled = true;
    sendVoiceNote.disabled = true;

    voiceRecorderPanel.classList.add("hidden");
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
