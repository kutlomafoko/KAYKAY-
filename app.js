
/* =========================================
   KAYKAY - SUPABASE CONNECTION
========================================= */

const SUPABASE_URL = "https://vbwiwyvcxxdktaiwvzsl.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_ViAQ7RxNb6KmUP84fSGchQ_fpuz2_lQ";
const KAYKAY_COUPLE_ID = "7f8c2d91-6a43-4b75-9e12-3c5d8a0f6b21";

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

loadPersonalCompanion();

showPage(worldPage);
});

/* =========================================
   LOG OUT
========================================= */

async function logOut() {
  const { error } = await supabaseClient.auth.signOut();
   if (notificationChannel) {
  await supabaseClient.removeChannel(notificationChannel);
  notificationChannel = null;
}

window.speechSynthesis?.cancel();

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
const cinemaFeature = document.getElementById("cinemaFeature");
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
  "Cinema": "Lets enjoy movies together Babes💋.",
  "Notifications": "Your messages, reminders and important updates.",
  "Settings": "Manage your profile, privacy and preferences."
};

function openFeature(feature) {
  if (!featureWorkspace) {
    console.error("KAYKAY workspace is missing.");
    return;
  }

  // Hide homepage
  worldIntro?.classList.add("hidden");
  robotArea?.classList.add("hidden");
  navigationArea?.classList.add("hidden");

  // Show workspace
  featureWorkspace.classList.remove("hidden");

  workspaceTitle.textContent = feature;

  // Hide every feature screen first
  chatFeature?.classList.add("hidden");
  document.getElementById("callsFeature")?.classList.add("hidden");
  cinemaFeature?.classList.add("hidden");
  otherFeature?.classList.add("hidden");

  // Open selected feature
  if (feature === "Chat") {

    chatFeature?.classList.remove("hidden");
    loadChatMessages();

  } else if (feature === "Calls") {

    document.getElementById("callsFeature")
      ?.classList.remove("hidden");

  } else if (feature === "Cinema") {

    cinemaFeature?.classList.remove("hidden");
     loadCinemaMovies();
     startCinemaSync();
     startCinemaVideoSignaling();

  } else {

    otherFeature?.classList.remove("hidden");

    otherFeatureTitle.textContent = feature;

    otherFeatureDescription.textContent =
      featureDescriptions[feature] ||
      "We're building this part of your world.";
  }

  // Highlight selected tab
  document.querySelectorAll(".workspace-tab").forEach(tab => {
    tab.classList.toggle(
      "active",
      tab.dataset.feature === feature
    );
  });

  window.scrollTo(0, 0);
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


/* =========================================
   KAYKAY - PERMANENT TEXT MESSAGES
========================================= */

function displaySavedMessage(savedMessage) {
  const row = document.createElement("div");

  row.className =
    savedMessage.sender_id === currentUser.id
      ? "message-row sent"
      : "message-row received";

  const bubble = document.createElement("div");
  bubble.className = "message";
  bubble.textContent = savedMessage.message;

  const time = document.createElement("span");
  time.className = "message-time";
  time.textContent = new Date(
    savedMessage.created_at
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  row.appendChild(bubble);
  row.appendChild(time);
  chatArea.appendChild(row);
}

/* Load previous messages */

async function loadChatMessages() {
  if (!currentUser) return;

  chatArea.innerHTML = "<p>Loading your memories... 💚</p>";

  const { data, error } = await supabaseClient
    .from("chat_messages")
    .select("*")
    .eq("couple_id", KAYKAY_COUPLE_ID)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Chat loading error:", error);
    chatArea.innerHTML =
      "<p>Could not load messages. Please try again.</p>";
    return;
  }

  chatArea.innerHTML = "";

  data.forEach(message => {
    displaySavedMessage(message);
  });

  chatArea.scrollTop = chatArea.scrollHeight;
}

/* Save and send a new message */

messageForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = messageInput.value.trim();

  if (!text || !currentUser) return;

  const sendButton = messageForm.querySelector(
    'button[type="submit"]'
  );

  if (sendButton) sendButton.disabled = true;

  try {
    const { data, error } = await supabaseClient
      .from("chat_messages")
      .insert({
        couple_id: KAYKAY_COUPLE_ID,
        sender_id: currentUser.id,
        message: text
      })
      .select()
      .single();

    if (error) throw error;

    displaySavedMessage(data);

    messageInput.value = "";
    chatArea.scrollTop = chatArea.scrollHeight;

  } catch (error) {
    console.error("Message sending error:", error);
    alert("Your message could not be saved. Please try again.");
  } finally {
    if (sendButton) sendButton.disabled = false;
  }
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
   KAYKAY - PRESS AND HOLD VOICE NOTES
========================================= */

let voiceHoldActive = false;
let voiceStream = null;
let voiceRecorder = null;
let voiceChunks = [];
let voiceStartedAt = 0;
let voiceStarting = false;

voiceButton.addEventListener("pointerdown", async (event) => {
    event.preventDefault();
   voiceButton.setPointerCapture(event.pointerId);

    if (voiceHoldActive || voiceStarting) return;

    voiceHoldActive = true;
    voiceStarting = true;

    voiceButton.classList.add("recording");
    voiceButton.textContent = "💋";

    try {
        if (!navigator.mediaDevices?.getUserMedia ||
            !window.MediaRecorder) {
            throw new Error("Voice recording is not supported.");
        }

        voiceStream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        // If the finger was released while permission was requested,
        // don't start recording.
        if (!voiceHoldActive) {
            voiceStream.getTracks().forEach(track => track.stop());
            voiceStream = null;
            return;
        }

        voiceChunks = [];

        const mimeType = [
            "audio/webm;codecs=opus",
            "audio/webm",
            "audio/mp4"
        ].find(type => MediaRecorder.isTypeSupported(type));

        voiceRecorder = mimeType
            ? new MediaRecorder(voiceStream, { mimeType })
            : new MediaRecorder(voiceStream);

        voiceRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                voiceChunks.push(event.data);
            }
        };

        voiceRecorder.onstop = () => {
            const blob = new Blob(voiceChunks, {
                type: voiceRecorder.mimeType || "audio/webm"
            });

            if (blob.size > 0) {
                addVoiceMessage(blob);
            }

            if (voiceStream) {
                voiceStream.getTracks().forEach(track => track.stop());
                voiceStream = null;
            }

            voiceChunks = [];
            voiceRecorder = null;
        };

        voiceStartedAt = Date.now();
        voiceRecorder.start();
        voiceStarting = false;

        // The user may have released while the recorder was starting.
        if (!voiceHoldActive && voiceRecorder.state === "recording") {
            voiceRecorder.stop();
        }

    } catch (error) {
        console.error("Microphone error:", error);

        alert(
            error.name === "NotAllowedError"
                ? "Please allow microphone access to send voice notes."
                : error.message || "Could not start voice recording."
        );

        if (voiceStream) {
            voiceStream.getTracks().forEach(track => track.stop());
            voiceStream = null;
        }

        resetVoiceButton();
    } finally {
        voiceStarting = false;
    }
});

