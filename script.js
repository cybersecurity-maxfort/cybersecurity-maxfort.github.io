/* =========================================================
   CyberSmart – Think Before You Click!
   Interactive Functionality (100% Client-Side, No Tracking)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initDailyTips();
  initStatCounters();
  initSafetySearch();
  initScamSimulator();
  initCyberQuiz();
  initSloganCopy();
  initBackToTop();
  setCopyrightYear();
});

/* ---------------------------------------------------------
   1. Light / Dark Theme Toggle
   --------------------------------------------------------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("cybersmart-theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("cybersmart-theme", next);
  });
}

/* ---------------------------------------------------------
   2. Mobile Hamburger Navigation
   --------------------------------------------------------- */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mainNav = document.getElementById("main-nav");
  const navLinks = mainNav.querySelectorAll(".nav-link");

  const closeMenu = () => {
    mainNav.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  };

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

/* ---------------------------------------------------------
   3. Daily Cyber-Safety Tip
   --------------------------------------------------------- */
function initDailyTips() {
  const tips = [
    "Never share an OTP (One-Time Password) with anyone—even if they claim to be from your bank or customer support.",
    "Use a unique 12+ character passphrase for every important account, especially your primary email.",
    "Turn on Two-Factor Authentication (2FA) using an authenticator app instead of SMS whenever possible.",
    "Pause when a message says 'URGENT' or 'ACT NOW'—creating panic is a scammer's favorite trick.",
    "Check the exact spelling of a website address before logging in; look out for swapped letters like 'paypa1' or 'rnicrosoft'.",
    "Never install remote screen-sharing apps (like AnyDesk or TeamViewer) at the request of an unknown caller.",
    "Keep your phone, browser, and apps updated so known security holes are patched automatically.",
    "If you receive a 'free prize' link you never entered to win, close it immediately without clicking."
  ];

  const tipTextEl = document.getElementById("daily-tip-text");
  const nextTipBtn = document.getElementById("next-tip-btn");

  // Pick a deterministic tip based on the current day of the month
  let currentTipIndex = new Date().getDate() % tips.length;
  tipTextEl.textContent = tips[currentTipIndex];

  nextTipBtn.addEventListener("click", () => {
    currentTipIndex = (currentTipIndex + 1) % tips.length;
    tipTextEl.textContent = tips[currentTipIndex];
  });
}

/* ---------------------------------------------------------
   4. Animated Stat Counters
   --------------------------------------------------------- */
