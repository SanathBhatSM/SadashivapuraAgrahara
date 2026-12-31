// Sadashivapura Agrahara — Bilingual (EN / ಕನ್ನಡ) & Site Interactions

(function () {
  "use strict";

  const KANNADA = {
    pageTitle: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ — ಪರಂಪರೆ ಮತ್ತು ಇತಿಹಾಸ",
    brandTitle: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ",
    brandSub: "ಆರಗ · ತೀರ್ಥಹಳ್ಳಿ",
    navTemples: "ದೇವಸ್ಥಾನಗಳು",
    navOverview: "ಅವಲೋಕನ",
    navTimeline: "ಕಾಲಾನುಕ್ರಮ",
    navInscriptions: "ಶಾಸನಗಳು",
    navSources: "ಮೂಲಗಳು",
    navNotes: "ಮಾಹಿತಿ",

    heroKicker1: "ಶಿವಮೊಗ್ಗ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ",
    heroKicker2: "ಅಗಳಬಾಗಿಲು · 577414",
    heroTitle: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ",
    heroSubtitle: "Sadashivapura Agrahara · Araga · Thirthahalli",
    heroLead:
      "ಶಿವಮೊಗ್ಗ ಜಿಲ್ಲೆಯ ತೀರ್ಥಹಳ್ಳಿ ತಾಲೂಕಿನ ಆರಗದ ಸಮೀಪ ಮಲೆನಾಡಿನ ಹಸಿರಿನ ನಡುವೆ ನೆಲೆಸಿರುವ ಶಾಂತ, ಐತಿಹಾಸಿಕ ಅಗ್ರಹಾರ. ವಿಜಯನಗರ ಮತ್ತು ಕೆಳದಿ ಕಾಲಘಟ್ಟದ ಪ್ರಭಾವ ಹೊಂದಿರುವ ಈ ಊರಿನಲ್ಲಿ ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ ದೇವಸ್ಥಾನ, ಶ್ರೀ ದುರ್ಗಾಪರಮೇಶ್ವರಿ ದೇವಸ್ಥಾನ ಹಾಗೂ ಇತಿಹಾಸದ ಕಥೆ ಹೇಳುವ ಶಿಲಾಶಾಸನಗಳಿವೆ.",
    heroCtaTemples: "ದೇವಸ್ಥಾನಗಳು ಮತ್ತು ನಕ್ಷೆ",
    heroCtaSources: "ಮೂಲಗಳು ಮತ್ತು ಓದು",
    heroCapLeft: "ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ ದೇವಸ್ಥಾನ — ಜಲವರ್ಣ ಚಿತ್ರ.",
    heroCapRight: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ, ಆರಗ",

    meta1Label: "ತಾಲೂಕು ಮತ್ತು ಹೋಬಳಿ",
    meta1Val: "ತೀರ್ಥಹಳ್ಳಿ · ಆರಗ",
    meta2Label: "ಗ್ರಾಮ ಮತ್ತು ಪಿನ್",
    meta2Val: "ಅಗಳಬಾಗಿಲು · 577414",
    meta3Label: "ಐತಿಹಾಸಿಕ ಕಾಲಘಟ್ಟ",
    meta3Val: "ವಿಜಯನಗರ · ಕೆಳದಿ ನಾಯಕರು",
    meta4Label: "ಸಂಗ್ರಹ ಮತ್ತು ನಿರ್ಮಾಣ",
    meta4Val: "ಸನತ್ ಭಟ್ ಎಸ್. ಎಂ.",

    templesLabel: "ಪವಿತ್ರ ಭೂಗೋಳ",
    templesHeading: "ದೇವಸ್ಥಾನಗಳು ಮತ್ತು ಸ್ಥಳಗಳು",
    templesIntro: "ಆರಗದ ಸಮೀಪದ ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ಐತಿಹಾಸಿಕ ದೇವಸ್ಥಾನಗಳು.",

    temple1Title: "ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ ದೇವಸ್ಥಾನ",
    temple1Sub: "Sri Samba Sadashiva Devasthana",
    temple1Orient: "ಪೂರ್ವ–ಪಶ್ಚಿಮ ಅಕ್ಷ, ಪೂರ್ವಾಭಿಮುಖ",

    temple2Title: "ಶ್ರೀ ದುರ್ಗಾಪರಮೇಶ್ವರಿ ದೇವಸ್ಥಾನ",
    temple2Sub: "Sri Durgaparameshwari Devasthana",
    temple2Dist: "ಸಾಂಬಸದಾಶಿವ ದೇವಸ್ಥಾನದಿಂದ ~200 ಮೀ. ನೈಋತ್ಯಕ್ಕೆ",

    lblCoords: "ನಿರ್ದೇಶಾಂಕಗಳು (GPS)",
    lblPlus: "ಪ್ಲಸ್ ಕೋಡ್ ಮತ್ತು ಪಿನ್",
    lblOrient: "ದಿಕ್ಕು",
    lblDistance: "ದೂರ",
    btnOpenMaps: "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ತೆರೆಯಿರಿ ↗",
    btnSatellite: "ಉಪಗ್ರಹ ನೋಟ ↗",
    btnCopyCoords: "GPS ನಕಲಿಸಿ",

    overviewLabel: "ಇತಿಹಾಸ ಮತ್ತು ಹಿನ್ನೆಲೆ",
    overviewHeading: "ಪ್ರದೇಶದ ಕುರಿತು ಮತ್ತು ಮುಂದಿನ ಪ್ರಶ್ನೆಗಳು",
    overviewIntro:
      "ಆರಗದ ಪ್ರಾದೇಶಿಕ ಇತಿಹಾಸ ಹಾಗೂ ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ಬಗ್ಗೆ ಇನ್ನೂ ತಿಳಿಯಬೇಕಿರುವ ಅಂಶಗಳು.",

    verifiedTag: "ಪ್ರಾದೇಶಿಕ ಇತಿಹಾಸ",
    verifiedTitle: "ಆರಗ, ಪುರಂದರದಾಸರು ಮತ್ತು ಕೆಳದಿ ಹಿನ್ನೆಲೆ",
    verifiedLi1:
      "<strong>ಆರಗ ಪ್ರಾಂತ್ಯದ ರಾಜಧಾನಿ:</strong> ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದ ಮಲೆನಾಡು ಪ್ರಾಂತ್ಯದ ಆಡಳಿತ ಕೇಂದ್ರವಾಗಿತ್ತು (<em>ಆರಗ ರಾಜ್ಯ</em>). ಸಂಗಮ ವಂಶದ ಮಾರಪ್ಪ ಮತ್ತು ಇಮ್ಮಡಿ ಬುಕ್ಕರ ಆಳ್ವಿಕೆ ಹಾಗೂ ಪಶ್ಚಿಮ ಕರಾವಳಿಯ ಮೆಣಸು–ಭತ್ತ ವ್ಯಾಪಾರ ಮಾರ್ಗಗಳೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿದೆ.",
    verifiedLi2:
      "<strong>ಪುರಂದರದಾಸರ ಸಂಬಂಧ:</strong> 2018ರ ಕನ್ನಡ ವಿಶ್ವವಿದ್ಯಾಲಯ ಸಮಿತಿಯು ಆರಗದ ಸಮೀಪದ <em>ಕೇಶವಪುರ / ಕ್ಷೇಮಪುರ</em>ದಲ್ಲಿ (<em>ವರ್ತೇಕೇರಿ, ವಿಠ್ಠಲನ ಗುಂಡಿ, ದಾಸನ ಗದ್ದೆ</em>) ದಾಸರ ಮೂಲದ ಕುರುಹುಗಳನ್ನು ಗುರುತಿಸಿದೆ. ಪುರಂದರಗಢ ಕುರಿತ ಚರ್ಚೆಯೊಂದಿಗೆ ಇನ್ನೂ ಆಳವಾದ ಸಂಶೋಧನೆ ನಡೆಯುತ್ತಿದೆ.",
    verifiedLi3:
      "<strong>ಕೆಳದಿ ನಾಯಕರ ಪೋಷಣೆ:</strong> ಕೆಳದಿ ಅರಸರು (1499–1763) ಶಿವಮೊಗ್ಗ ಮಲೆನಾಡಿನಾದ್ಯಂತ ಅಗ್ರಹಾರಗಳು, ಮಠಗಳು ಮತ್ತು ಮಳೆಗಾಲಕ್ಕೆ ತಕ್ಕ ಕಲ್ಲು–ಜಂಬಿಟ್ಟಿಗೆ ದೇವಾಲಯಗಳನ್ನು ಪೋಷಿಸಿದರು. <strong>ಶಿವಪ್ಪ ನಾಯಕರ</strong> (1645–1660) ಕಾಲದಲ್ಲಿ <em>ಶಿಸ್ತು</em> ಕಂದಾಯ ಸುಧಾರಣೆ ಹಾಗೂ ದೇವಸ್ಥಾನ ದಾನಗಳು ಸಮೃದ್ಧವಾಗಿದ್ದವು.",

    pendingTag: "ಮುಂದಿನ ಪ್ರಶ್ನೆಗಳು",
    pendingTitle: "ಇನ್ನೂ ತಿಳಿಯಬೇಕಿರುವ ಸ್ಥಳೀಯ ಅಂಶಗಳು",
    pendingLi1:
      "<strong>ಕೆಳದಿ ಕಾಲದ ದೇವಸ್ಥಾನ ಮೂಲ:</strong> ಸ್ಥಳೀಯ ಸಂಪ್ರದಾಯವು ದೇವಸ್ಥಾನಗಳನ್ನು ಕೆಳದಿ ಅರಸರು ಹಾಗೂ ಶಿವಪ್ಪ ನಾಯಕರ ಪೋಷಣೆಗೆ ಜೋಡಿಸುತ್ತದೆ. ನಿಖರ ನಿರ್ಮಾಣ ವರ್ಷವನ್ನು ಶಾಸನಗಳ ಮೂಲಕ ತಿಳಿಯಬೇಕಿದೆ.",
    pendingLi2:
      "<strong>“ಸದಾಶಿವಪುರ” ಹೆಸರಿನ ಮೂಲ:</strong> ಶ್ರೀ <em>ಸದಾಶಿವ</em> ದೇವರಿಂದ, <em>ಸದಾಶಿವ ನಾಯಕ / ಸದಾಶಿವರಾಯ</em>ರಿಂದ ಅಥವಾ ರಾಜ ದಾನಶಾಸನದಿಂದ ಬಂದಿದೆಯೇ ಎಂಬುದನ್ನು ತಿಳಿಯಬೇಕಿದೆ.",
    pendingLi3:
      "<strong>ಓದದ ಶಿಲಾಶಾಸನಗಳು:</strong> ಊರಿನಲ್ಲಿರುವ ಕೆಲವು ಶಿಲಾಶಾಸನಗಳ ಪಠ್ಯವು ಇನ್ನೂ ಪ್ರಕಟವಾಗಿಲ್ಲ. ಕೆಳಗಿನ <a href=\"#inscriptions\">ಶಾಸನಗಳು</a> ವಿಭಾಗವನ್ನು ನೋಡಿ.",

    timelineLabel: "ಕಾಲಾನುಕ್ರಮ",
    timelineHeading: "ಪ್ರದೇಶದ ಐತಿಹಾಸಿಕ ಕಾಲರೇಖೆ",
    timelineIntro: "ಆರಗ ಮತ್ತು ಮಲೆನಾಡಿನ ಶತಮಾನಗಳ ಇತಿಹಾಸದಲ್ಲಿ ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ಸ್ಥಾನ.",

    t1Date: "ಕ್ರಿ.ಶ. 8–13ನೇ ಶತಮಾನ",
    t1Sub: "ವಿಜಯನಗರ ಪೂರ್ವ",
    t1Title: "ಸಾಂತರ ಮತ್ತು ಹೊಯ್ಸಳ ಮಲೆನಾಡು",
    t1Desc:
      "ಸಮೀಪದ ಹುಂಚ (ಪೊಂಬುರ್ಚ) ಹಾಗೂ ತೀರ್ಥಹಳ್ಳಿ ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರಾಚೀನ ಮಧುವಂಕ ನಾಡು ಪ್ರದೇಶವು ವಿಜಯನಗರಕ್ಕೆ ಮೊದಲು ಸಾಂತರರು ಮತ್ತು ಹೊಯ್ಸಳರ ಆಳ್ವಿಕೆಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿತ್ತು.",

    t2Date: "ಕ್ರಿ.ಶ. 14–16ನೇ ಶತಮಾನ",
    t2Sub: "ವಿಜಯನಗರ ಯುಗ",
    t2Title: "ಆರಗ ರಾಜ್ಯ: ಮಲೆನಾಡು ಪ್ರಾಂತ್ಯದ ರಾಜಧಾನಿ",
    t2Desc:
      "ಸಂಗಮ ವಂಶದ ಮಾರಪ್ಪ ಹಾಗೂ ಇಮ್ಮಡಿ ಬುಕ್ಕರ ಆಳ್ವಿಕೆಯಲ್ಲಿ ಆರಗವು ಮಲೆನಾಡು ಪ್ರಾಂತ್ಯದ ಪ್ರಮುಖ ಆಡಳಿತ ಕೇಂದ್ರವಾಗಿತ್ತು. ಮಹಿಷಿ ಮತ್ತು ತೀರ್ಥರಾಜಪುರದ ಮೂಲಕ ಮಂಗಳೂರು ಬಂದರುಗಳೊಂದಿಗೆ ವ್ಯಾಪಾರ ಸಂಪರ್ಕ ಹೊಂದಿತ್ತು.",

    t3Date: "ಸು. ಕ್ರಿ.ಶ. 1484–1564",
    t3Sub: "ಹರಿದಾಸ ಪರಂಪರೆ",
    t3Title: "ಪುರಂದರದಾಸರು ಮತ್ತು ಕೇಶವಪುರ (ಆರಗ)",
    t3Desc:
      "ಕನ್ನಡ ವಿಶ್ವವಿದ್ಯಾಲಯ ಸಮಿತಿಯು ಆರಗ ಸಮೀಪದ ಕೇಶವಪುರ/ಕ್ಷೇಮಪುರವನ್ನು ಪುರಂದರದಾಸರ ಜನ್ಮಸ್ಥಳವೆಂದು ಗುರುತಿಸಿದೆ. ಪುರಂದರಗಢದೊಂದಿಗೆ ನಡೆಯುತ್ತಿರುವ ವಿದ್ವಾಂಸರ ಚರ್ಚೆಗೆ ಇನ್ನಷ್ಟು ಶಾಸನ ಸಾಕ್ಷ್ಯ ಅಗತ್ಯವಿದೆ.",

    t4Date: "ಕ್ರಿ.ಶ. 1645–1660",
    t4Sub: "ಕೆಳದಿ ಉಚ್ಛ್ರಾಯ ಕಾಲ",
    t4Title: "ಶಿವಪ್ಪ ನಾಯಕ ಮತ್ತು ಅಗ್ರಹಾರ ದಾನ",
    t4Desc:
      "ಶಿಸ್ತಿನ ಶಿವಪ್ಪ ನಾಯಕರ ಕಾಲದಲ್ಲಿ ಕೆಳದಿ ರಾಜ್ಯವು ಉತ್ತುಂಗಕ್ಕೇರಿತು. ಕವಲೇದುರ್ಗ ಕೋಟೆಯಂತಹ ರಕ್ಷಣಾ ನೆಲೆಗಳು, ಕಂದಾಯ ಸುಧಾರಣೆಗಳು ಹಾಗೂ ಅಗ್ರಹಾರ–ದೇವಸ್ಥಾನ ದಾನಗಳು ನಡೆದವು.",

    t5Date: "2026 ಮತ್ತು ಮುಂದೆ",
    t5Sub: "ದಾಖಲೀಕರಣ",
    t5Title: "ಸ್ಥಳೀಯ ನೆನಪು ಮತ್ತು ಶಾಸನಗಳ ಸಂರಕ್ಷಣೆ",
    t5Desc:
      "ಮುಂದಿನ ಪೀಳಿಗೆಗಾಗಿ ಊರಿನ ಕಥೆಗಳು, ದೇವಸ್ಥಾನ ದಾಖಲೆಗಳು, ಪ್ರಯಾಣ ಟಿಪ್ಪಣಿಗಳು ಹಾಗೂ ಶಿಲಾಶಾಸನಗಳನ್ನು ಒಂದೇ ಕಡೆ ಸಂಗ್ರಹಿಸುವ ಪ್ರಯತ್ನ.",

    insLabel: "ಶಾಸನಶಾಸ್ತ್ರ",
    insHeading: "ಶಿಲಾಶಾಸನಗಳ ದಾಖಲೆ",
    insIntro: "ಇನ್ನೂ ಓದಲ್ಪಡದ ಅಥವಾ ಪ್ರಕಟವಾಗದ ಸ್ಥಳೀಯ ಶಿಲಾಶಾಸನಗಳಿಗಾಗಿ ಮೀಸಲಾದ ವಿಭಾಗ.",
    insState: "ವಾಚನ ಬಾಕಿ",
    insLocLbl: "ಸ್ಥಳ",
    insLocVal: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ (ನಿಖರ ಸ್ಥಳ ಸೇರಿಸಬೇಕಿದೆ)",
    insScriptLbl: "ಅಂದಾಜು ಲಿಪಿ",
    insScriptVal: "ಕನ್ನಡ (ದೃಢೀಕರಿಸಬೇಕಿದೆ)",
    insCheckLbl: "ಉಲ್ಲೇಖ ಪರಿಶೀಲನೆ",
    insCheckVal: "<em>ಎಪಿಗ್ರಾಫಿಯಾ ಕರ್ನಾಟಿಕಾ</em> ಸಂಪುಟ 8 (<code>Tl.</code>)",
    insDateLbl: "ದಿನಾಂಕ / ಅರಸನ ಹೆಸರು",
    insDateVal: "ತಿಳಿದಿಲ್ಲ — ಲಿಪ್ಯಂತರಣ ಬಾಕಿ",
    insNote:
      "ಶಾಸನಗಳ ಛಾಯಾಚಿತ್ರಗಳು, ಮೂಲ ಪಠ್ಯ ಹಾಗೂ ಕನ್ನಡ–ಇಂಗ್ಲಿಷ್ ಸಾರಾಂಶಗಳನ್ನು ಲಭ್ಯವಾದಂತೆ ಇಲ್ಲಿ ಸೇರಿಸಲಾಗುತ್ತದೆ.",

    srcLabel: "ಗ್ರಂಥಸೂಚಿ",
    srcHeading: "ಮೂಲಗಳು ಮತ್ತು ಓದು",
    srcIntro:
      "ಆರಗ, ತೀರ್ಥಹಳ್ಳಿ, ಪುರಂದರದಾಸರು ಹಾಗೂ ಕೆಳದಿ ನಾಯಕರಿಗೆ ಸಂಬಂಧಿಸಿದ ಶಾಸನ ಸಂಪುಟಗಳು, ಗೆಜೆಟಿಯರ್ ಮತ್ತು ಸಂಶೋಧನಾ ಲೇಖನಗಳ ಕೊಂಡಿಗಳು.",

    fltAll: "ಎಲ್ಲಾ",
    fltEpi: "ಶಾಸನಗಳು ಮತ್ತು ಗೆಜೆಟಿಯರ್",
    fltAraga: "ಆರಗ ಮತ್ತು ವ್ಯಾಪಾರ",
    fltPur: "ಪುರಂದರದಾಸರು",
    fltKeladi: "ಕೆಳದಿ ನಾಯಕರು",
    fltPres: "ಸಂರಕ್ಷಣೆ",
    searchPlaceholder: "ಮೂಲಗಳನ್ನು ಹುಡುಕಿ (ಉದಾ: Araga, Tl., Keladi)…",

    catEpi: "ಪ್ರಾಥಮಿಕ ಶಾಸನ",
    catAraga: "ಆರಗ ಮತ್ತು ವ್ಯಾಪಾರ",
    catPur: "ಪುರಂದರದಾಸರು",
    catKeladi: "ಕೆಳದಿ ನಾಯಕರು",
    catPres: "ಸಂರಕ್ಷಣೆ",

    s1Title: "ಎಪಿಗ್ರಾಫಿಯಾ ಕರ್ನಾಟಿಕಾ, ಸಂಪುಟ 8 — ಶಿವಮೊಗ್ಗ ಭಾಗ 2",
    s1Desc:
      "ತೀರ್ಥಹಳ್ಳಿ ತಾಲೂಕಿನ (<code>Tl.</code>) ಶಾಸನಗಳನ್ನು ಒಳಗೊಂಡ ಸಂಪುಟ — ಕನ್ನಡ ಮೂಲ, ಲಿಪ್ಯಂತರಣ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಅನುವಾದ ಸಹಿತ.",
    s1Tip:
      "ಒಳಗೆ ಹುಡುಕಿ: <code>Araga</code>, <code>Sadasivapura</code>, <code>agrahara</code>, <code>Sivappa</code>",
    s2Title: "ಎಪಿಗ್ರಾಫಿಯಾ ಕರ್ನಾಟಿಕಾ, ಸಂಪುಟ 8 — ಪುಟ ಸ್ಕ್ಯಾನ್‌ಗಳು",
    s2Desc: "ಮೂಲ ಕನ್ನಡ ಕಾಗುಣಿತವನ್ನು ನೋಡಿ ಪರಿಶೀಲಿಸಲು ಉಪಯುಕ್ತವಾದ ಸ್ಕ್ಯಾನ್ ಪ್ರತಿ.",
    s3Title: "ಎಪಿಗ್ರಾಫಿಯಾ ಕರ್ನಾಟಿಕಾ ಸಂಪುಟ 7 ಮತ್ತು ಡಿಜಿಟಲ್ ಸೂಚಿ",
    s3Desc:
      "ಶಿವಮೊಗ್ಗ ಭಾಗ 1 ಹಾಗೂ 1970ರ ಶಿವಮೊಗ್ಗ ಪೂರಕ ಸಂಪುಟ ಸೇರಿದಂತೆ ಎಲ್ಲಾ 20 ಡಿಜಿಟಲ್ ಸಂಪುಟಗಳ ಸೂಚಿ.",
    s4Title: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ಗೆಜೆಟಿಯರ್ — ಶಿವಮೊಗ್ಗ ಜಿಲ್ಲೆ (1975)",
    s4Desc:
      "ಕದಂಬರು, ಹೊಯ್ಸಳರು, ವಿಜಯನಗರ ಆರಗ ಪ್ರಾಂತ್ಯ, ಕೆಳದಿ ನಾಯಕರು ಹಾಗೂ ತೀರ್ಥಹಳ್ಳಿ ತಾಲೂಕಿನ ಜಿಲ್ಲಾ ಇತಿಹಾಸ.",
    s5Title: "ಮೈಸೂರು ಪುರಾತತ್ವ ಇಲಾಖೆ ವಾರ್ಷಿಕ ವರದಿ (1917–1919)",
    s5Desc:
      "ಬಿ. ಲೂಯಿಸ್ ರೈಸ್ ಸಂಪುಟಗಳ ನಂತರ ಪತ್ತೆಯಾದ ಹೆಚ್ಚುವರಿ ದೇವಾಲಯ ಮತ್ತು ಶಾಸನಗಳ ದಾಖಲೆ.",
    s6Title: "ವಿಜಯನಗರ ಕಾಲದಲ್ಲಿ ಮಧುವಂಕ ನಾಡು",
    s6Desc:
      "ಸಂಗಮ ವಂಶದ ಮಾರಪ್ಪನ ಆಳ್ವಿಕೆಯ ಆರಗ ಪ್ರದೇಶ ಮತ್ತು ತೀರ್ಥಹಳ್ಳಿ ತಾಲೂಕಿನ ಗ್ರಾಮಗಳ ಕುರಿತು ಸುಂಕಂ ಗೋವರ್ಧನ್ ಅವರ ಅಧ್ಯಯನ.",
    s7Title: "ವಿಜಯನಗರ ಕಾಲದ ಮಲೆನಾಡು ಮತ್ತು ಕರಾವಳಿ ವ್ಯಾಪಾರ",
    s7Desc:
      "ಮಹಿಷಿ, ತೀರ್ಥರಾಜಪುರ (ತೀರ್ಥಹಳ್ಳಿ) ಹಾಗೂ ಮಂಗಳೂರು ಬಂದರುಗಳೊಂದಿಗೆ ಆರಗ ಪ್ರಾಂತ್ಯದ ಆಡಳಿತ–ವ್ಯಾಪಾರ ಸಂಪರ್ಕವನ್ನು ದಾಖಲಿಸುತ್ತದೆ.",
    s8Title: "ಕರ್ನಾಟಕದ ಇತಿಹಾಸದಲ್ಲಿ ದಾನ ಪದ್ಧತಿ (1336–1646)",
    s8Desc: "ವಿಜಯನಗರ ಕಾಲದ ಅಗ್ರಹಾರ, ಭೂಮಿ ಮತ್ತು ದೇವಸ್ಥಾನ ದಾನಗಳ (ದಾನಶಾಸನ) ಕುರಿತ ಸಂಶೋಧನಾ ಪ್ರಬಂಧ.",
    s9Title: "ಪುರಂದರದಾಸರು ಮಲೆನಾಡಿನ ಗ್ರಾಮದಲ್ಲಿ ಜನಿಸಿದರೇ?",
    s9Desc:
      "ಆರಗ ಹೋಬಳಿಯ ವರ್ತೇಕೇರಿ, ವಿಠ್ಠಲನ ಗುಂಡಿ ಹಾಗೂ ದಾಸನ ಗದ್ದೆ ಕುರಿತು ಕನ್ನಡ ವಿವಿ ಸಮಿತಿ ಗಮನಿಸಿದ ಅಂಶಗಳು.",
    s10Title: "ಹರಿದಾಸ ಪರಂಪರೆ ಮತ್ತು ಜನ್ಮಸ್ಥಳ ಚರ್ಚೆ",
    s10Desc:
      "ಪುರಂದರದಾಸರ ಸಂಗೀತ ಪರಂಪರೆ ಹಾಗೂ ಆರಗ/ಕ್ಷೇಮಪುರ ಮತ್ತು ಪುರಂದರಗಢ ನಡುವಿನ ಚರ್ಚೆಯ ಸಾರಾಂಶ.",
    s11Title: "ಕೆಳದಿ ವಸ್ತುಸಂಗ್ರಹಾಲಯ ಮತ್ತು ಸಂಶೋಧನಾ ಕೇಂದ್ರ",
    s11Desc:
      "ಕುವೆಂಪು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಅಡಿಯಲ್ಲಿರುವ ಸಂಗ್ರಹಾಲಯದಲ್ಲಿ ಸು. 3,000 ತಾಳೆಗರಿಗಳು, ತಾಮ್ರಶಾಸನಗಳು ಹಾಗೂ ಕೆಳದಿ ದಾಖಲೆಗಳಿವೆ.",
    s12Title: "ಶಿವಪ್ಪ ನಾಯಕ, ಸದಾಶಿವ ನಾಣ್ಯಗಳು ಮತ್ತು ಕೆಳದಿ ವಂಶ",
    s12Desc:
      "ಶಿವಪ್ಪ ನಾಯಕ (1645–1660), ಶಿಸ್ತು ಕಂದಾಯ ಪದ್ಧತಿ, ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ‘ಶ್ರೀ ಸದಾಶಿವ’ ನಾಗರಿ ಲಿಪಿಯ ಚಿನ್ನದ ನಾಣ್ಯಗಳ ಮಾಹಿತಿ.",
    s13Title: "ಕೆಳದಿ ಅಗ್ರಹಾರ ಮತ್ತು ಮಲೆನಾಡು ವಾಸ್ತುಶಿಲ್ಪ",
    s13Desc:
      "ಕೆಳದಿ ಅರಸರು ಮಲೆನಾಡಿನ ಅಗ್ರಹಾರಗಳಿಗೆ ನೀಡಿದ ಭೂದಾನ ಹಾಗೂ ಮಳೆಗಾಲಕ್ಕೆ ತಕ್ಕ ಕಲ್ಲು–ಹಂಚಿನ ದೇವಾಲಯ ವಿನ್ಯಾಸ.",
    s14Title: "ಮಿಥಿಕ್ ಸೊಸೈಟಿ — ಶಾಸನ ಸಂರಕ್ಷಣಾ ಯೋಜನೆ",
    s14Desc: "ಕರ್ನಾಟಕದ ಶಿಲಾಶಾಸನಗಳನ್ನು 3D ಡಿಜಿಟಲ್ ರೂಪದಲ್ಲಿ ಸಂರಕ್ಷಿಸುವ ಸಮುದಾಯ ಯೋಜನೆ.",

    lnkOpenText: "ದಾಖಲೆ ಪಠ್ಯ ತೆರೆಯಿರಿ ↗",
    lnkViewScans: "ಸ್ಕ್ಯಾನ್ ನೋಡಿ ↗",
    lnkBrowseIdx: "ಸೂಚಿ ತೆರೆಯಿರಿ ↗",
    lnkOpenPdf: "PDF ತೆರೆಯಿರಿ (IISc) ↗",
    lnkOpenReport: "ವರದಿ ತೆರೆಯಿರಿ ↗",
    lnkReadStudy: "ಅಧ್ಯಯನ ಓದಿ ↗",
    lnkOpenPaper: "ಪ್ರಬಂಧ PDF ↗",
    lnkOpenThesis: "ಮಹಾಪ್ರಬಂಧ ↗",
    lnkReadHindu: "ದಿ ಹಿಂದೂ ಲೇಖನ ↗",
    lnkReadEssay: "ಲೇಖನ ಓದಿ ↗",
    lnkKnWiki: "ಕನ್ನಡ ವಿಕಿ ↗",
    lnkVisitPage: "ಪುಟಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ↗",
    lnkWiki: "ವಿಕಿಪೀಡಿಯಾ ↗",
    lnkCoins: "ಕೆಳದಿ ನಾಣ್ಯಗಳು ↗",
    lnkReadRef: "ಉಲ್ಲೇಖ ಓದಿ ↗",
    lnkExploreProj: "ಯೋಜನೆ ನೋಡಿ ↗",
    btnCopyCite: "ಉಲ್ಲೇಖ ನಕಲಿಸಿ",
    emptySources: "ಆ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಮೂಲಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಹುಡುಕಾಟ ಪದವನ್ನು ತೆರವುಗೊಳಿಸಿ ನೋಡಿ.",

    notesLabel: "ಮಾಹಿತಿ ಮತ್ತು ಬೆಳವಣಿಗೆ",
    notesHeading: "ಪ್ರಯಾಣ ಟಿಪ್ಪಣಿ ಮತ್ತು ಮುಂದಿನ ಸ್ಥಳಗಳು",
    notesIntro: "ಇತ್ತೀಚಿನ ಟಿಪ್ಪಣಿಗಳು ಹಾಗೂ ಮುಂದೆ ಸೇರಿಸಲಿರುವ ಮಲೆನಾಡಿನ ಸ್ಥಳಗಳು.",
    d2Date: "2026-12-31 · ನವೀಕರಣ",
    d2Title: "ದೇವಸ್ಥಾನ ನಕ್ಷೆ, ಜಲವರ್ಣ ಚಿತ್ರ ಮತ್ತು ಕನ್ನಡ ಆಯ್ಕೆ",
    d2Body1:
      "ಅಗಳಬಾಗಿಲು (577414) ವ್ಯಾಪ್ತಿಯ ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ ದೇವಸ್ಥಾನ ಮತ್ತು ಶ್ರೀ ದುರ್ಗಾಪರಮೇಶ್ವರಿ ದೇವಸ್ಥಾನದ ನಕ್ಷೆ ಕೊಂಡಿಗಳು, ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ ದೇವಸ್ಥಾನದ ನವೀಕರಿಸಿದ ಜಲವರ್ಣ ಚಿತ್ರ ಹಾಗೂ ಇಂಗ್ಲಿಷ್ / ಕನ್ನಡ ಭಾಷಾ ಆಯ್ಕೆಯನ್ನು ಸೇರಿಸಲಾಗಿದೆ.",
    d2Body2:
      "<strong>ಮುಂದಿನ ಹಂತ:</strong> ದೇವಸ್ಥಾನಗಳ ಛಾಯಾಚಿತ್ರಗಳು, ಸ್ಥಳೀಯ ಶಿಲಾಶಾಸನಗಳ ವಾಚನ ಹಾಗೂ ಊರಿನ ಹಿರಿಯರ ಮಾತುಕತೆಗಳು.",
    placesTitle: "ಮುಂದಿನ ಸ್ಥಳಗಳು",
    placesIntro: "ಮುಂದೆ ಸೇರಿಸಲಿರುವ ಸುತ್ತಮುತ್ತಲಿನ ಮಲೆನಾಡು ಪರಂಪರೆ ಸ್ಥಳಗಳು:",
    pl1: "ಆರಗ",
    pl2: "ಕೇಶವಪುರ / ಕ್ಷೇಮಪುರ",
    pl3: "ಕವಲೇದುರ್ಗ ಕೋಟೆ",
    pl4: "ಅಂಬುತೀರ್ಥ",
    plPlanned: "ಯೋಜಿತ",

    footerTitle: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ",
    footerSub: "ಅಗಳಬಾಗಿಲು (ಆರಗ ಸಮೀಪ), ತೀರ್ಥಹಳ್ಳಿ ತಾಲೂಕು, ಶಿವಮೊಗ್ಗ, ಕರ್ನಾಟಕ.",
    footerCredit: "ಸಂಗ್ರಹ ಮತ್ತು ನಿರ್ಮಾಣ: ಸನತ್ ಭಟ್ ಎಸ್. ಎಂ."
  };

  // Capture original English defaults straight from the DOM
  const ENGLISH = {
    pageTitle: document.title
  };

  const textNodes = Array.from(document.querySelectorAll("[data-i18n]"));
  const htmlNodes = Array.from(document.querySelectorAll("[data-i18n-html]"));
  const placeholderNodes = Array.from(document.querySelectorAll("[data-i18n-placeholder]"));

  textNodes.forEach((el) => {
    ENGLISH[el.dataset.i18n] = el.textContent.trim();
  });
  htmlNodes.forEach((el) => {
    ENGLISH[el.dataset.i18nHtml] = el.innerHTML.trim();
  });
  placeholderNodes.forEach((el) => {
    ENGLISH[el.dataset.i18nPlaceholder] = el.getAttribute("placeholder") || "";
  });

  let currentLang = "en";

  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const searchInput = document.getElementById("source-search");
  const sourceCards = Array.from(document.querySelectorAll(".source-card"));
  const sourceCount = document.getElementById("source-count");
  const emptyState = document.getElementById("sources-empty");

  function updateNavToggleLabel(isOpen) {
    if (!navToggle) return;
    if (currentLang === "kn") {
      navToggle.textContent = isOpen ? "ಮುಚ್ಚಿ" : "ಮೆನು";
    } else {
      navToggle.textContent = isOpen ? "Close" : "Menu";
    }
  }

  function updateSourceCount(visible, total) {
    if (!sourceCount) return;
    if (currentLang === "kn") {
      sourceCount.textContent =
        visible === total
          ? `ಎಲ್ಲಾ ${total} ಮೂಲಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ`
          : `${total}ರಲ್ಲಿ ${visible} ಮೂಲಗಳು`;
    } else {
      sourceCount.textContent =
        visible === total
          ? `Showing all ${total} sources`
          : `Showing ${visible} of ${total} sources`;
    }
  }

  let activeCategory = "all";

  function applySourceFilters() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visible = 0;

    sourceCards.forEach((card) => {
      const cat = card.dataset.category || "";
      const haystack = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
      const matchesCat = activeCategory === "all" || cat === activeCategory;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCat && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    updateSourceCount(visible, sourceCards.length);

    if (emptyState) {
      emptyState.classList.toggle("is-visible", visible === 0);
    }
  }

  function setLanguage(lang) {
    currentLang = lang === "kn" ? "kn" : "en";
    const dict = currentLang === "kn" ? KANNADA : ENGLISH;

    document.documentElement.lang = currentLang;
    if (dict.pageTitle) document.title = dict.pageTitle;

    textNodes.forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    htmlNodes.forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    placeholderNodes.forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateNavToggleLabel(siteNav ? siteNav.classList.contains("is-open") : false);
    applySourceFilters();

    try {
      localStorage.setItem("sa_lang", currentLang);
    } catch (_err) {
      // Ignore storage restrictions
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  // Mobile navigation toggle
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      updateNavToggleLabel(isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        updateNavToggleLabel(false);
      });
    });
  }

  // Active navigation link on scroll
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Sources category filter & text search
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      applySourceFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applySourceFilters);
  }

  // Copy citation / GPS coordinates helper
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.citation || "";
      if (!text) return;
      const key = btn.dataset.i18n;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_err) {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      btn.textContent = currentLang === "kn" ? "ನಕಲಿಸಲಾಗಿದೆ" : "Copied";
      setTimeout(() => {
        const dict = currentLang === "kn" ? KANNADA : ENGLISH;
        btn.textContent = (key && dict[key]) || "Copy";
      }, 1600);
    });
  });

  // Restore saved language preference
  let initialLang = "en";
  try {
    const saved = localStorage.getItem("sa_lang");
    if (saved === "kn" || saved === "en") initialLang = saved;
  } catch (_err) {
    // Ignore storage restrictions
  }
  setLanguage(initialLang);
})();