/* Release finger to send */

function releaseVoiceButton() {
    if (!voiceHoldActive) return;

    voiceHoldActive = false;
    resetVoiceButton();

    if (voiceRecorder && voiceRecorder.state === "recording") {
        voiceRecorder.stop();
    }
}

voiceButton.addEventListener("pointerup", releaseVoiceButton);
voiceButton.addEventListener("pointercancel", releaseVoiceButton);
voiceButton.addEventListener("contextmenu", event => event.preventDefault());

/* Reset microphone appearance */

function resetVoiceButton() {
    voiceButton.classList.remove("recording");
    voiceButton.textContent = "🎙️";
}

/* Create the voice message inside chat */

function addVoiceMessage(blob) {
    const audioUrl = URL.createObjectURL(blob);

    const durationSeconds = Math.max(
        1,
        Math.round((Date.now() - voiceStartedAt) / 1000)
    );

    const minutes = String(
        Math.floor(durationSeconds / 60)
    ).padStart(2, "0");

    const seconds = String(
        durationSeconds % 60
    ).padStart(2, "0");

    const row = document.createElement("div");
    row.className = "message-row sent";

    const bubble = document.createElement("div");
    bubble.className = "voice-message";

    const playButton = document.createElement("button");
    playButton.className = "voice-play-button";
    playButton.type = "button";
    playButton.textContent = "💚";
    playButton.setAttribute("aria-label", "Play voice note");

    const wave = document.createElement("div");
    wave.className = "voice-wave";

    for (let i = 0; i < 16; i++) {
        wave.appendChild(document.createElement("span"));
    }

    const details = document.createElement("div");
    details.className = "voice-details";

    const duration = document.createElement("small");
    duration.className = "voice-duration";
    duration.textContent = `${minutes}:${seconds}`;

    const audio = document.createElement("audio");
    audio.src = audioUrl;
    audio.preload = "metadata";

    audio.addEventListener("ended", () => {
        bubble.classList.remove("playing");
        playButton.textContent = "💚";
    });

    playButton.addEventListener("click", async () => {
        if (audio.paused) {
            // Pause other voice notes before playing this one.
            document.querySelectorAll(".voice-message audio").forEach(other => {
                if (other !== audio) {
                    other.pause();
                    other.closest(".voice-message")?.classList.remove("playing");
                    const otherButton = other.closest(".voice-message")
                        ?.querySelector(".voice-play-button");

                    if (otherButton) otherButton.textContent = "💚";
                }
            });

            try {
                await audio.play();
                bubble.classList.add("playing");
                playButton.textContent = "⏸️";
            } catch (error) {
                console.error("Could not play voice note:", error);
            }
        } else {
            audio.pause();
            bubble.classList.remove("playing");
            playButton.textContent = "💚";
        }
    });

    details.appendChild(wave);
    details.appendChild(duration);

    bubble.appendChild(playButton);
    bubble.appendChild(details);
    bubble.appendChild(audio);

    const time = document.createElement("span");
    time.className = "message-time";
    time.textContent = getTime();

    row.appendChild(bubble);
    row.appendChild(time);

    chatArea.appendChild(row);
    chatArea.scrollTop = chatArea.scrollHeight;
}



        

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



/* =========================================
   KAYKAY - PERSONAL AI COMPANIONS
========================================= */

// ENTER THE TWO LOGIN EMAIL ADDRESSES HERE
const MY_ACCOUNT_EMAIL = "mafokokutlo456@gmail.com".toLowerCase().trim();
const PARTNER_ACCOUNT_EMAIL = "hulekatlo06@gmail.com".toLowerCase().trim();

// Companion profiles
const companions = {
  chichi: {
    id: "chichi",
    name: "CHICHI",
    model: "models/chichi.glb",
    button: "💚 Talk to Chichi",
    greeting:
      "Hello, beautiful! I'm Chichi, your little KAYKAY companion. I'm so happy to see you again. Let's make today wonderful!",
    idleAnimation: "Sitting",
    greetingAnimation: "Look_Wave",
    pitch: 1.15,
    rate: 0.92
  },

  bubu: {
    id: "bubu",
    name: "BUBU",
    model: "models/bubu.glb",
    button: "💙 Talk to BuBu",
    greeting:
      "Hey boss! I'm BuBu, your personal KAYKAY companion. I'm happy you're here. Let's see what today has waiting for us!",
    idleAnimation: "Sitting",
    greetingAnimation: "Look_Wave",
    pitch: 1.05,
    rate: 0.95
  }
};

