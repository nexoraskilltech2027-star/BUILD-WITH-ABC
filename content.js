/* ==========================================================================
   Leak Aftermath — Language & Content File (English)
   All user-facing text lives here so other languages can be added later.
   ========================================================================== */

const CONTENT = {
  en: {
    siteTitle: "Leak Aftermath",
    siteSubtitle: "Simple steps to protect yourself in India after your personal data leaks.",

    // Persistent emergency bar on every page
    emergency: {
      buttonLabel: "Money already lost? Get help now",
      closeLabel: "Close",
      message:
        "If money was taken from your bank, UPI, or card, act immediately. Report as soon as possible to help freeze the money.",
      callLabel: "Call 1930 (Toll-Free Helpline)",
      callHref: "tel:1930",
      portalLabel: "Report at cybercrime.gov.in",
      portalHref: "https://www.cybercrime.gov.in",
      sourceNote: "Official: Ministry of Home Affairs National Cyber Crime Reporting Portal"
    },

    // Safety promise shown to the user
    privacyNotice:
      "We will NEVER ask you to type your Aadhaar, PAN, card number, OTP, or PIN.",

    // Panic mode on Home page (step-by-step wizard)
    panicMode: {
      heading: "Panic Mode — Need urgent help?",
      helper: "Tap what just happened. We will guide you one step at a time:",
      closeLabel: "Close",
      backButton: "← Back",
      nextButton: "Next →",
      printButton: "Save as PDF / Print",
      checkLinkButton: "Check this link (Optional)",
      call1930Label: "Tap to Call 1930 (Helpline)",
      call1930Href: "tel:1930",
      scenarios: {
        otp: {
          buttonLabel: "I shared an OTP",
          screens: [
            {
              title: "Step 1: First 3 urgent actions",
              intro: "Do these right now. Do not wait:",
              items: [
                {
                  text: "Call 1930 immediately if any money left your bank or UPI, and report on cybercrime.gov.in.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                },
                {
                  text: "Call your bank's official helpline or open your bank app right away to block your card or freeze your account.",
                  sourceLabel: "RBI Guidelines",
                  sourceUrl: "https://www.rbi.org.in/",
                  needsChecking: false
                },
                {
                  text: "Do not share any more OTPs or PINs, even if someone calls saying they are cancelling the payment.",
                  sourceLabel: "CERT-In",
                  sourceUrl: "https://www.cert-in.org.in/",
                  needsChecking: false
                }
              ]
            },
            {
              title: "Step 2: Secure or lock the affected account",
              intro: "Lock down the account that the OTP was for:",
              items: [
                {
                  text: "If it was a bank, card, or UPI OTP: block your debit/credit card in your bank app and tell your bank about the unauthorized attempt.",
                  sourceLabel: "RBI Guidelines",
                  sourceUrl: "https://www.rbi.org.in/",
                  needsChecking: false
                },
                {
                  text: "If it was an Aadhaar OTP: lock your Aadhaar biometrics on MyAadhaar or the mAadhaar app.",
                  sourceLabel: "UIDAI MyAadhaar",
                  sourceUrl: "https://myaadhaar.uidai.gov.in/",
                  needsChecking: false
                },
                {
                  text: "If it was an email or app login OTP: change your password immediately and turn on 2-Step Verification (MFA/2FA).",
                  sourceLabel: "CERT-In",
                  sourceUrl: "https://www.cert-in.org.in/",
                  needsChecking: false
                }
              ]
            },
            {
              title: "Step 3: Save your evidence before deleting",
              intro: "Keep these details for 1930 and cybercrime.gov.in:",
              items: [
                {
                  text: "Take screenshots of the SMS, WhatsApp chat, or bank alert.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: true
                },
                {
                  text: "Write down the Transaction ID / UTR number, exact amount, and date and time.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                },
                {
                  text: "Save the caller's phone number or sender ID and report fraud calls/SMS on Chakshu (Sanchar Saathi).",
                  sourceLabel: "Sanchar Saathi — Chakshu",
                  sourceUrl: "https://sancharsaathi.gov.in/",
                  needsChecking: false
                }
              ]
            },
            {
              title: "Step 4: Final checklist",
              intro: "Tick off what you have finished, and save or print a copy if needed:",
              isChecklist: true,
              items: [
                {
                  text: "Called 1930 or reported at cybercrime.gov.in (if money was lost or attempted).",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                },
                {
                  text: "Blocked/locked the affected bank card, Aadhaar biometrics, or account password.",
                  sourceLabel: "RBI / UIDAI / CERT-In",
                  sourceUrl: "https://www.rbi.org.in/",
                  needsChecking: false
                },
                {
                  text: "Saved screenshots, Transaction ID/UTR, date/time, amount, and caller number.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                }
              ]
            }
          ]
        },

        badLink: {
          buttonLabel: "I clicked a bad link",
          screens: [
            {
              title: "Step 1: First 3 urgent actions",
              intro: "Do these right now—do not wait to check the link first:",
              items: [
                {
                  text: "Close the page immediately. If you entered an OTP or bank details, call 1930 and your bank right away.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                },
                {
                  text: "If you entered a password, change it immediately and turn on 2-Step Verification (MFA/2FA).",
                  sourceLabel: "CERT-In",
                  sourceUrl: "https://www.cert-in.org.in/",
                  needsChecking: false
                },
                {
                  text: "If the link downloaded an unknown app or file, turn off internet/Wi-Fi, delete or uninstall it, and run an antivirus scan.",
                  sourceLabel: "CERT-In",
                  sourceUrl: "https://www.cert-in.org.in/",
                  needsChecking: true
                }
              ]
            },
            {
              title: "Step 2: Secure or lock the affected account",
              intro: "Protect the accounts that could be affected:",
              items: [
                {
                  text: "Change the password on any account you typed into that page, plus any other account using the same password.",
                  sourceLabel: "CERT-In",
                  sourceUrl: "https://www.cert-in.org.in/",
                  needsChecking: false
                },
                {
                  text: "If you entered card or bank details, block your card in your bank's official app and check recent statements.",
                  sourceLabel: "RBI Guidelines",
                  sourceUrl: "https://www.rbi.org.in/",
                  needsChecking: false
                },
                {
                  text: "Report the scam message or link on Chakshu (Sanchar Saathi) so telecom networks can block it.",
                  sourceLabel: "Sanchar Saathi — Chakshu",
                  sourceUrl: "https://sancharsaathi.gov.in/",
                  needsChecking: false
                }
              ]
            },
            {
              title: "Step 3: Save your evidence",
              intro: "Keep these details before deleting the message:",
              items: [
                {
                  text: "Take a screenshot of the message containing the link.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: true
                },
                {
                  text: "Copy the sender's phone number/email and the link text (do not open the link again).",
                  sourceLabel: "Sanchar Saathi — Chakshu",
                  sourceUrl: "https://sancharsaathi.gov.in/",
                  needsChecking: false
                },
                {
                  text: "If any money was taken, save the Transaction ID / UTR, date/time, and amount.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                }
              ]
            },
            {
              title: "Step 4: Optional — Check this link",
              intro: "If you still have the link text and want to check it safely without opening it, you can use our Link Checker (opens in a new tab). Or tap Next to skip.",
              isLinkCheckStep: true,
              items: []
            },
            {
              title: "Step 5: Final checklist",
              intro: "Tick off what you have finished, and save or print a copy if needed:",
              isChecklist: true,
              items: [
                {
                  text: "Closed the page, deleted any downloaded file/app, and changed any entered passwords.",
                  sourceLabel: "CERT-In",
                  sourceUrl: "https://www.cert-in.org.in/",
                  needsChecking: false
                },
                {
                  text: "Blocked bank card / called 1930 if OTP or bank details were entered.",
                  sourceLabel: "RBI / Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                },
                {
                  text: "Saved screenshots, sender info, and link text (and reported on Chakshu / cybercrime.gov.in).",
                  sourceLabel: "Sanchar Saathi — Chakshu",
                  sourceUrl: "https://sancharsaathi.gov.in/",
                  needsChecking: false
                }
              ]
            }
          ]
        },

        calls: {
          buttonLabel: "My calls are forwarded",
          screens: [
            {
              title: "Step 1: First 3 urgent actions",
              intro: "Do these right now if someone tricked you into dialling a forwarding code:",
              items: [
                {
                  text: "Stop all call forwarding right away: dial ##002# on Airtel, Vi, or BSNL — or dial *413 on Jio.",
                  sourceLabel: "Jio / Vi Official Support",
                  sourceUrl: "https://www.jio.com/",
                  needsChecking: false
                },
                {
                  text: "Never dial *21*, *61*, *67*, or *401* followed by a number because a caller asked you to.",
                  sourceLabel: "Jio / Airtel Official Support",
                  sourceUrl: "https://www.airtel.in/",
                  needsChecking: false
                },
                {
                  text: "If any money left your bank or UPI, call 1930 immediately and report at cybercrime.gov.in.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                }
              ]
            },
            {
              title: "Step 2: Secure your accounts & operator",
              intro: "Make sure no one used forwarded OTP calls to enter your accounts:",
              items: [
                {
                  text: "Check your bank, UPI, and email accounts for logins or transactions you did not make.",
                  sourceLabel: "RBI Guidelines",
                  sourceUrl: "https://www.rbi.org.in/",
                  needsChecking: false
                },
                {
                  text: "Call your mobile operator's official customer care to confirm call forwarding is completely off.",
                  sourceLabel: "Sanchar Saathi",
                  sourceUrl: "https://sancharsaathi.gov.in/",
                  needsChecking: true
                },
                {
                  text: "Remember: turning off forwarding does NOT detect call tapping or spyware.",
                  sourceLabel: "CERT-In",
                  sourceUrl: "https://www.cert-in.org.in/",
                  needsChecking: false
                }
              ]
            },
            {
              title: "Step 3: Save your evidence",
              intro: "Keep these details before deleting call logs or messages:",
              items: [
                {
                  text: "Take screenshots of the forwarding number (if shown), SMS messages, or bank alerts.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: true
                },
                {
                  text: "Save the caller's phone number and report fraud calls on Chakshu (Sanchar Saathi).",
                  sourceLabel: "Sanchar Saathi — Chakshu",
                  sourceUrl: "https://sancharsaathi.gov.in/",
                  needsChecking: false
                }
              ]
            },
            {
              title: "Step 4: Final checklist",
              intro: "Tick off what you have finished, and save or print a copy if needed:",
              isChecklist: true,
              items: [
                {
                  text: "Dialled ##002# (Airtel/Vi/BSNL) or *413 (Jio) to stop all call forwarding.",
                  sourceLabel: "Operator Support",
                  sourceUrl: "https://www.jio.com/",
                  needsChecking: false
                },
                {
                  text: "Checked bank/UPI accounts and called 1930 if money was lost.",
                  sourceLabel: "National Cyber Crime Portal",
                  sourceUrl: "https://www.cybercrime.gov.in/",
                  needsChecking: false
                },
                {
                  text: "Reported the scam caller on Chakshu (Sanchar Saathi).",
                  sourceLabel: "Sanchar Saathi — Chakshu",
                  sourceUrl: "https://sancharsaathi.gov.in/",
                  needsChecking: false
                }
              ]
            }
          ]
        }
      }
    },

    // Home page
    home: {
      heading: "What leaked?",
      helper: "Tap all items that were leaked or exposed. You can pick more than one.",
      submitButton: "Show Me What To Do",
      noSelectionError: "Please select at least one item above to continue.",
      passwordCheckHeading: "Tools to check and prepare",
      passwordCheckDesc:
        "Use these tools in order—nothing is stored or logged by this site.",
      layers: {
        heading: "Layers of protection",
        helper: "Three simple layers that stop most post-leak damage:",
        items: [
          {
            title: "01. Lock accounts",
            body: "Change reused passwords, turn on 2-Step Verification, and lock Aadhaar biometrics on MyAadhaar."
          },
          {
            title: "02. Freeze money fast",
            body: "If money left your bank or UPI, call 1930 and alert your bank immediately."
          },
          {
            title: "03. Keep proof",
            body: "Save screenshots, UTR numbers, dates, and sender numbers before deleting messages."
          }
        ]
      },
      passwordCheckButton: "Check my password",
      emailCheckButton: "Check my email",
      linkCheckButton: "Check a link",
      imageCheckButton: "Check an image",
      evidenceButton: "Save my evidence",
      spotScamButton: "Practice spotting scams",
      callForwardButton: "Check call forwarding",
      scamDemo: {
        heading: "Spot a made-up scam message",
        helper: "Test your instinct on this made-up example before it happens to you.",
        exampleText:
          "EXAMPLE SMS: \"Your bank KYC expired today. Call +91-00000-00009 and share your OTP to avoid account freeze.\"",
        scamButton: "Scam",
        normalButton: "Looks normal",
        correctLabel: "Correct — this is a scam.",
        wrongLabel: "Careful — this is a scam.",
        signs: [
          "Real banks never ask you to share an OTP on a call.",
          "Uses urgency ('today', 'account freeze') and an unknown mobile number."
        ],
        moreLinkLabel: "Try all 8 examples →"
      }
    },

    // Leak categories (used on Home and Results pages)
    leakTypes: [
      {
        id: "password",
        label: "Password",
        shortDesc: "Login password for email, banking, or apps"
      },
      {
        id: "phone",
        label: "Phone number",
        shortDesc: "Mobile number linked to UPI, bank, or Aadhaar"
      },
      {
        id: "email",
        label: "Email address",
        shortDesc: "Personal or work email ID"
      },
      {
        id: "aadhaar",
        label: "Aadhaar",
        shortDesc: "Aadhaar number or copy of Aadhaar card"
      },
      {
        id: "pan",
        label: "PAN",
        shortDesc: "PAN number or copy of PAN card"
      },
      {
        id: "bank",
        label: "Bank or card details",
        shortDesc: "Account number, debit/credit card, or UPI details"
      }
    ],

    // Results page UI labels
    results: {
      backToHome: "← Back to What leaked?",
      heading: "Your Action Plan",
      helper: "Tick off each step as you finish it. Urgent steps are at the top.",
      emptyTitle: "Nothing selected",
      emptyMessage: "Please go back and pick at least one item that leaked so we can show your steps.",
      emptyButton: "Pick What Leaked",
      scammerTitle: "1. What a scammer could do with it",
      checklistTitle: "2. Checklist (ordered by urgency)",
      scamExamplesTitle: "3. Example scam messages to watch for",
      urgencyLabels: {
        urgent: "Urgent — Do Now",
        soon: "Soon — Today",
        later: "Later — This Week"
      },
      sourcePrefix: "Source:",
      needsCheckingLabel: "NEEDS CHECKING"
    },

    // Detailed advice per leak type (verified against official Indian sources where possible)
    leakDetails: {
      password: {
        whatScammerCanDo: [
          "Log into your email, bank, UPI app, or social media if you use the same password anywhere else.",
          "Lock you out of your accounts by changing the password and recovery phone or email.",
          "Send scam messages to your contacts pretending to be you."
        ],
        checklist: [
          {
            urgency: "urgent",
            text: "Change the leaked password immediately, and change it on any other app or website where you used the same password.",
            sourceLabel: "CERT-In",
            sourceUrl: "https://www.cert-in.org.in/",
            needsChecking: false
          },
          {
            urgency: "urgent",
            text: "Turn on 2-Step Verification (MFA/2FA) on your email, banking, and social media accounts.",
            sourceLabel: "CERT-In",
            sourceUrl: "https://www.cert-in.org.in/",
            needsChecking: false
          },
          {
            urgency: "soon",
            text: "Use a different, strong password for every important account so one leak cannot open other accounts.",
            sourceLabel: "CERT-In",
            sourceUrl: "https://www.cert-in.org.in/",
            needsChecking: false
          }
        ],
        scamExamples: [
          "EXAMPLE: \"Your email password was changed from a new device. If this was not you, click here to cancel: http://fake-link.example\"",
          "EXAMPLE: \"Urgent: Your account will be blocked in 2 hours. Verify your password now.\""
        ]
      },

      phone: {
        whatScammerCanDo: [
          "Call or message you on SMS and WhatsApp pretending to be your bank, police, TRAI, or a delivery person.",
          "Try to trick you into sharing an OTP or clicking a fake KYC link.",
          "Attempt a SIM swap if they also have your personal ID details."
        ],
        checklist: [
          {
            urgency: "urgent",
            text: "Never share an OTP, PIN, or screen-sharing access with anyone who calls or messages you.",
            sourceLabel: "CERT-In",
            sourceUrl: "https://www.cert-in.org.in/",
            needsChecking: false
          },
          {
            urgency: "soon",
            text: "Check all mobile numbers registered in your name using TAFCOP on Sanchar Saathi, and report any unknown number.",
            sourceLabel: "Sanchar Saathi (DoT)",
            sourceUrl: "https://sancharsaathi.gov.in/",
            needsChecking: false
          },
          {
            urgency: "soon",
            text: "Report scam calls, SMS, or WhatsApp fraud attempts on Chakshu (Sanchar Saathi).",
            sourceLabel: "Sanchar Saathi — Chakshu",
            sourceUrl: "https://sancharsaathi.gov.in/",
            needsChecking: false
          }
        ],
        scamExamples: [
          "EXAMPLE: \"Dear customer, your SIM will be deactivated today due to pending KYC. Call 98XXXXXXXX immediately.\"",
          "EXAMPLE: \"TRAI Notice: Your mobile number is linked to illegal activity and will be disconnected in 2 hours. Press 1 to speak to an officer.\""
        ]
      },

      email: {
        whatScammerCanDo: [
          "Send fake bank, Income Tax, or password-reset emails (phishing) to steal your logins or money.",
          "Try to reset passwords on shopping, banking, or social accounts linked to this email."
        ],
        checklist: [
          {
            urgency: "urgent",
            text: "Turn on 2-Step Verification (MFA/2FA) on your email account so a password alone cannot open it.",
            sourceLabel: "CERT-In",
            sourceUrl: "https://www.cert-in.org.in/",
            needsChecking: false
          },
          {
            urgency: "soon",
            text: "Do not click links or download attachments in unexpected emails, even if they look like they are from a bank or government office. Open the official app or website directly.",
            sourceLabel: "CERT-In",
            sourceUrl: "https://www.cert-in.org.in/",
            needsChecking: false
          },
          {
            urgency: "later",
            text: "Report phishing emails or cyber incidents to CERT-In if needed.",
            sourceLabel: "CERT-In",
            sourceUrl: "https://www.cert-in.org.in/",
            needsChecking: false
          }
        ],
        scamExamples: [
          "EXAMPLE: \"Income Tax Refund Approved: Click here to claim ₹14,500 by updating your bank details.\"",
          "EXAMPLE: \"Your bank account has a suspicious login. Download the attached form to secure your account.\""
        ]
      },

      aadhaar: {
        whatScammerCanDo: [
          "Try to misuse fingerprint/biometric authentication (AePS) if your biometrics are unlocked.",
          "Use a copy of your Aadhaar to try opening fake SIM cards or loans, or to sound convincing on a scam call."
        ],
        checklist: [
          {
            urgency: "urgent",
            text: "Lock your Aadhaar biometrics using the official MyAadhaar portal or mAadhaar app (you can unlock them temporarily whenever you need them).",
            sourceLabel: "UIDAI MyAadhaar",
            sourceUrl: "https://myaadhaar.uidai.gov.in/",
            needsChecking: false
          },
          {
            urgency: "soon",
            text: "Check if any unknown mobile numbers were issued using your ID on Sanchar Saathi (TAFCOP).",
            sourceLabel: "Sanchar Saathi (DoT)",
            sourceUrl: "https://sancharsaathi.gov.in/",
            needsChecking: false
          },
          {
            urgency: "later",
            text: "When sharing Aadhaar for verification in the future, use a Masked Aadhaar (which hides the first 8 digits).",
            sourceLabel: "UIDAI",
            sourceUrl: "https://myaadhaar.uidai.gov.in/",
            needsChecking: true
          }
        ],
        scamExamples: [
          "EXAMPLE: \"UIDAI Alert: Your Aadhaar is blocked due to misuse. Share the OTP sent to your phone to reactivate it.\"",
          "EXAMPLE: \"Courier Customs Hold: A parcel in your Aadhaar name contains illegal items. Join this video call with police immediately.\""
        ]
      },

      pan: {
        whatScammerCanDo: [
          "Try to apply for instant loans or credit cards in your name.",
          "Use your PAN details in fake KYC or tax-refund scam messages to make you trust them."
        ],
        checklist: [
          {
            urgency: "urgent",
            text: "Watch out for SMS or email alerts about new loans, credit cards, or KYC requests you did not make.",
            sourceLabel: "Cyber Crime Portal",
            sourceUrl: "https://www.cybercrime.gov.in/",
            needsChecking: false
          },
          {
            urgency: "soon",
            text: "Check your credit report (such as CIBIL, Experian, Equifax, or CRIF) for any unknown loans or credit enquiries.",
            sourceLabel: "Credit Bureau Check",
            sourceUrl: "",
            needsChecking: true
          },
          {
            urgency: "soon",
            text: "If you find any loan or account opened without your permission, report it on cybercrime.gov.in and inform the lender immediately.",
            sourceLabel: "National Cyber Crime Portal",
            sourceUrl: "https://www.cybercrime.gov.in/",
            needsChecking: false
          }
        ],
        scamExamples: [
          "EXAMPLE: \"Your PAN is not linked and your bank account will freeze tonight. Update PAN here: http://fake-link.example\"",
          "EXAMPLE: \"Congratulations! Your pre-approved loan on PAN XXXXX1234X is ready. Pay ₹999 processing fee via UPI.\""
        ]
      },

      bank: {
        whatScammerCanDo: [
          "Make unauthorized card or online transactions if card details, CVV, or OTPs are exposed.",
          "Call you pretending to be your bank's fraud team to trick you into sharing an OTP or approving a UPI collect request."
        ],
        checklist: [
          {
            urgency: "urgent",
            text: "Call your bank's official helpline or use your bank's official app to block/freeze your leaked debit or credit card immediately.",
            sourceLabel: "RBI Guidelines",
            sourceUrl: "https://www.rbi.org.in/",
            needsChecking: false
          },
          {
            urgency: "urgent",
            text: "If any unauthorized money left your account, call 1930 and report on cybercrime.gov.in right away, and notify your bank immediately (prompt reporting supports RBI zero-liability protection).",
            sourceLabel: "RBI / Cyber Crime Portal",
            sourceUrl: "https://www.cybercrime.gov.in/",
            needsChecking: false
          },
          {
            urgency: "soon",
            text: "Check your recent bank and UPI statements for any small unknown test transactions.",
            sourceLabel: "RBI",
            sourceUrl: "https://www.rbi.org.in/",
            needsChecking: true
          }
        ],
        scamExamples: [
          "EXAMPLE: \"Bank Fraud Alert: ₹49,999 is being debited from your card. Share the 6-digit OTP to cancel this transaction.\"",
          "EXAMPLE: \"You received ₹5,000 cashback! Enter your UPI PIN to accept the money into your bank account.\""
        ]
      }
    },

    // Password check page
    passwordCheck: {
      backToHome: "← Back to Home",
      heading: "Check a Password",
      helper:
        "See if a password has appeared in known data leaks. Your password is hashed in your browser and is never sent, stored, or logged.",
      inputLabel: "Type a password to check",
      inputPlaceholder: "Enter password...",
      showLabel: "Show",
      hideLabel: "Hide",
      checkButton: "Check Password",
      checkingButton: "Checking...",
      emptyError: "Please type a password to check.",
      howItWorks:
        "How this works: Your browser creates a SHA-1 code from your password, sends only the first 5 characters to the Pwned Passwords service, and checks the rest on your device.",
      sourceLabel: "Source: Have I Been Pwned — Pwned Passwords Range API",
      sourceUrl: "https://haveibeenpwned.com/API/v3#PwnedPasswords",
      results: {
        foundTitle: "Found in leaks",
        foundMessage:
          "This password appeared {count} time(s) in known data leaks. Stop using it right away and change it everywhere you used it.",
        foundActionButton: "See Password Action Plan",
        notFoundTitle: "Not found",
        notFoundMessage:
          "This password was not found in this list of known leaks. Important: Not found does NOT mean your password is safe. Still use a strong, unique password and turn on 2-Step Verification.",
        failedTitle: "Check failed",
        failedMessage:
          "Could not complete the check (network error, offline, or service unavailable). Please check your internet connection and try again."
      }
    },

    // Shared Cloudflare Worker base URL (e.g. "https://leak-aftermath-api.yourname.workers.dev")
    // Leave empty until deployed; API keys stay in Cloudflare Secrets, never here.
    workerBaseUrl: "",

    // Check a Link page
    linkCheck: {
      backToHome: "← Back to Home",
      heading: "Check a Link",
      helper:
        "Paste a suspicious link to check it without opening it. We never visit or store the link.",
      inputLabel: "Paste the link here (starts with http:// or https://)",
      inputPlaceholder: "https://example.com/...",
      actionsLabel: "What did you do with this link? (Pick all that apply)",
      submitButton: "Check Link & Show Steps",
      checkingButton: "Checking link...",
      invalidUrlError: "Please paste a valid link starting with http:// or https://",
      noActionError: "Please pick at least one option for what you did.",
      verdicts: {
        dangerousTitle: "Dangerous",
        dangerousMessage:
          "Google Safe Browsing flagged this link as dangerous ({threats}). Do not open it again.",
        suspiciousTitle: "Suspicious",
        suspiciousMessage:
          "Google Safe Browsing did not flag this link, but it triggered these simple warning rules:",
        noThreatTitle: "No known threat found",
        noThreatMessage:
          "No known threat was found in Google Safe Browsing or our simple rules. Important: This does NOT mean the link is safe—new scam links appear every day.",
        failedTitle: "Check failed",
        failedNotConfigured:
          "Link check service is not connected yet (the serverless worker URL is not set). Your action steps are still shown below.",
        failedNetwork:
          "Could not check the link right now (network error or service unavailable). Do not assume it is safe. Your action steps are still shown below."
      },
      suspiciousRules: {
        httpOnly: "Uses http:// instead of https:// (unencrypted connection).",
        rawIp: "Uses a raw IP number instead of a normal website name.",
        shortener: "Uses a link shortener, which hides the real destination website.",
        atSymbol: "Contains an '@' symbol, a common trick to hide the real website.",
        punycode: "Uses special 'xn--' characters that can imitate trusted website names."
      },
      urgent1930: {
        title: "Act Immediately — Call 1930 First",
        message:
          "Because you entered an OTP or bank details, do not wait. Call 1930 right now and report on cybercrime.gov.in to help freeze any money transfer.",
        callLabel: "Tap to Call 1930 (Helpline)",
        callHref: "tel:1930",
        portalLabel: "Report at cybercrime.gov.in",
        portalHref: "https://www.cybercrime.gov.in/"
      },
      actions: [
        {
          id: "only_clicked",
          label: "Only clicked",
          shortDesc: "Opened the page, did not download or type anything",
          risks: [
            "The website may have logged that your phone number or email is active, leading to more spam or scam calls.",
            "Fake pages often try to scare you with pop-ups or redirect you to download an app."
          ],
          steps: [
            {
              text: "Close the browser tab right away and do not tap anything else on that page.",
              sourceLabel: "CERT-In",
              sourceUrl: "https://www.cert-in.org.in/",
              needsChecking: false
            },
            {
              text: "Watch out for follow-up scam calls or SMS messages pretending to be your bank, police, or TRAI.",
              sourceLabel: "Sanchar Saathi — Chakshu",
              sourceUrl: "https://sancharsaathi.gov.in/",
              needsChecking: false
            },
            {
              text: "Report the suspicious link or scam message on Chakshu (Sanchar Saathi) so telecom networks can block it.",
              sourceLabel: "Sanchar Saathi — Chakshu",
              sourceUrl: "https://sancharsaathi.gov.in/",
              needsChecking: false
            }
          ]
        },
        {
          id: "downloaded_file",
          label: "Downloaded a file",
          shortDesc: "Downloaded an APK, PDF, or other file",
          risks: [
            "A malicious file or APK can steal SMS OTPs, passwords, or give scammers remote control of your phone."
          ],
          steps: [
            {
              text: "Do NOT open or install the downloaded file. Delete it from your Downloads folder immediately.",
              sourceLabel: "CERT-In",
              sourceUrl: "https://www.cert-in.org.in/",
              needsChecking: false
            },
            {
              text: "If you already installed an app from the link, turn off mobile data/Wi-Fi, uninstall the app, and run an antivirus scan.",
              sourceLabel: "CERT-In",
              sourceUrl: "https://www.cert-in.org.in/",
              needsChecking: true
            },
            {
              text: "If you think malware ran on your device, change your important passwords from another clean device.",
              sourceLabel: "CERT-In",
              sourceUrl: "https://www.cert-in.org.in/",
              needsChecking: false
            }
          ]
        },
        {
          id: "entered_password",
          label: "Entered a password",
          shortDesc: "Typed a login password on the page",
          risks: [
            "Scammers now have that password and may try it on your email, banking, UPI, or social media accounts."
          ],
          steps: [
            {
              text: "Change that password immediately on the real, official app or website—and anywhere else you used the same password.",
              sourceLabel: "CERT-In",
              sourceUrl: "https://www.cert-in.org.in/",
              needsChecking: false
            },
            {
              text: "Turn on 2-Step Verification (MFA/2FA) on your email and important accounts.",
              sourceLabel: "CERT-In",
              sourceUrl: "https://www.cert-in.org.in/",
              needsChecking: false
            }
          ]
        },
        {
          id: "entered_otp_bank",
          label: "Entered an OTP or bank details",
          shortDesc: "Typed OTP, PIN, CVV, card, or UPI details",
          risks: [
            "Scammers can immediately attempt unauthorized transfers or card purchases from your account."
          ],
          steps: [
            {
              text: "Call 1930 and report at cybercrime.gov.in immediately if any money was taken or attempted.",
              sourceLabel: "National Cyber Crime Portal",
              sourceUrl: "https://www.cybercrime.gov.in/",
              needsChecking: false
            },
            {
              text: "Call your bank's official helpline or use your bank's official app right away to block your card and freeze your account.",
              sourceLabel: "RBI Guidelines",
              sourceUrl: "https://www.rbi.org.in/",
              needsChecking: false
            },
            {
              text: "Check your bank and UPI statements for any unauthorized transactions and report them to your bank immediately.",
              sourceLabel: "RBI Guidelines",
              sourceUrl: "https://www.rbi.org.in/",
              needsChecking: false
            }
          ]
        }
      ]
    },

    // Save Your Evidence page
    evidence: {
      backToHome: "← Back to Home",
      heading: "Save Your Evidence",
      helper:
        "Keep these details before deleting anything. They help 1930 and cybercrime.gov.in trace and freeze stolen money.",
      reportButton: "Go to cybercrime.gov.in",
      items: [
        {
          text: "Screenshots of the scam message, chat, fake website, or bank/UPI alert.",
          sourceLabel: "National Cyber Crime Portal",
          sourceUrl: "https://www.cybercrime.gov.in/",
          needsChecking: true
        },
        {
          text: "Transaction ID / UTR / Reference number from your bank SMS or UPI app.",
          sourceLabel: "National Cyber Crime Portal",
          sourceUrl: "https://www.cybercrime.gov.in/",
          needsChecking: false
        },
        {
          text: "Exact date and time of the call, message, or unauthorized transaction.",
          sourceLabel: "National Cyber Crime Portal",
          sourceUrl: "https://www.cybercrime.gov.in/",
          needsChecking: false
        },
        {
          text: "Sender's phone number, email ID, UPI ID, or the exact link (copy it, do not open it again).",
          sourceLabel: "Sanchar Saathi — Chakshu",
          sourceUrl: "https://sancharsaathi.gov.in/",
          needsChecking: false
        },
        {
          text: "Exact amount of money lost or requested.",
          sourceLabel: "National Cyber Crime Portal",
          sourceUrl: "https://www.cybercrime.gov.in/",
          needsChecking: false
        }
      ]
    },

    // Spot the Scam page (8 made-up examples, no real phone numbers or working links)
    spotScam: {
      backToHome: "← Back to Home",
      heading: "Spot the Scam",
      helper:
        "Practice with 8 made-up messages. Pick 'Scam' or 'Looks normal' to see the warning signs.",
      scamButton: "Scam",
      normalButton: "Looks normal",
      nextButton: "Next Message",
      finishButton: "See My Score",
      retryButton: "Try Again",
      correctLabel: "Correct!",
      wrongLabel: "Not quite!",
      scoreHeading: "Your Score",
      questions: [
        {
          message:
            "EXAMPLE SMS: \"Your SIM will be blocked in 2 hours for pending KYC. Call +91-00000-00001 now to keep your number active.\"",
          isScam: true,
          explanation: "This is a fake KYC urgency scam.",
          signs: [
            "Creates panic with a 2-hour deadline.",
            "Asks you to call an unknown mobile number instead of your telecom's official app or helpline."
          ]
        },
        {
          message:
            "EXAMPLE SMS: \"Rs. 450.00 debited from A/c XX1234 via UPI on 12-12-2026. If not done by you, call your bank's official number on the back of your card.\"",
          isScam: false,
          explanation: "This looks like a normal bank transaction alert.",
          signs: [
            "Does not ask you to click any unknown link or share an OTP.",
            "Tells you to use the official number on the back of your card."
          ]
        },
        {
          message:
            "EXAMPLE WHATSAPP: \"You won ₹25,000 cashback! Tap http://claim-cashback.example and enter your UPI PIN to receive the money.\"",
          isScam: true,
          explanation: "This is a UPI PIN scam.",
          signs: [
            "You NEVER need to enter a UPI PIN to receive money—only to send money.",
            "Uses an unencrypted http:// link to a suspicious website."
          ]
        },
        {
          message:
            "EXAMPLE EMAIL: \"Income Tax Refund of ₹18,400 approved. Update your bank password at https://tax-refund-verify.example within 24 hours.\"",
          isScam: true,
          explanation: "This is a phishing email pretending to be the Income Tax Department.",
          signs: [
            "Government portals end in .gov.in, not .example or random domains.",
            "Real tax offices never ask for your bank password."
          ]
        },
        {
          message:
            "EXAMPLE SMS: \"OTP for login to your email account is 482910. Do NOT share this OTP with anyone, including bank or company staff.\"",
          isScam: false,
          explanation: "This looks like a normal OTP message (if you just tried to log in yourself).",
          signs: [
            "Has no link to click and no phone number to call.",
            "Explicitly warns you not to share the OTP."
          ]
        },
        {
          message:
            "EXAMPLE SMS: \"Aadhaar Alert: Your Aadhaar is suspended. Share the OTP sent to your phone with officer +91-00000-00002 to unlock it.\"",
          isScam: true,
          explanation: "This is an Aadhaar impersonation scam.",
          signs: [
            "UIDAI never asks you to share an OTP with an officer on a phone call or SMS.",
            "Tries to scare you into acting fast."
          ]
        },
        {
          message:
            "EXAMPLE WHATSAPP: \"Courier Customs Hold: A parcel in your name has illegal items. Join this video call with police immediately or face arrest.\"",
          isScam: true,
          explanation: "This is a 'digital arrest' / fake police scam.",
          signs: [
            "Real police or customs do not conduct arrests or demand money over WhatsApp video calls.",
            "Uses fear and urgency so you don't check with family or 1930."
          ]
        },
        {
          message:
            "EXAMPLE SMS: \"Bank Fraud Dept: ₹49,999 is being debited from your card. Reply with the 6-digit OTP to cancel this payment.\"",
          isScam: true,
          explanation: "This is an OTP theft scam.",
          signs: [
            "An OTP is used to approve a payment, never to cancel one.",
            "No real bank asks you to reply with or read out an OTP."
          ]
        }
      ]
    },

    // Is This Image Real? page
    imageCheck: {
      backToHome: "← Back to Home",
      heading: "Is This Image Real?",
      helper:
        "Check a JPG or PNG image (up to 5 MB) for camera details, Content Credentials, and AI-generation signs. Images only—no video or audio.",
      intimateWarning: {
        title: "Fake or private intimate images? Do NOT upload them.",
        message:
          "Never upload private or fake intimate images to this tool or any online checker. Call 1930 or report immediately at cybercrime.gov.in.",
        callLabel: "Tap to Call 1930 (Helpline)",
        callHref: "tel:1930",
        portalLabel: "Report at cybercrime.gov.in",
        portalHref: "https://www.cybercrime.gov.in/"
      },
      uploadLabel: "Choose a JPG or PNG image (max 5 MB)",
      invalidTypeError: "Please choose a JPG or PNG image only (no video, audio, or other files).",
      tooLargeError: "This image is larger than 5 MB. Please choose a smaller JPG or PNG file.",
      metaHeading: "Content Credentials & Camera Details (checked on your device)",
      metaNote:
        "Important: Missing details prove nothing. Messaging apps like WhatsApp and social media sites automatically remove camera details and Content Credentials.",
      consentText:
        "I agree to send this image for AI-generation checking (Sightengine deletes it after processing, and we never save it).",
      consentError: "Please tick the consent box above before checking the image.",
      checkButton: "Check for AI Signs",
      checkingButton: "Checking image...",
      verdicts: {
        aiTitle: "Signs of AI generation",
        aiMessage:
          "The detector found strong signs that this image may be AI-generated. Be careful before trusting or sharing it.",
        noSignsTitle: "No clear signs found",
        noSignsMessage:
          "No clear signs of AI generation were found. Important: This does NOT mean the image is real—real photos can also be edited, cropped, or taken out of context.",
        unclearTitle: "Cannot tell",
        unclearMessage:
          "The detector could not tell clearly whether this image is AI-generated. Use the visual checklist and reverse image search below.",
        failedTitle: "Check failed",
        failedNotConfigured:
          "AI image check is not connected yet (the serverless worker URL is not set). You can still use the camera details, visual checklist, and reverse image search below.",
        failedNetwork:
          "Could not complete the AI image check (network error or service unavailable). Never assume an image is real when a check fails."
      },
      visualHeading: "Visual Warning-Sign Checklist",
      visualSigns: [
        "Hands, fingers, teeth, or ears look blended, extra, or oddly shaped.",
        "Text on signboards, shirts, or documents looks garbled or unreadable.",
        "Background lines (walls, fences, glasses) bend or disappear unnaturally.",
        "Skin looks overly smooth or plastic, or lighting/shadows do not match.",
        "A celebrity, police officer, or bank official is in an unusual video call or ad asking for money."
      ],
      reverseHeading: "How to Do a Reverse Image Search",
      reverseSteps: [
        "On your phone or computer, open images.google.com (or the Google Lens camera icon in the Google app).",
        "Upload the image or search with Google Lens to see where else it appears online.",
        "Check if the same photo is from an old news story, a stock photo site, or another person's profile.",
        "If someone is using a stolen or fake photo to blackmail or scam you, call 1930 or report at cybercrime.gov.in."
      ]
    },

    // Has My Email Been Leaked? page
    emailCheck: {
      backToHome: "← Back to Home",
      heading: "Has My Email Been Leaked?",
      helper:
        "Check if your email address (Gmail or any other) appeared in known data breaches.",
      privacyNote:
        "We will NEVER ask for your email password. Your email is never stored or logged by this site.",
      inputLabel: "Enter your email address",
      inputPlaceholder: "you@example.com",
      consentText:
        "I understand my email will be sent to XposedOrNot (api.xposedornot.com) to check known breaches.",
      submitButton: "Check Email",
      checkingButton: "Checking...",
      invalidEmailError: "Please enter a valid email address.",
      consentError: "Please tick the consent box above before checking.",
      pwCheckLinkButton: "Also Check My Password →",
      sourceLabel: "Source: XposedOrNot Free API (personal/non-commercial use, rate-limited per IP)",
      sourceUrl: "https://xposedornot.com/api_doc",
      verdicts: {
        foundTitle: "Found in {count} known breach(es)",
        foundMessage:
          "Your email appeared in the data breaches listed below. Follow the steps below right away.",
        notFoundTitle: "Not found in known breaches",
        notFoundMessage:
          "This email was not found in XposedOrNot's known breaches. Important: This does NOT mean you are completely safe—some leaks are private or not listed yet. Still use a strong password and 2-Step Verification.",
        failedTitle: "Check failed",
        failedRateLimit:
          "Too many requests right now (XposedOrNot rate limit reached). Please wait a bit and try again.",
        failedNetwork:
          "Could not complete the check (network error, offline, or service unavailable). Please try again later."
      },
      whatToDoHeading: "What to do now",
      whatToDoSteps: [
        {
          text: "Change the password for this email account immediately.",
          sourceLabel: "CERT-In",
          sourceUrl: "https://www.cert-in.org.in/",
          needsChecking: false
        },
        {
          text: "Change that password on every other website or app where you used the same password.",
          sourceLabel: "CERT-In",
          sourceUrl: "https://www.cert-in.org.in/",
          needsChecking: false
        },
        {
          text: "Turn on 2-Step Verification (MFA/2FA) on your email and important accounts.",
          sourceLabel: "CERT-In",
          sourceUrl: "https://www.cert-in.org.in/",
          needsChecking: false
        }
      ]
    },

    // Are your calls being forwarded? page
    callForwarding: {
      backToHome: "← Back to Home",
      heading: "Are your calls being forwarded?",
      helper:
        "Pick your mobile operator to see how to check and stop call forwarding.",
      callerWarningTitle: "Warning: Never dial codes a caller gives you",
      callerWarningBody:
        "Never dial *21*, *61*, *67*, or *401* followed by a phone number because a caller asked you to. That forwards your calls (and voice OTPs) to the scammer.",
      limitNote:
        "Important: Checking call forwarding can only show network call diversions. It CANNOT detect call tapping or spyware.",
      operatorHeading: "1. Pick your mobile operator",
      copyLabel: "Copy",
      copiedLabel: "Copied!",
      settingsTitle: "Phone settings route (menus vary by phone)",
      settingsRoute:
        "Open Phone app → Settings (3 dots) → Calls or Calling accounts → Call forwarding. Check Voice / Always forward / When busy / When unanswered / When unreachable.",
      unknownHeading: "Found an unknown number?",
      unknownSteps: [
        {
          text: "Turn off all call forwarding immediately using the stop code (##002# or *413) or in your phone's Call forwarding settings.",
          sourceLabel: "Jio / Vi Official Support",
          sourceUrl: "https://www.myvi.in/",
          needsChecking: false
        },
        {
          text: "Contact your mobile operator's official customer care to confirm forwarding is disabled on your SIM.",
          sourceLabel: "Sanchar Saathi",
          sourceUrl: "https://sancharsaathi.gov.in/",
          needsChecking: true
        },
        {
          text: "Check your bank, UPI, and email accounts for any unknown logins or transactions.",
          sourceLabel: "RBI Guidelines",
          sourceUrl: "https://www.rbi.org.in/",
          needsChecking: false
        },
        {
          text: "If any money was lost, call 1930 immediately and report at cybercrime.gov.in.",
          sourceLabel: "National Cyber Crime Portal",
          sourceUrl: "https://www.cybercrime.gov.in/",
          needsChecking: false
        }
      ],
      operators: [
        {
          id: "airtel",
          name: "Airtel",
          sourceLabel: "Airtel Official",
          sourceUrl: "https://www.airtel.in/",
          checkCodes: [
            { code: "*#21#", desc: "Check all calls (unconditional)", needsChecking: false },
            { code: "*#61#", desc: "Check when no answer", needsChecking: false },
            { code: "*#62#", desc: "Check when unreachable", needsChecking: true },
            { code: "*#67#", desc: "Check when busy", needsChecking: true }
          ],
          stopCode: { code: "##002#", desc: "Stop all call forwarding", needsChecking: false }
        },
        {
          id: "jio",
          name: "Jio",
          sourceLabel: "Jio Official",
          sourceUrl: "https://www.jio.com/",
          checkCodes: [],
          jioCheckNote:
            "Jio does not use *#21# check codes. Check inside your Phone app's Call forwarding settings or the MyJio app (Profile → Mobile Settings → Service Settings → Call Forwarding).",
          stopCode: { code: "*413", desc: "Stop all call forwarding on Jio", needsChecking: false }
        },
        {
          id: "vi",
          name: "Vi",
          sourceLabel: "Vi Official",
          sourceUrl: "https://www.myvi.in/",
          checkCodes: [
            { code: "*#21#", desc: "Check all calls (unconditional)", needsChecking: false },
            { code: "*#61#", desc: "Check when no answer", needsChecking: true },
            { code: "*#62#", desc: "Check when unreachable", needsChecking: true },
            { code: "*#67#", desc: "Check when busy", needsChecking: true }
          ],
          stopCode: { code: "##002#", desc: "Stop all call forwarding", needsChecking: false }
        },
        {
          id: "bsnl",
          name: "BSNL",
          sourceLabel: "BSNL Official",
          sourceUrl: "https://www.bsnl.co.in/",
          checkCodes: [
            { code: "*#21#", desc: "Check all calls (unconditional)", needsChecking: true },
            { code: "*#61#", desc: "Check when no answer", needsChecking: true },
            { code: "*#62#", desc: "Check when unreachable", needsChecking: true },
            { code: "*#67#", desc: "Check when busy", needsChecking: true }
          ],
          stopCode: { code: "##002#", desc: "Stop all call forwarding", needsChecking: true }
        }
      ]
    }
  }
};