function initStatCounters() {
  const counters = document.querySelectorAll(".stat-number");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const durationMs = 950;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = `${value}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((counter) => observer.observe(counter));
  } else {
    counters.forEach((counter) => {
      counter.textContent = `${counter.dataset.target}${counter.dataset.suffix || ""}`;
    });
  }
}

/* ---------------------------------------------------------
   5. Searchable Safety Tips Filter
   --------------------------------------------------------- */
function initSafetySearch() {
  const searchInput = document.getElementById("tips-search");
  const clearBtn = document.getElementById("clear-search-btn");
  const countEl = document.getElementById("search-count");
  const noResultsEl = document.getElementById("no-search-results");
  const cards = Array.from(document.querySelectorAll(".filterable-card"));

  const applyFilter = () => {
    const query = searchInput.value.trim().toLowerCase();
    clearBtn.hidden = query.length === 0;

    let visibleCount = 0;
    cards.forEach((card) => {
      const haystack = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
      const matches = query === "" || haystack.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    countEl.textContent =
      query === ""
        ? `Showing all ${cards.length} safety guides`
        : `Found ${visibleCount} matching guide${visibleCount === 1 ? "" : "s"}`;

    noResultsEl.hidden = visibleCount > 0;
  };

  searchInput.addEventListener("input", applyFilter);
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    applyFilter();
    searchInput.focus();
  });
}

/* ---------------------------------------------------------
   6. Interactive Scam Simulator (8 Fictional Scenarios)
   --------------------------------------------------------- */
function initScamSimulator() {
  const scenarios = [
    {
      difficulty: "Easy",
      channel: "SMS Message",
      sender: "From: +91-98XXX-11209",
      plainHtml:
        "CONGRATULATIONS! Your mobile number won a brand-new flagship smartphone! Click <code>http://free-prize-claim-win.xyz</code> and pay ₹99 shipping to claim within 15 minutes.",
      highlightedHtml:
        "<span class='suspect-highlight'>CONGRATULATIONS! Your mobile number won a brand-new flagship smartphone!</span> Click <span class='suspect-highlight'>http://free-prize-claim-win.xyz</span> and <span class='suspect-highlight'>pay ₹99 shipping</span> to claim <span class='suspect-highlight'>within 15 minutes</span>.",
      isScam: true,
      explanation:
        "This is a classic fake giveaway scam. You cannot win a contest you never entered, and real prizes never require an urgent 'shipping fee' on a sketchy website.",
      clues: [
        "Unsolicited prize win without entering any contest",
        "Suspicious, non-official '.xyz' link",
        "Artificial 15-minute countdown pressure",
        "Requests a small upfront payment to steal card/UPI details"
      ]
    },
    {
      difficulty: "Easy",
      channel: "Email Alert",
      sender: "From: security@accounts.example-bank.com (Official Verified Domain)",
      plainHtml:
        "Hello Priya, a new sign-in was detected on your account from Chrome on Windows. If this was you, no action is needed. If not, open your official banking app directly and change your password.",
      highlightedHtml:
        "<span class='safe-highlight'>Hello Priya</span>, a new sign-in was detected on your account from Chrome on Windows. <span class='safe-highlight'>If this was you, no action is needed.</span> If not, <span class='safe-highlight'>open your official banking app directly</span> and change your password.",
      isScam: false,
      explanation:
        "This alert is SAFE. It uses your name, does not pressure you to click a suspicious login link, and tells you to open the official app directly.",
      clues: [
        "No urgent threats or countdowns",
        "Does not ask for passwords, PINs, or OTPs",
        "Advises opening the official app directly instead of clicking a link"
      ]
    },
    {
      difficulty: "Medium",
      channel: "WhatsApp Message",
      sender: "From: Unknown Number (+44-7700-900XXX)",
      plainHtml:
        "Hey! It's Aarav from school. I lost my phone and I'm using a friend's number. My UPI isn't working—can you send ₹3,500 right now? I'll return it tonight, please don't call because I'm in a noisy bus.",
      highlightedHtml:
        "Hey! It's Aarav from school. <span class='suspect-highlight'>I lost my phone and I'm using a friend's number.</span> My UPI isn't working—<span class='suspect-highlight'>can you send ₹3,500 right now?</span> I'll return it tonight, <span class='suspect-highlight'>please don't call</span> because I'm in a noisy bus.",
      isScam: true,
      explanation:
        "This is an impersonation scam. Scammers pretend to be a friend or relative from a 'new number' and make excuses to avoid a voice call.",
      clues: [
        "Claims to be someone you know from an unknown number",
        "Urgent request for money transfer",
        "Refuses a quick voice or video call to verify identity"
      ]
    },
    {
      difficulty: "Medium",
      channel: "Email Notice",
      sender: "From: support@paypa1-resolution-center.com",
      plainHtml:
        "Dear Customer, unusual activity was found on your wallet. Your account will be permanently locked unless you verify your identity at <code>https://paypa1-resolution-center.com/verify</code>.",
      highlightedHtml:
        "<span class='suspect-highlight'>Dear Customer</span>, unusual activity was found on your wallet. <span class='suspect-highlight'>Your account will be permanently locked</span> unless you verify your identity at <span class='suspect-highlight'>https://paypa1-resolution-center.com/verify</span>.",
      isScam: true,
      explanation:
        "This is a phishing email using typosquatting: 'paypa1' replaces the letter 'l' with the number '1' to trick hurried readers.",
      clues: [
        "Lookalike domain ('paypa1' instead of 'paypal')",
        "Generic 'Dear Customer' greeting",
        "Threatens permanent account lock to trigger panic"
      ]
    },
    {
      difficulty: "Medium",
      channel: "Authenticator Notification",
      sender: "From: School Portal 2FA",
      plainHtml:
        "You just requested a sign-in from your own laptop. Enter the 6-digit code shown in your authenticator app: 482910. Never share this code with anyone.",
      highlightedHtml:
        "<span class='safe-highlight'>You just requested a sign-in from your own laptop.</span> Enter the 6-digit code shown in your authenticator app: 482910. <span class='safe-highlight'>Never share this code with anyone.</span>",
      isScam: false,
      explanation:
        "This is SAFE because YOU initiated the login on your own device and the prompt reminds you not to share the code.",
      clues: [
        "Matches a login action you actually triggered",
        "No external clickable phishing link",
        "Explicitly warns you never to share the code"
      ]
    },
    {
      difficulty: "Hard",
      channel: "Phone Call + SMS",
      sender: "From: 'Delivery Refund Desk'",
      plainHtml:
        "Your ₹1,200 refund is ready! To receive the money, open your UPI app, tap 'Pay', and enter your UPI PIN—or install this quick support app so our agent can process it.",
      highlightedHtml:
        "Your ₹1,200 refund is ready! To receive the money, <span class='suspect-highlight'>open your UPI app, tap 'Pay', and enter your UPI PIN</span>—or <span class='suspect-highlight'>install this quick support app</span> so our agent can process it.",
      isScam: true,
      explanation:
        "This is a fake customer support / UPI scam. You NEVER need to enter your UPI PIN or install a screen-sharing app to RECEIVE money.",
      clues: [
        "Asks you to enter your UPI PIN to 'receive' a refund (PINs are only for sending money)",
        "Asks you to install a remote screen-sharing app"
      ]
    },
    {
      difficulty: "Hard",
      channel: "Gaming Forum Chat",
      sender: "From: ProModder_99",
      plainHtml:
        "Yo! I got the paid version of BattleCraft for free. Download <code>BattleCraft_FreeCoins_Setup.exe</code> from my drive link and disable your antivirus first so it installs cleanly.",
      highlightedHtml:
        "Yo! I got the paid version of BattleCraft for free. Download <span class='suspect-highlight'>BattleCraft_FreeCoins_Setup.exe</span> from my drive link and <span class='suspect-highlight'>disable your antivirus first</span> so it installs cleanly.",
      isScam: true,
      explanation:
        "This is a malicious download (trojan/malware). Asking you to disable your antivirus before running an unofficial executable is a massive red flag.",
      clues: [
        "Offers paid items/games for free via unofficial file-sharing link",
        "Tells you to turn off antivirus protection",
        "Executable file (.exe / .apk) from an untrusted stranger"
      ]
    },
    {
      difficulty: "Hard",
      channel: "School IT Notice",
      sender: "From: IT Helpdesk (via official school noticeboard)",
      plainHtml:
        "Reminder: Students must update their portal passwords before Friday. Please visit the official school website by typing the address yourself—do not click links in forwarded messages.",
      highlightedHtml:
        "Reminder: Students must update their portal passwords before Friday. <span class='safe-highlight'>Please visit the official school website by typing the address yourself</span>—<span class='safe-highlight'>do not click links in forwarded messages.</span>",
      isScam: false,
      explanation:
        "This notice is SAFE. It directs you to type the official website address yourself rather than clicking an embedded link, and asks for no sensitive data.",
      clues: [
        "Published on an official channel",
        "Encourages typing the known URL manually",
        "No embedded suspicious link or request for current password/OTP"
      ]
    }
  ];

  let index = 0;
  let score = 0;

  const progressEl = document.getElementById("sim-progress");
  const difficultyEl = document.getElementById("sim-difficulty");
  const scoreEl = document.getElementById("sim-score");
  const totalEl = document.getElementById("sim-total");
  const channelEl = document.getElementById("sim-channel");
  const senderEl = document.getElementById("sim-sender");
  const bodyEl = document.getElementById("sim-body");
  const messageCardEl = document.getElementById("sim-message-card");
  const actionsEl = document.getElementById("sim-actions");
  const feedbackEl = document.getElementById("sim-feedback");
  const feedbackTitleEl = document.getElementById("sim-feedback-title");
  const feedbackTextEl = document.getElementById("sim-feedback-text");
  const cluesEl = document.getElementById("sim-clues");
  const nextBtn = document.getElementById("sim-next-btn");
  const completeEl = document.getElementById("sim-complete");
  const finalScoreEl = document.getElementById("sim-final-score");
  const finalTotalEl = document.getElementById("sim-final-total");
  const finalMsgEl = document.getElementById("sim-final-message");
  const restartBtn = document.getElementById("sim-restart-btn");
  const btnSafe = document.getElementById("btn-mark-safe");
  const btnScam = document.getElementById("btn-mark-scam");

  totalEl.textContent = scenarios.length;
  finalTotalEl.textContent = scenarios.length;

  const renderScenario = () => {
    const item = scenarios[index];
    progressEl.textContent = `Scenario ${index + 1} of ${scenarios.length}`;
    difficultyEl.textContent = item.difficulty;
    difficultyEl.className = `difficulty-badge ${item.difficulty.toLowerCase()}`;
    channelEl.textContent = item.channel;
    senderEl.textContent = item.sender;
    bodyEl.innerHTML = item.plainHtml;

    messageCardEl.hidden = false;
    actionsEl.hidden = false;
    feedbackEl.hidden = true;
    completeEl.hidden = true;
    btnSafe.disabled = false;
    btnScam.disabled = false;
  };

  const handleGuess = (userSaidScam) => {
    const item = scenarios[index];
    const isCorrect = userSaidScam === item.isScam;
    if (isCorrect) score += 1;

    scoreEl.textContent = score;
    btnSafe.disabled = true;
    btnScam.disabled = true;

    // Reveal highlighted clues in the message
    bodyEl.innerHTML = item.highlightedHtml;

    feedbackTitleEl.textContent = isCorrect
      ? `Correct! This message is ${item.isScam ? "a SCAM" : "SAFE"}.`
      : `Not quite! This message is actually ${item.isScam ? "a SCAM" : "SAFE"}.`;
    feedbackTitleEl.className = `feedback-header ${isCorrect ? "feedback-correct" : "feedback-wrong"}`;
    feedbackTextEl.textContent = item.explanation;

    cluesEl.innerHTML = `<strong>Key clues:</strong><ul>${item.clues
      .map((clue) => `<li>${clue}</li>`)
      .join("")}</ul>`;

    nextBtn.textContent = index === scenarios.length - 1 ? "See Final Score" : "Next Scenario";
    feedbackEl.hidden = false;
  };

  btnSafe.addEventListener("click", () => handleGuess(false));
  btnScam.addEventListener("click", () => handleGuess(true));

  nextBtn.addEventListener("click", () => {
    index += 1;
    if (index < scenarios.length) {
      renderScenario();
    } else {
      messageCardEl.hidden = true;
      actionsEl.hidden = true;
      feedbackEl.hidden = true;
      completeEl.hidden = false;
      finalScoreEl.textContent = score;
      finalMsgEl.textContent =
        score >= 7
          ? "Sharp instincts! You spotted almost every trap and verified before trusting."
          : score >= 5
          ? "Good effort! Review the red flags above to catch trickier impersonation and link scams."
          : "Keep practicing! Always pause on urgent requests, unknown links, and PIN/OTP prompts.";
    }
  });

  restartBtn.addEventListener("click", () => {
    index = 0;
    score = 0;
    scoreEl.textContent = "0";
    renderScenario();
  });

  renderScenario();
}

/* ---------------------------------------------------------
   7. Cyber Safety Quiz (12 Questions)
   --------------------------------------------------------- */
function initCyberQuiz() {
  const questions = [
    {
      question: "Which of these fictional passwords is the strongest?",
      options: [
        "password1234",
        "ankit2008",
        "BlueMango!Train#49",
        "qwertyuiop"
      ],
      correctIndex: 2,
      explanation:
        "Long passphrases combining unrelated words, uppercase/lowercase letters, numbers, and symbols are far harder to crack than names or keyboard patterns."
    },
    {
      question: "Why is reusing the same password on multiple websites dangerous?",
      options: [
        "It makes your internet connection slower",
        "If one site is breached, attackers can use that password on your other accounts",
        "Web browsers automatically delete reused passwords",
        "It disables your antivirus software"
      ],
      correctIndex: 1,
      explanation:
        "Attackers use leaked email-and-password pairs from one breached site to break into your email, banking, and social accounts (credential stuffing)."
    },
    {
      question: "What does Two-Factor Authentication (2FA) do?",
      options: [
        "Doubles your Wi-Fi download speed",
        "Requires a second verification step (like an app code) in addition to your password",
        "Allows two people to share one account safely",
        "Removes the need for a password completely"
      ],
      correctIndex: 1,
      explanation:
        "2FA adds a second layer of protection so a stolen password alone is not enough to access your account."
    },
    {
      question: "A stranger calls claiming to be bank support and asks for your OTP to 'cancel a wrong transaction.' What should you do?",
      options: [
        "Read the OTP quickly so they can cancel it",
        "Share half of the OTP to be safe",
        "Hang up immediately and never share the OTP",
        "Send them a screenshot of your SMS inbox"
      ],
      correctIndex: 2,
      explanation:
        "Banks and legitimate support agents NEVER ask for your OTP, PIN, or password. Sharing an OTP lets scammers authorize payments or take over your account."
    },
    {
      question: "Which web address looks like a phishing (lookalike) link?",
      options: [
        "https://cybercrime.gov.in/",
        "https://paypa1-verify-account.xyz",
        "https://www.wikipedia.org/",
        "https://www.nasa.gov/"
      ],
      correctIndex: 1,
      explanation:
        "'paypa1' replaces the letter 'l' with the digit '1' and uses an unusual '.xyz' domain—a classic phishing tactic."
    },
    {
      question: "To receive money or a refund via UPI, do you need to enter your UPI PIN?",
      options: [
        "Yes, always",
        "Only if the refund is over ₹1,000",
        "No—you only enter your UPI PIN when sending or paying money",
        "Only when a customer care agent tells you to"
      ],
      correctIndex: 2,
      explanation:
        "You NEVER enter a UPI PIN to receive money. Scammers trick victims into approving 'Pay' requests disguised as refunds."
    },
    {
      question: "You receive an unexpected 'Approve Login' notification on your phone when you aren't signing in. What does it mean?",
      options: [
        "Your phone needs a software update",
        "Someone likely has your password and is trying to log in",
        "It's a normal daily check from the internet provider",
        "You won a loyalty reward"
      ],
      correctIndex: 1,
      explanation:
        "Deny the request immediately and change your password right away—someone is attempting to access your account."
    },
    {
      question: "Why should you avoid downloading cracked games or '.apk' files from random links?",
      options: [
        "They often contain hidden malware or spyware that steals your data",
        "They use too much screen brightness",
        "They make your keyboard stop working permanently",
        "They only work on Mondays"
      ],
      correctIndex: 0,
      explanation:
        "Unofficial downloads are a top source of trojans and spyware that can steal passwords, photos, and banking data."
    },
    {
      question: "A friend's social media account messages you: 'OMG is this you in this video?' with a strange link. What is the safest action?",
      options: [
        "Click the link right away to check",
        "Log in on the linked page to view the video",
        "Do not click; contact your friend through another trusted method to warn them",
        "Forward the link to your classmates"
      ],
      correctIndex: 2,
      explanation:
        "This is a common account-takeover phishing lure. Your friend's account may have been compromised."
    },
    {
      question: "In India, what is the official helpline number to report financial cyber fraud immediately?",
      options: [
        "1930",
        "1000",
        "9999",
        "1234"
      ],
      correctIndex: 0,
      explanation:
        "Call 1930 (and report on https://cybercrime.gov.in/) as quickly as possible after financial cyber fraud."
    },
    {
      question: "If you accidentally sent money or details to a scammer, what should you NEVER do?",
      options: [
        "Contact your bank immediately",
        "Save screenshots as evidence",
        "Send extra 'processing fees' they demand to get your money back",
        "Change your compromised passwords"
      ],
      correctIndex: 2,
      explanation:
        "Scammers often ask for additional 'release fees' or 'taxes'—this is a secondary scam. Stop all contact and report immediately."
    },
    {
      question: "Which habit best summarizes the CyberSmart rule before clicking any link?",
      options: [
        "Click fast before the offer expires",
        "Stop. Think. Verify. Then click.",
        "Share your password only with close friends",
        "Turn off 2FA so logging in is faster"
      ],
      correctIndex: 1,
      explanation:
        "Taking five seconds to stop, think, and verify the sender and URL prevents most phishing and malware attacks."
    }
  ];

  let currentQ = 0;
  let score = 0;

  const counterEl = document.getElementById("quiz-counter");
  const liveScoreEl = document.getElementById("quiz-score-live");
  const progressTrack = document.getElementById("quiz-progress-track");
  const progressFill = document.getElementById("quiz-progress-fill");
  const stageEl = document.getElementById("quiz-stage");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const feedbackStatusEl = document.getElementById("quiz-feedback-status");
  const feedbackExpEl = document.getElementById("quiz-feedback-explanation");
  const nextBtn = document.getElementById("quiz-next-btn");
  const resultsEl = document.getElementById("quiz-results");
  const badgeEl = document.getElementById("quiz-badge");
  const finalScoreEl = document.getElementById("quiz-final-score");
  const finalTotalEl = document.getElementById("quiz-final-total");
  const perfMsgEl = document.getElementById("quiz-performance-msg");
  const restartBtn = document.getElementById("quiz-restart-btn");

  finalTotalEl.textContent = questions.length;

  const renderQuestion = () => {
    const q = questions[currentQ];
    const pct = Math.round(((currentQ + 1) / questions.length) * 100);

    counterEl.textContent = `Question ${currentQ + 1} of ${questions.length}`;
    liveScoreEl.textContent = `Score: ${score}`;
    progressFill.style.width = `${pct}%`;
    progressTrack.setAttribute("aria-valuenow", String(pct));

    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    feedbackEl.hidden = true;
    stageEl.hidden = false;
    resultsEl.hidden = true;

    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = `${String.fromCharCode(65 + idx)}. ${optText}`;
      btn.addEventListener("click", () => selectAnswer(idx, btn));
      optionsEl.appendChild(btn);
    });
  };

  const selectAnswer = (selectedIdx, clickedBtn) => {
    const q = questions[currentQ];
    const optionButtons = optionsEl.querySelectorAll(".quiz-option-btn");
    const isCorrect = selectedIdx === q.correctIndex;

    if (isCorrect) {
      score += 1;
      liveScoreEl.textContent = `Score: ${score}`;
    }

    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add("is-correct");
      } else if (btn === clickedBtn && !isCorrect) {
        btn.classList.add("is-wrong");
      }
    });

    feedbackStatusEl.textContent = isCorrect ? "Correct!" : "Incorrect!";
    feedbackStatusEl.className = isCorrect ? "feedback-correct" : "feedback-wrong";
    feedbackExpEl.textContent = q.explanation;
    nextBtn.textContent = currentQ === questions.length - 1 ? "View Results" : "Next Question";
    feedbackEl.hidden = false;
  };

  nextBtn.addEventListener("click", () => {
    currentQ += 1;
    if (currentQ < questions.length) {
      renderQuestion();
    } else {
      stageEl.hidden = true;
      resultsEl.hidden = false;
      finalScoreEl.textContent = score;

      if (score >= 10) {
        badgeEl.textContent = "Cyber Guardian";
        perfMsgEl.textContent =
          "Outstanding! You have strong cyber-safety instincts and know how to spot scams and protect your accounts.";
      } else if (score >= 7) {
        badgeEl.textContent = "Digital Defender";
        perfMsgEl.textContent =
          "Nice job! You know the essentials—review the few questions you missed to sharpen your defenses even further.";
      } else {
        badgeEl.textContent = "Cyber Apprentice";
        perfMsgEl.textContent =
          "Good start! Take another look at the Password Safety and Spot the Scam sections, then retake the quiz.";
      }
    }
  });

  restartBtn.addEventListener("click", () => {
    currentQ = 0;
    score = 0;
    renderQuestion();
  });

  renderQuestion();
}

/* ---------------------------------------------------------
   8. Copy Slogans to Clipboard
   --------------------------------------------------------- */
function initSloganCopy() {
  const sloganCards = document.querySelectorAll(".slogan-card");
  sloganCards.forEach((card) => {
    card.addEventListener("click", async () => {
      const slogan = card.dataset.slogan;
      const hint = card.querySelector(".copy-hint");
      try {
        await navigator.clipboard.writeText(slogan);
        hint.textContent = "Copied!";
        setTimeout(() => {
          hint.textContent = "Click to copy";
        }, 1600);
      } catch {
        hint.textContent = "Press Ctrl+C to copy";
      }
    });
  });
}

/* ---------------------------------------------------------
   9. Back to Top & Footer Year
   --------------------------------------------------------- */
function initBackToTop() {
  const backBtn = document.getElementById("back-to-top");

  window.addEventListener(
    "scroll",
    () => {
      backBtn.hidden = window.scrollY < 420;
    },
    { passive: true }
  );

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setCopyrightYear() {
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