const chichiModel = document.getElementById("chichiModel");
const chichiArea = document.querySelector(".chichi-area");
const chichiSpeakButton = document.getElementById("chichiSpeakButton");
const chichiStatus = document.getElementById("chichiStatus");
const companionCaption = document.querySelector(".robot-caption");

let activeCompanion = null;
let companionGreetingTimer = null;

// Identify the owner and load their personal robot
function loadPersonalCompanion() {
  if (!currentUser) return;

  const email = (currentUser.email || "").toLowerCase().trim();

  if (email === MY_ACCOUNT_EMAIL) {
    activeCompanion = companions.chichi;
  } else if (email === PARTNER_ACCOUNT_EMAIL) {
    activeCompanion = companions.bubu;
  } else {
    activeCompanion = null;

    if (chichiStatus) {
      chichiStatus.textContent =
        "No companion has been assigned to this account yet.";
    }

    if (chichiSpeakButton) {
      chichiSpeakButton.disabled = true;
    }

    return;
  }

  const companion = activeCompanion;
  startPersonalNotifications();

  if (chichiModel) {
    chichiModel.pause();
    chichiModel.removeAttribute("animation-loop");
  }

  if (chichiArea) {
    chichiArea.classList.remove("speaking", "happy", "bubu-mode");
    chichiArea.classList.toggle(
      "bubu-mode",
      companion.id === "bubu"
    );
  }

  if (companionCaption) {
    companionCaption.innerHTML =
      `${companion.name} <span>•</span> YOUR LITTLE COMPANION`;
  }

  if (chichiSpeakButton) {
    chichiSpeakButton.disabled = false;
    chichiSpeakButton.textContent = companion.button;
  }

  if (chichiStatus) {
    chichiStatus.textContent =
      `${companion.name} is waking up... 💚`;
  }

  // Stop an old greeting and load the correct model
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  clearTimeout(companionGreetingTimer);

  if (chichiModel) {
    chichiModel.removeAttribute("src");

    setTimeout(() => {
      if (activeCompanion !== companion) return;

      chichiModel.setAttribute("src", companion.model);
    }, 150);
  }
}

// Play the companion's animations after the model loads
if (chichiModel) {
  chichiModel.addEventListener("load", () => {
    const companion = activeCompanion;
    if (!companion) return;

    if (chichiStatus) {
      chichiStatus.textContent =
        `${companion.name} is awake and ready! 💚`;
    }

    const animations = chichiModel.availableAnimations || [];

    const wave = animations.find(name =>
      name.toLowerCase().includes("look_wave")
    );

    const idle = animations.find(name =>
      name.toLowerCase().includes("sitting")
    );

    chichiModel.removeAttribute("animation-loop");

    if (wave) {
      chichiModel.animationName = wave;
      chichiModel.play();

      // Return to the resting animation after the greeting
      companionGreetingTimer = setTimeout(() => {
        if (activeCompanion !== companion) return;

        if (idle) {
          chichiModel.setAttribute("animation-loop", "");
          chichiModel.animationName = idle;
          chichiModel.play();
        }
      }, 3500);

    } else if (idle) {
      chichiModel.setAttribute("animation-loop", "");
      chichiModel.animationName = idle;
      chichiModel.play();
    }
  });

  chichiModel.addEventListener("error", () => {
    if (chichiStatus) {
      chichiStatus.textContent =
        "I couldn't load my 3D model. Please check my model file.";
    }
  });
}

// Let the active companion speak
if (chichiSpeakButton) {
  chichiSpeakButton.addEventListener("click", () => {
    if (!activeCompanion) return;

    if (!("speechSynthesis" in window)) {
      chichiStatus.textContent =
        "Your browser doesn't support speech.";
      return;
    }

    window.speechSynthesis.cancel();

    const companion = activeCompanion;
    const voice = new SpeechSynthesisUtterance(
      companion.greeting
    );

    voice.rate = companion.rate;
    voice.pitch = companion.pitch;
    voice.volume = 1;

    voice.onstart = () => {
      if (activeCompanion !== companion) return;

      chichiArea?.classList.add("speaking", "happy");
      chichiStatus.textContent =
        `${companion.name} is talking to you... 💚`;

      chichiSpeakButton.textContent =
        `✨ ${companion.name} is speaking`;
    };

    voice.onend = () => {
      if (activeCompanion !== companion) return;

      chichiArea?.classList.remove("speaking");
      chichiStatus.textContent = "That was lovely! 💚";
      chichiSpeakButton.textContent = companion.button;

      setTimeout(() => {
        chichiArea?.classList.remove("happy");
      }, 1500);
    };

    voice.onerror = () => {
      if (activeCompanion !== companion) return;

      chichiArea?.classList.remove("speaking", "happy");
      chichiStatus.textContent =
        "I couldn't speak. Please try again.";

      chichiSpeakButton.textContent = companion.button;
    };

    window.speechSynthesis.speak(voice);
  });
}


/* =========================================
   KAYKAY - PERSONAL REALTIME NOTIFICATIONS
========================================= */

let notificationChannel = null;

async function startPersonalNotifications() {
  if (!currentUser || !activeCompanion) return;

  // Remove any previous user's notification listener
  if (notificationChannel) {
    await supabaseClient.removeChannel(notificationChannel);
    notificationChannel = null;
  }

  const listeningUserId = currentUser.id;

  notificationChannel = supabaseClient
    .channel("personal-notifications-" + listeningUserId)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "user_notifications",
        filter: "user_id=eq." + listeningUserId
      },
      (payload) => {
        // Ignore notifications if the logged-in account changed
        if (!currentUser || currentUser.id !== listeningUserId) return;

        const notification = payload.new;
        const companion = activeCompanion;

        if (!companion) return;

        const message =
          notification.message ||
          "You have a new notification!";

        if (chichiStatus) {
          chichiStatus.textContent =
            "💌 " + message;
        }

        // Give the correct companion a speaking glow
        chichiArea?.classList.add("speaking", "happy");

        // Announce the notification when browser speech is available
        if (
          "speechSynthesis" in window &&
          !window.speechSynthesis.speaking
        ) {
          const announcement =
            new SpeechSynthesisUtterance(message);

          announcement.rate = companion.rate;
          announcement.pitch = companion.pitch;
          announcement.volume = 1;

          announcement.onend = () => {
            if (activeCompanion !== companion) return;

            chichiArea?.classList.remove("speaking");

            if (chichiStatus) {
              chichiStatus.textContent =
                companion.name + " is here for you! 💚";
            }
          };

          window.speechSynthesis.speak(announcement);
        }
      }
    )
    .subscribe((status) => {
      console.log(
        "Personal notification connection:",
        status
      );
    });
}


/* =========================================
   KAYKAY - VIDEO CALL CAMERA TEST
========================================= */

const videoModeButton = document.getElementById("videoMode");
const localCallVideo = document.getElementById("localCallVideo");
const videoPlaceholder = document.getElementById("videoPlaceholder");
const callStatus = document.getElementById("callStatus");

let kaykayLocalStream = null;

videoModeButton.addEventListener("click", async () => {
  try {
    callStatus.textContent = "Connecting your camera...";

    kaykayLocalStream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true
    });

    localCallVideo.srcObject = kaykayLocalStream;
    await localCallVideo.play();

    videoPlaceholder.classList.add("hidden");
    callStatus.textContent = "Camera connected 💚";

  } catch (error) {
    console.error("Camera error:", error);
    callStatus.textContent =
      "Camera or microphone permission was denied.";
  }
});



/* =========================================
   KAYKAY CINEMA - MOVIE UPLOAD
========================================= */

const cinemaUploadButton = document.getElementById("cinemaUploadButton");
const cinemaUploadInput = document.getElementById("cinemaUploadInput");
const cinemaUploadStatus = document.getElementById("cinemaUploadStatus");

if (cinemaUploadButton && cinemaUploadInput) {

  // Open phone's video picker
  cinemaUploadButton.addEventListener("click", () => {
    cinemaUploadInput.click();
  });

  // Upload selected movie
  cinemaUploadInput.addEventListener("change", async () => {

    const file = cinemaUploadInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      cinemaUploadStatus.textContent =
        "Please choose a video file.";
      cinemaUploadInput.value = "";
      return;
    }

    try {

      cinemaUploadButton.disabled = true;
      cinemaUploadStatus.textContent =
        "Uploading your movie... 🎬 Please wait.";

      // Make a safe filename
      const safeName = file.name
        .replace(/[^a-zA-Z0-9._-]/g, "_");

      const filePath =
        `${KAYKAY_COUPLE_ID}/${Date.now()}_${safeName}`;

      // Upload to private Supabase Storage
      const { data, error } = await supabaseClient
        .storage
        .from("cinema-movies")
        .upload(filePath, file, {
          cacheControl: "3600",
          contentType: file.type,
          upsert: false
        });

      if (error) throw error;

      cinemaUploadStatus.textContent =
        "Movie uploaded successfully! 💚";
       await loadCinemaMovies();

      console.log("Cinema movie uploaded:", data);

    } catch (error) {

      console.error("Cinema upload error:", error);

      cinemaUploadStatus.textContent =
        "Upload failed: " + error.message;

    } finally {

      cinemaUploadButton.disabled = false;
      cinemaUploadInput.value = "";

    }

  });

}


/* =========================================
   KAYKAY CINEMA - MOVIE LIBRARY
========================================= */

async function loadCinemaMovies() {

  const library = document.getElementById("cinemaMovieLibrary");
  const status = document.getElementById("cinemaUploadStatus");

  if (!library) return;

  library.textContent = "Loading our movies... 🎬";

  try {

    const { data: movies, error } = await supabaseClient
      .storage
      .from("cinema-movies")
      .list(KAYKAY_COUPLE_ID, {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" }
      });

    if (error) throw error;

    library.replaceChildren();

    if (!movies || movies.length === 0) {
      library.textContent = "No movies yet. Upload our first movie! 💚";
      return;
    }

    for (const movie of movies) {

      if (!movie.name || movie.name === ".emptyFolderPlaceholder") {
        continue;
      }

      const filePath = `${KAYKAY_COUPLE_ID}/${movie.name}`;

      const { data: signedFile, error: urlError } =
        await supabaseClient
          .storage
          .from("cinema-movies")
          .createSignedUrl(filePath, 3600);

      if (urlError) {
        console.error("Could not load movie:", urlError);
        continue;
      }

      const card = document.createElement("div");
      card.className = "cinema-movie-card";

      const title = document.createElement("p");
      title.textContent = movie.name.replace(/^\d+_/, "");

      const watchButton = document.createElement("button");
      watchButton.type = "button";
      watchButton.textContent = "▶ Watch movie";

      watchButton.addEventListener("click", () => {
  selectCinemaMovie(filePath);
});

      card.appendChild(title);
      card.appendChild(watchButton);

      library.appendChild(card);
    }

    if (status) {
      status.textContent = `${movies.length} movie(s) in our collection 💚`;
    }

  } catch (error) {

    console.error("Cinema library error:", error);
    library.textContent = "Could not load our movies: " + error.message;

  }
}


/* =========================================
   KAYKAY CINEMA - SHARED PLAYBACK SYNC
========================================= */

let cinemaSyncChannel = null;
let applyingRemoteCinemaState = false;
let lastCinemaPositionUpdate = 0;

const cinemaPlayer = document.getElementById("cinemaMoviePlayer");
const cinemaPlaceholder = document.getElementById("cinemaPlaceholder");

// Prevent remote actions from being sent straight back
function suppressCinemaEvents() {
  applyingRemoteCinemaState = true;

  setTimeout(() => {
    applyingRemoteCinemaState = false;
  }, 1000);
}

// Send playback information to Supabase
async function saveCinemaState(status, position, moviePath) {

  if (!currentUser) return;

  const { error } = await supabaseClient
    .from("cinema_sync_state")
    .upsert({
      couple_id: KAYKAY_COUPLE_ID,
      movie_path: moviePath,
      playback_status: status,
      playback_position: position,
      updated_by: currentUser.id,
      updated_at: new Date().toISOString()
    }, {
      onConflict: "couple_id"
    });

  if (error) {
    console.error("Cinema sync save error:", error);
  }
}

// Select a movie and share that selection
async function selectCinemaMovie(filePath) {

  if (!currentUser || !cinemaPlayer) return;

  try {

    const { data, error } = await supabaseClient
      .storage
      .from("cinema-movies")
      .createSignedUrl(filePath, 3600);

    if (error) throw error;

    suppressCinemaEvents();

    cinemaPlayer.pause();
    cinemaPlayer.src = data.signedUrl;
    cinemaPlayer.load();

    cinemaPlaceholder?.classList.add("hidden");

    await new Promise((resolve, reject) => {

      cinemaPlayer.addEventListener("loadedmetadata", resolve, {
        once: true
      });

      cinemaPlayer.addEventListener("error", reject, {
        once: true
      });

    });

    cinemaPlayer.currentTime = 0;

    await saveCinemaState(
      "paused",
      0,
      filePath
    );

    // Start playback after the user selects the movie
    try {
      await cinemaPlayer.play();
    } catch (error) {
      console.log("Tap Play to begin watching:", error);
    }

  } catch (error) {

    console.error("Movie selection error:", error);
    alert("Could not open this movie. Please try again.");

  }
}

// Apply a movie and its playback position from the other account
async function applyCinemaState(state) {

  if (!state || !cinemaPlayer || !currentUser) return;

  if (!state.movie_path) return;

  try {

    // Only load a new movie if necessary
    if (
      cinemaPlayer.dataset.moviePath !== state.movie_path
    ) {

      const { data, error } = await supabaseClient
        .storage
        .from("cinema-movies")
        .createSignedUrl(state.movie_path, 3600);

      if (error) throw error;

      suppressCinemaEvents();

      cinemaPlayer.pause();
      cinemaPlayer.src = data.signedUrl;
      cinemaPlayer.dataset.moviePath = state.movie_path;
      cinemaPlayer.load();

      cinemaPlaceholder?.classList.add("hidden");

      await new Promise((resolve, reject) => {

        cinemaPlayer.addEventListener("loadedmetadata", resolve, {
          once: true
        });

        cinemaPlayer.addEventListener("error", reject, {
          once: true
        });

      });
    }

    suppressCinemaEvents();

    const targetPosition = Number(state.playback_position) || 0;

    // Correct playback drift when the difference is noticeable
    if (
      Math.abs(cinemaPlayer.currentTime - targetPosition) > 1.5
    ) {
      cinemaPlayer.currentTime = targetPosition;
    }

    if (state.playback_status === "playing") {

      try {
        await cinemaPlayer.play();
      } catch (error) {
        console.log(
          "Browser needs a user tap before remote playback can start.",
          error
        );
      }

    } else {

      cinemaPlayer.pause();

    }

  } catch (error) {

    console.error("Could not apply shared cinema state:", error);

  }
}

// Listen for the other partner's changes
async function startCinemaSync() {

  if (!currentUser || !cinemaPlayer) return;

  if (cinemaSyncChannel) {
    return;
  }

  cinemaSyncChannel = supabaseClient
    .channel("kaykay-shared-cinema")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "cinema_sync_state",
        filter: "couple_id=eq." + KAYKAY_COUPLE_ID
      },
      async (payload) => {

        const state = payload.new;

        if (!state) return;

        // Ignore changes made by this same account
        if (state.updated_by === currentUser?.id) return;

        await applyCinemaState(state);

      }
    )
    .subscribe(async (status) => {

      console.log("Cinema sync connection:", status);

      if (status === "SUBSCRIBED") {

        // Load the last saved shared movie state
        const { data, error } = await supabaseClient
          .from("cinema_sync_state")
          .select("*")
          .eq("couple_id", KAYKAY_COUPLE_ID)
          .maybeSingle();

        if (error) {
          console.error("Cinema sync loading error:", error);
          return;
        }

        if (data) {
          await applyCinemaState(data);
        }

      }

    });

}

// Share Play and Pause
if (cinemaPlayer) {

  cinemaPlayer.addEventListener("play", async () => {

    if (applyingRemoteCinemaState) return;

    await saveCinemaState(
      "playing",
      cinemaPlayer.currentTime,
      cinemaPlayer.dataset.moviePath || null
    );

  });

  cinemaPlayer.addEventListener("pause", async () => {

    if (applyingRemoteCinemaState) return;

    if (!cinemaPlayer.dataset.moviePath) return;

    await saveCinemaState(
      "paused",
      cinemaPlayer.currentTime,
      cinemaPlayer.dataset.moviePath
    );

  });

  // Share skipping forward and backward
  cinemaPlayer.addEventListener("seeked", async () => {

    if (applyingRemoteCinemaState) return;

    if (!cinemaPlayer.dataset.moviePath) return;

    await saveCinemaState(
      cinemaPlayer.paused ? "paused" : "playing",
      cinemaPlayer.currentTime,
      cinemaPlayer.dataset.moviePath
    );

  });

  // Periodically share the current position while playing
  cinemaPlayer.addEventListener("timeupdate", async () => {

    if (applyingRemoteCinemaState) return;

    if (cinemaPlayer.paused) return;

    if (!cinemaPlayer.dataset.moviePath) return;

    const now = Date.now();

    if (now - lastCinemaPositionUpdate < 5000) return;

    lastCinemaPositionUpdate = now;

    await saveCinemaState(
      "playing",
      cinemaPlayer.currentTime,
      cinemaPlayer.dataset.moviePath
    );

  });

}



/* =========================================
   KAYKAY CINEMA - LIVE VIDEO CALL
========================================= */

const cinemaConnectButton =
  document.getElementById("cinemaConnectButton");

const cinemaEndCallButton =
  document.getElementById("cinemaEndCallButton");

const cinemaCallStatus =
  document.getElementById("cinemaCallStatus");

const cinemaLocalVideo =
  document.getElementById("cinemaLocalVideo");

const cinemaPartnerVideo =
  document.getElementById("cinemaPartnerVideo");

const cinemaLocalPlaceholder =
  document.getElementById("cinemaLocalPlaceholder");

const cinemaPartnerPlaceholder =
  document.getElementById("cinemaPartnerPlaceholder");

// Your two KAYKAY accounts
const CINEMA_PARTNERS = {
  "2aef501c-e817-4c10-875e-957f40e816eb":
    "ccd0e9de-459f-4521-b2ea-e10806ab8fa5",

  "ccd0e9de-459f-4521-b2ea-e10806ab8fa5":
    "2aef501c-e817-4c10-875e-957f40e816eb"
};

let cinemaPeerConnection = null;
let cinemaCameraStream = null;
let cinemaSignalChannel = null;
let cinemaSignalReady = false;
let cinemaPendingCandidates = [];


/* =========================================
   METERED TURN SERVER
========================================= */

const METERED_DOMAIN = "kutlotech.metered.live";

// Paste your credential API key here on GitHub.
// Do NOT paste your account Secret Key.
const METERED_TURN_API_KEY = "16f522b3b9e0a098b1e4cafb69168090a307";

async function cinemaGetIceServers() {

  const response = await fetch(
    `https://${METERED_DOMAIN}/api/v1/turn/credentials?apiKey=${encodeURIComponent(METERED_TURN_API_KEY)}`
  );

  if (!response.ok) {
    throw new Error("Could not fetch TURN server settings: " + response.status);
  }

  const iceServers = await response.json();

  if (!Array.isArray(iceServers) || iceServers.length === 0) {
    throw new Error("Metered returned no ICE servers.");
  }

  return iceServers;
}


function cinemaSetStatus(message) {
  if (cinemaCallStatus) {
    cinemaCallStatus.textContent = message;
  }
}

// Get camera and microphone
async function cinemaGetCamera() {
  if (cinemaCameraStream) return cinemaCameraStream;

  cinemaSetStatus("Requesting camera and microphone permission...");

  cinemaCameraStream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true
  });

  cinemaLocalVideo.srcObject = cinemaCameraStream;
  cinemaLocalVideo.muted = true;

  await cinemaLocalVideo.play();

  cinemaLocalPlaceholder?.classList.add("hidden");
  cinemaEnableMediaControls(); 

  return cinemaCameraStream;
}

// Send connection information to your partner
async function cinemaSendSignal(type, payload = null) {
  if (!currentUser) return;

  const partnerId = CINEMA_PARTNERS[currentUser.id];

  if (!partnerId) {
    throw new Error("Could not identify your KAYKAY partner.");
  }

  const { error } = await supabaseClient
    .from("cinema_signals")
    .insert({
      couple_id: KAYKAY_COUPLE_ID,
      sender_id: currentUser.id,
      receiver_id: partnerId,
      signal_type: type,
      payload: payload
    });

  if (error) throw error;
}

// Create the live connection
async function cinemaCreatePeerConnection() {
  if (cinemaPeerConnection) return cinemaPeerConnection;

  cinemaPeerConnection =
    new RTCPeerConnection({
      iceServers: await cinemaGetIceServers()
    });

  cinemaCameraStream.getTracks().forEach(track => {
    cinemaPeerConnection.addTrack(track, cinemaCameraStream);
  });

  cinemaPeerConnection.onicecandidate = async event => {
    if (!event.candidate) return;

    try {
      await cinemaSendSignal("ice", event.candidate.toJSON());
    } catch (error) {
      console.error("ICE sending error:", error);
    }
  };

  cinemaPeerConnection.ontrack = async event => {
    cinemaPartnerVideo.srcObject = event.streams[0];

    cinemaPartnerPlaceholder?.classList.add("hidden");

    try {
      await cinemaPartnerVideo.play();
    } catch (error) {
      cinemaSetStatus("Tap the video to enable playback and sound.");
    }
  };

  cinemaPeerConnection.onconnectionstatechange = () => {
    const state = cinemaPeerConnection?.connectionState;

    console.log("Cinema video connection:", state);

    if (state === "connected") {
      cinemaSetStatus("You're together in your cinema! 💚");
      cinemaEndCallButton.disabled = false;
    }

    if (state === "failed") {
      cinemaSetStatus("Connection failed. Please try again.");
    }

    if (state === "disconnected") {
      cinemaSetStatus("Your connection was interrupted.");
    }
  };

  return cinemaPeerConnection;
}

// Process candidates that arrived before the connection was ready
async function cinemaApplyPendingCandidates() {
  if (!cinemaPeerConnection?.remoteDescription) return;

  for (const candidate of cinemaPendingCandidates) {
    await cinemaPeerConnection.addIceCandidate(
      new RTCIceCandidate(candidate)
    );
  }

  cinemaPendingCandidates = [];
}

// Receive your partner's connection information
async function cinemaHandleSignal(signal) {
  if (!signal || signal.sender_id === currentUser?.id) return;

  try {
    if (signal.signal_type === "offer") {
      cinemaSetStatus("Your partner is inviting you to cinema... 💚");

      await cinemaGetCamera();

      cinemaPeerConnection?.close();
      cinemaPeerConnection = null;
      cinemaPendingCandidates = [];

      const pc = await cinemaCreatePeerConnection();

      await pc.setRemoteDescription(
        new RTCSessionDescription(signal.payload)
      );

      await cinemaApplyPendingCandidates();

      const answer = await pc.createAnswer();

      await pc.setLocalDescription(answer);

      await cinemaSendSignal("answer", answer);

      cinemaSetStatus("Connecting you both... 💚");
    }

    else if (signal.signal_type === "answer") {
      if (!cinemaPeerConnection) return;

      await cinemaPeerConnection.setRemoteDescription(
        new RTCSessionDescription(signal.payload)
      );

      await cinemaApplyPendingCandidates();
    }

    else if (signal.signal_type === "ice") {
      if (!signal.payload) return;

      if (cinemaPeerConnection?.remoteDescription) {
        await cinemaPeerConnection.addIceCandidate(
          new RTCIceCandidate(signal.payload)
        );
      } else {
        cinemaPendingCandidates.push(signal.payload);
      }
    }

    else if (signal.signal_type === "hangup") {
      cinemaCleanupCall();
      cinemaSetStatus("Your partner ended the camera connection.");
    }

  } catch (error) {
    console.error("Cinema signal error:", error);
    cinemaSetStatus("Could not connect the cameras. Please try again.");
  }
}

// Listen for your partner's connection requests
function startCinemaVideoSignaling() {
  if (!currentUser || cinemaSignalChannel) return;

  if (!CINEMA_PARTNERS[currentUser.id]) {
    cinemaSetStatus("Your account could not be identified.");
    return;
  }

  cinemaSignalChannel = supabaseClient
    .channel("kaykay-cinema-video-" + currentUser.id)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "cinema_signals",
        filter: "receiver_id=eq." + currentUser.id
      },
      async payload => {
        await cinemaHandleSignal(payload.new);
      }
    )
    .subscribe(status => {
      console.log("Cinema video signalling:", status);

      if (status === "SUBSCRIBED") {
        cinemaSignalReady = true;

        if (cinemaConnectButton) {
          cinemaConnectButton.disabled = false;
        }

        cinemaSetStatus("Ready for your private movie date 💚");
      }
    });
}

// Start a camera connection
if (cinemaConnectButton) {
  cinemaConnectButton.addEventListener("click", async () => {
    try {
      if (!cinemaSignalReady) {
        cinemaSetStatus("Connecting to KAYKAY. Please wait...");
        return;
      }

      if (cinemaPeerConnection) return;

      await cinemaGetCamera();

      const pc = await cinemaCreatePeerConnection();

      const offer = await pc.createOffer();

      await pc.setLocalDescription(offer);

      await cinemaSendSignal("offer", offer);

      cinemaConnectButton.disabled = true;
      cinemaEndCallButton.disabled = false;

      cinemaSetStatus("Calling your favourite person... 💚");

    } catch (error) {
      console.error("Cinema camera error:", error);
      cinemaSetStatus("Camera connection failed: " + error.message);
    }
  });
}

// End the camera connection
async function cinemaEndCall() {
  try {
    if (currentUser && cinemaPeerConnection) {
      await cinemaSendSignal("hangup");
    }
  } catch (error) {
    console.error("Could not send hangup:", error);
  }

  cinemaCleanupCall();
  cinemaSetStatus("Camera connection ended.");
}

function cinemaCleanupCall() {
  if (cinemaPeerConnection) {
    cinemaPeerConnection.close();
    cinemaPeerConnection = null;
  }

  if (cinemaCameraStream) {
    cinemaCameraStream.getTracks().forEach(track => track.stop());
    cinemaCameraStream = null;
  }

  if (cinemaLocalVideo) cinemaLocalVideo.srcObject = null;
  if (cinemaPartnerVideo) cinemaPartnerVideo.srcObject = null;

  cinemaLocalPlaceholder?.classList.remove("hidden");
  cinemaPartnerPlaceholder?.classList.remove("hidden");

  cinemaPendingCandidates = [];

  if (cinemaConnectButton) cinemaConnectButton.disabled = false;
  if (cinemaEndCallButton) cinemaEndCallButton.disabled = true;

   if (cinemaMicButton) {
  cinemaMicButton.disabled = true;
  cinemaMicButton.textContent = "🎙️ Mute microphone";
}

if (cinemaCameraButton) {
  cinemaCameraButton.disabled = true;
  cinemaCameraButton.textContent = "📷 Turn camera off";
}
}

if (cinemaEndCallButton) {
  cinemaEndCallButton.addEventListener("click", cinemaEndCall);
}



/* =========================================
   KAYKAY CINEMA - MIC AND CAMERA CONTROLS
========================================= */

const cinemaMicButton =
  document.getElementById("cinemaMicButton");

const cinemaCameraButton =
  document.getElementById("cinemaCameraButton");

// Enable controls when the local camera is ready
function cinemaEnableMediaControls() {
  if (cinemaMicButton) cinemaMicButton.disabled = false;
  if (cinemaCameraButton) cinemaCameraButton.disabled = false;
}

// Microphone: mute and unmute
if (cinemaMicButton) {
  cinemaMicButton.addEventListener("click", () => {
    const audioTrack = cinemaCameraStream?.getAudioTracks()[0];

    if (!audioTrack) return;

    audioTrack.enabled = !audioTrack.enabled;

    cinemaMicButton.textContent = audioTrack.enabled
      ? "🎙️ Mute microphone"
      : "🔇 Unmute microphone";
  });
}

// Camera: turn video on and off
if (cinemaCameraButton) {
  cinemaCameraButton.addEventListener("click", () => {
    const videoTrack = cinemaCameraStream?.getVideoTracks()[0];

    if (!videoTrack) return;

    videoTrack.enabled = !videoTrack.enabled;

    cinemaCameraButton.textContent = videoTrack.enabled
      ? "📷 Turn camera off"
      : "📷 Turn camera on";
  });
}


/* =========================================
   CINEMA - DRAG + PINCH RESIZE
   Small camera windows ONLY
========================================= */

document.querySelectorAll(".cinema-viewer").forEach(viewer => {

  const pointers = new Map();

  let draggingPointer = null;
  let offsetX = 0;
  let offsetY = 0;

  let pinchStartDistance = 0;
  let pinchStartWidth = 0;
  let pinchStartHeight = 0;
  let pinchStartLeft = 0;
  let pinchStartTop = 0;
  let pinchRatio = 1;

  function getArea() {
    return viewer.closest(".cinema-viewers");
  }

  function distance(a, b) {
    return Math.hypot(
      a.x - b.x,
      a.y - b.y
    );
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(value, max));
  }

  viewer.addEventListener("pointerdown", event => {

    const area = getArea();
    if (!area) return;

    event.preventDefault();

    viewer.setPointerCapture(event.pointerId);

    pointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    const areaRect = area.getBoundingClientRect();
    const rect = viewer.getBoundingClientRect();

    // Convert camera position into movable pixel coordinates
    viewer.style.left = (rect.left - areaRect.left) + "px";
    viewer.style.top = (rect.top - areaRect.top) + "px";
    viewer.style.right = "auto";
    viewer.style.bottom = "auto";

    if (pointers.size === 1) {

      // One finger = dragging
      draggingPointer = event.pointerId;

      offsetX = event.clientX - rect.left;
      offsetY = event.clientY - rect.top;

    } else if (pointers.size === 2) {

      // Two fingers = pinch resizing
      draggingPointer = null;

      const points = [...pointers.values()];

      pinchStartDistance = distance(points[0], points[1]);
      pinchStartWidth = rect.width;
      pinchStartHeight = rect.height;
      pinchStartLeft = rect.left - areaRect.left;
      pinchStartTop = rect.top - areaRect.top;

      pinchRatio = rect.height / rect.width;
    }

  });

  viewer.addEventListener("pointermove", event => {

    if (!pointers.has(event.pointerId)) return;

    pointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    const area = getArea();
    if (!area) return;

    const areaRect = area.getBoundingClientRect();

    if (pointers.size >= 2) {

      // PINCH TO RESIZE
      const points = [...pointers.values()];

      const currentDistance = distance(points[0], points[1]);

      if (pinchStartDistance <= 0) return;

      const scale = currentDistance / pinchStartDistance;

      let newWidth = pinchStartWidth * scale;
      let newHeight = newWidth * pinchRatio;

      // Keep each camera within reasonable limits
      const maxWidth = Math.min(areaRect.width * 0.85, 320);
      const maxHeight = areaRect.height * 0.85;

      const maxScale = Math.min(
        maxWidth / pinchStartWidth,
        maxHeight / pinchStartHeight
      );

      const minScale = Math.max(
        80 / pinchStartWidth,
        65 / pinchStartHeight
      );

      const safeScale = clamp(scale, minScale, maxScale);

      newWidth = pinchStartWidth * safeScale;
      newHeight = pinchStartHeight * safeScale;

      let newLeft = clamp(
        pinchStartLeft,
        0,
        Math.max(0, areaRect.width - newWidth)
      );

      let newTop = clamp(
        pinchStartTop,
        0,
        Math.max(0, areaRect.height - newHeight)
      );

      viewer.style.width = newWidth + "px";
      viewer.style.height = newHeight + "px";
      viewer.style.aspectRatio = "auto";

      viewer.style.left = newLeft + "px";
      viewer.style.top = newTop + "px";

      return;
    }

    // ONE FINGER = DRAG
    if (draggingPointer === event.pointerId) {

      let newLeft = event.clientX - areaRect.left - offsetX;
      let newTop = event.clientY - areaRect.top - offsetY;

      newLeft = clamp(
        newLeft,
        0,
        areaRect.width - viewer.offsetWidth
      );

      newTop = clamp(
        newTop,
        0,
        areaRect.height - viewer.offsetHeight
      );

      viewer.style.left = newLeft + "px";
      viewer.style.top = newTop + "px";
    }

  });

  function finishPointer(event) {

    pointers.delete(event.pointerId);

    if (pointers.size === 1) {

      // If one finger remains after pinching,
      // allow it to continue dragging smoothly.
      const remaining = [...pointers.entries()][0];

      const rect = viewer.getBoundingClientRect();

      draggingPointer = remaining[0];

      offsetX = remaining[1].x - rect.left;
      offsetY = remaining[1].y - rect.top;

    } else {
      draggingPointer = null;
    }
  }

  viewer.addEventListener("pointerup", finishPointer);
  viewer.addEventListener("pointercancel", finishPointer);

});

