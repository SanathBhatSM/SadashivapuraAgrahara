// Sadashivapura Agrahara — Bilingual (EN / ಕನ್ನಡ) & Site Interactions

(function () {
  "use strict";

  const KANNADA = {
    pageTitle: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ — ಪರಂಪರೆ ಮತ್ತು ಇತಿಹಾಸ",
    brandTitle: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ",
    brandSub: "ಆರಗ · ತೀರ್ಥಹಳ್ಳಿ",
    navTemples: "ದೇವಸ್ಥಾನಗಳು",
    navOverview: "ಇತಿಹಾಸ",
    navTimeline: "ಕಾಲಾನುಕ್ರಮ",
    navInscriptions: "ಶಾಸನಗಳು",
    navSources: "ಮೂಲಗಳು",
    navNotes: "ಮುಂದಿನ ಸ್ಥಳಗಳು",

    heroKicker1: "ಶಿವಮೊಗ್ಗ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ",
    heroKicker2: "ಅಗಳಬಾಗಿಲು · 577414",
    heroTitle: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ",
    heroSubtitle: "Sadashivapura Agrahara · ಯಜಮಾನ ಅಗ್ರಹಾರ · ಆರಗ",
    heroLead:
      "ಕೆಳದಿ ಅರಸರ ಶಾಸನಗಳಲ್ಲಿ ‘ಯಜಮಾನ ಅಗ್ರಹಾರ’ ಎಂದು ಕರೆಯಲ್ಪಟ್ಟ ಈ ತಾಣವು ತೀರ್ಥಹಳ್ಳಿಯ 60 ಅಗ್ರಹಾರಗಳ ಕೇಂದ್ರವಾಗಿತ್ತು. 1545ರಲ್ಲಿ ಆರಗದ ವಿರೂಪಸಮುದ್ರ (ಈಗ ಹಿರೇಕೆರೆ ಎಂದು ಕರೆಯಲ್ಪಡುತ್ತದೆ) ಕೆರೆಯ ಪೂರ್ವಕ್ಕೆ ಕುಶಾವತಿ ನದಿ ತೀರದಲ್ಲಿ ಸ್ಥಾಪನೆಯಾದ ಈ ಅಗ್ರಹಾರವು ವಿಜಯನಗರ ಮತ್ತು ಕೆಳದಿ ಕಾಲಘಟ್ಟದಲ್ಲಿ ವೇದ, ಸಂಗೀತ, ತರ್ಕ, ಸಾಹಿತ್ಯ ಹಾಗೂ ದೇವಾಲಯ ಪರಂಪರೆಯ ಪ್ರಮುಖ ಕೇಂದ್ರವಾಗಿ ಮೆರೆಯಿತು.",
    heroCtaShasanas: "ಶಾಸನಗಳ ಅರ್ಥವನ್ನು ಓದಿ",
    heroCtaTemples: "ದೇವಸ್ಥಾನಗಳು ಮತ್ತು ನಕ್ಷೆ",
    heroCapLeft: "ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ ದೇವಸ್ಥಾನ — ಜಲವರ್ಣ ಚಿತ್ರ.",
    heroCapRight: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ, ಆರಗ",

    meta1Label: "ತಾಲೂಕು ಮತ್ತು ಹೋಬಳಿ",
    meta1Val: "ತೀರ್ಥಹಳ್ಳಿ · ಆರಗ",
    meta2Label: "ಸ್ಥಾಪನೆ",
    meta2Val: "ಕ್ರಿ.ಶ. 1545 · ಕೆಳದಿ ಕಾಲ",
    meta3Label: "ಐತಿಹಾಸಿಕ ಬಿರುದು",
    meta3Val: "ಯಜಮಾನ ಅಗ್ರಹಾರ",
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

    festHeading: "ನಿತ್ಯ ಪೂಜೆ ಮತ್ತು ವಾರ್ಷಿಕ ಉತ್ಸವಗಳು",
    festSub: "ಅಗ್ರಹಾರದ ದೇವಸ್ಥಾನಗಳಲ್ಲಿ ಇಂದು ನಡೆಯುತ್ತಿರುವ ಧಾರ್ಮಿಕ ಸಂಪ್ರದಾಯಗಳು",
    f1Title: "ನಿತ್ಯ ಪೂಜೆ",
    f1Desc: "ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ, ಶ್ರೀ ದುರ್ಗಾಪರಮೇಶ್ವರಿ, ಶ್ರೀ ಷಣ್ಮುಖ ಹಾಗೂ ಇತರ ದೇವಸ್ಥಾನಗಳಲ್ಲಿ ನಿತ್ಯ ಪೂಜೆ ನಡೆಯುತ್ತದೆ.",
    f2Title: "ಅಮಾವಾಸ್ಯೆ ಮತ್ತು ಶ್ರಾವಣ ಮಾಸ",
    f2Desc: "ಪ್ರತಿ ಅಮಾವಾಸ್ಯೆಯಂದು ಹಾಗೂ ಶ್ರಾವಣ ಮಾಸದಲ್ಲಿ ಪ್ರತಿದಿನ ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ ದೇವರಿಗೆ ರುದ್ರಾಭಿಷೇಕ ನೆರವೇರುತ್ತದೆ.",
    f3Title: "ಭಾದ್ರಪದ ಮಾಸ — ಗಣೇಶ ಚತುರ್ಥಿ",
    f3Desc: "ಭಾದ್ರಪದ ಮಾಸದಲ್ಲಿ ವಿಶೇಷ ಪೂಜೆಗಳೊಂದಿಗೆ ಗಣೇಶ ಚತುರ್ಥಿಯನ್ನು ಆಚರಿಸಲಾಗುತ್ತದೆ.",
    f4Title: "ಶರನ್ನವರಾತ್ರಿ ಉತ್ಸವ (ದಸರಾ)",
    f4Desc: "ನಿತ್ಯ ಪಾರಾಯಣ, ಅನ್ನಪ್ರಸಾದ ವಿನಿಯೋಗ, ದುರ್ಗಾಷ್ಟಮಿ ಮತ್ತು ಮಹಾನವಮಿ ಆಚರಣೆ ಹಾಗೂ ವಿಜಯದಶಮಿಯಂದು ದೀಪೋತ್ಸವ ನಡೆಯುತ್ತದೆ.",
    f5Title: "ಕಾರ್ತೀಕ ಮಾಸ",
    f5Desc: "ಕಾರ್ತೀಕ ದೀಪೋತ್ಸವ ಆಚರಣೆ ಹಾಗೂ ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ ದೇವಸ್ಥಾನದಲ್ಲಿ ಪ್ರತಿದಿನ ರುದ್ರಾಭಿಷೇಕ ನಡೆಯುತ್ತದೆ.",
    f6Title: "ಮಾರ್ಗಶಿರ ಮಾಸ ಪೌರ್ಣಮಿ",
    f6Desc: "ಮಾರ್ಗಶಿರ ಮಾಸದ ಹುಣ್ಣಿಮೆಯಂದು ರಂಗಪೂಜೆ ನಡೆಯುತ್ತದೆ.",
    f7Title: "ಮಹಾಶಿವರಾತ್ರಿ",
    f7Desc: "ಮಹಾಶಿವರಾತ್ರಿ ಆಚರಣೆ ಹಾಗೂ ಶ್ರೀ ಸದಾಶಿವ ದೇವರ ಪಲ್ಲಕ್ಕಿ ರಾಜಬೀದಿ ಉತ್ಸವ ನೆರವೇರುತ್ತದೆ.",
    f8Title: "ಯಕ್ಷಗಾನ ಮತ್ತು ಹಬ್ಬಗಳ ವಿಶೇಷ ಪೂಜೆ",
    f8Desc: "ವರ್ಷಕ್ಕೊಮ್ಮೆ ಯಕ್ಷಗಾನ ಪ್ರದರ್ಶನ ಹಾಗೂ ಪ್ರತಿ ಹಬ್ಬಗಳಲ್ಲೂ ವಿಶೇಷ ಪೂಜೆಗಳನ್ನು ನೆರವೇರಿಸಲಾಗುತ್ತದೆ.",

    overviewLabel: "ಇತಿಹಾಸ ಮತ್ತು ಪರಂಪರೆ",
    overviewHeading: "ತೀರ್ಥಹಳ್ಳಿಯ ಯಜಮಾನ ಅಗ್ರಹಾರ",
    overviewIntro:
      "60ಕ್ಕೂ ಹೆಚ್ಚು ಅಗ್ರಹಾರಗಳ ನಾಡಾಗಿದ್ದ ತೀರ್ಥಹಳ್ಳಿಯ ಅಗ್ರಹಾರಗಳ ಪ್ರಮುಖ ಕೇಂದ್ರವಾಗಿದ್ದ ಅಗಳಬಾಗಿಲು ಸಮೀಪದ ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ.",

    essayTitle: "ಸ್ಥಾಪನೆ, ವಿದ್ಯೆ ಮತ್ತು ಇಂದಿನ ಪರಂಪರೆ",
    essayP1:
      "ಒಂದು ಕಾಲದಲ್ಲಿ ತೀರ್ಥಹಳ್ಳಿಯು 60 ಅಗ್ರಹಾರಗಳ ಪ್ರದೇಶವಾಗಿತ್ತು. ಚಾಲುಕ್ಯ, ಹೊಯ್ಸಳ ಮತ್ತು ವಿಜಯನಗರ ಕಾಲದಲ್ಲಿ ಕೆಲವು ಅಗ್ರಹಾರಗಳು ರೂಪುಗೊಂಡಿದ್ದರೂ, ಕೆಳದಿ ಅರಸರ ಆಳ್ವಿಕೆಯಲ್ಲಿ 60ಕ್ಕೂ ಹೆಚ್ಚು ಅಗ್ರಹಾರಗಳು ಸ್ಥಾಪನೆಯಾಗಿ ಅನೇಕ ಬ್ರಾಹ್ಮಣ ವಿದ್ವಾಂಸರಿಗೆ ಭೂಮಿ, ವಸತಿ ಹಾಗೂ ಸೌಲಭ್ಯಗಳನ್ನು ಒದಗಿಸಲಾಯಿತು.",
    essayP2:
      "ವಿಜಯನಗರದ ಸದಾಶಿವರಾಯನ ಆಳ್ವಿಕೆಯಲ್ಲಿ ಮತ್ತು ಆರಗದ ಸಾಮಂತನಾಗಿದ್ದ ಕೆಳದಿ ಸದಾಶಿವ ನಾಯಕನ ಕಾಲದಲ್ಲಿ (ಆತನ ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾದಪ್ಪಯ್ಯನ ಮೂಲಕ) ಕ್ರಿ.ಶ. 1545ರಲ್ಲಿ ಆರಗದ ವಿರೂಪಸಮುದ್ರ (ಈಗ ಹಿರೇಕೆರೆ ಎಂದು ಕರೆಯಲ್ಪಡುತ್ತದೆ) ಕೆರೆಯ ಪೂರ್ವಕ್ಕೆ, ಕುಶಾವತಿ ನದಿ ತೀರದಲ್ಲಿ ಈ ಅಗ್ರಹಾರವು ಸ್ಥಾಪನೆಯಾಯಿತು. ಇಲ್ಲಿ ಸುಮಾರು 200–300 ಬ್ರಾಹ್ಮಣ ಕುಟುಂಬಗಳು ಹಾಗೂ ಸೇನಭೋವ, ತಳವಾರ, ಪರಿಕರ ಜನರು, ಅಗಸರು ಮತ್ತು ಕ್ಷೌರಿಕರು ವಾಸಿಸುತ್ತಿದ್ದರು.",
    essayP3:
      "ಇಲ್ಲಿ ಧನುರ್ಮಾಸದಲ್ಲಿ ಹಾಗೂ ನಿಗದಿತ ಸಮಯಗಳಲ್ಲಿ ದೇವರುಗಳಿಗೆ ಎಣ್ಣೆಮಜ್ಜನ, ಕಾರ್ತೀಕ ಪೂಜೆ, ಕಾರ್ತೀಕ ದೀಪೋತ್ಸವ, ಮಹಾನವಮಿ ಔತಣ, ದೇವಿ ಮಹಾತ್ಮೆ ಪಾರಾಯಣ ಹಾಗೂ ರುದ್ರಾಭಿಷೇಕದಂತಹ ವಿಶೇಷ ಸೇವೆಗಳು ನಡೆಯುತ್ತಿದ್ದವು. ಕಾಲಕ್ರಮೇಣ ಕುಟುಂಬಗಳು ವಲಸೆ ಹೋದ ಕಾರಣ ಅನೇಕ ಮನೆಗಳು ಮತ್ತು ದೇವಸ್ಥಾನಗಳು ಶಿಥಿಲಗೊಂಡವು; ಆದರೆ ಹಳೆಯ ಅಡಿಪಾಯಗಳು, ಅವಶೇಷಗಳು ಮತ್ತು 1577ರ ಶಾಸನದಲ್ಲಿ ಉಲ್ಲೇಖವಾದ ಸಂಧ್ಯಾಮಂಟಪದ ನೆನಪುಗಳು ಇಂದಿಗೂ ಉಳಿದಿವೆ. ವಂಶಸ್ಥರು, ಗ್ರಾಮಸ್ಥರು, ಅರ್ಚಕರು ಮತ್ತು ಭಕ್ತರ ಸಹಕಾರದಿಂದ ಇಂದು ಜೀರ್ಣೋದ್ಧಾರ, ನಿತ್ಯ ಪೂಜೆ ಹಾಗೂ ವಾರ್ಷಿಕ ಉತ್ಸವಗಳು ಮುಂದುವರೆದಿವೆ.",

    sideLearnTitle: "ನಿತ್ಯ ಕಲಿಸಲಾಗುತ್ತಿದ್ದ ವಿದ್ಯೆಗಳು",
    sub1: "ವೇದ ಪಠಣ",
    sub2: "ಸಂಗೀತ",
    sub3: "ತರ್ಕ",
    sub4: "ಸ್ಮೃತಿ",
    sub5: "ಪುರಾಣ",
    sub6: "ಕಾವ್ಯ",
    sub7: "ವ್ಯಾಕರಣ",
    sub8: "ಮೀಮಾಂಸ",

    sideDeityTitle: "ದೇವತೆಗಳು ಮತ್ತು ದೇವಸ್ಥಾನಗಳು (ಹಿಂದೆ 20+)",
    dei1: "ಸದಾಶಿವ",
    dei2: "ಜನಾರ್ದನ",
    dei3: "ಅಶ್ವತ್ಥನಾರಾಯಣ",
    dei4: "ರಾಘವ",
    dei5: "ದುರ್ಗಾಪರಮೇಶ್ವರಿ (ಮಹಿಷಮರ್ದಿನಿ)",
    dei6: "ವಿನಾಯಕ",
    dei7: "ಹನುಮಂತ",
    dei8: "ಸೂರ್ಯನಾರಾಯಣ",
    dei9: "ಷಣ್ಮುಖ",
    dei10: "ಲಕ್ಷ್ಮೀ ನರಸಿಂಹ",
    dei11: "ಬಿಂದುಮಾಧವ",
    dei12: "ಫಣಿಭೂಷಣ",
    dei13: "ನಾಗ",

    sideRitualTitle: "ಪ್ರಮುಖ ಸಂಪ್ರದಾಯಗಳು",
    sideRitualText:
      "ನಿತ್ಯ ಪೂಜೆ · ಶ್ರಾವಣ ಮತ್ತು ಅಮಾವಾಸ್ಯೆ ರುದ್ರಾಭಿಷೇಕ · ಗಣೇಶ ಚತುರ್ಥಿ · ಶರನ್ನವರಾತ್ರಿ ಮತ್ತು ವಿಜಯದಶಮಿ ದೀಪೋತ್ಸವ · ಕಾರ್ತೀಕ ದೀಪೋತ್ಸವ · ಮಾರ್ಗಶಿರ ರಂಗಪೂಜೆ · ಮಹಾಶಿವರಾತ್ರಿ ಪಲ್ಲಕ್ಕಿ ಉತ್ಸವ · ವಾರ್ಷಿಕ ಯಕ್ಷಗಾನ · ಧನುರ್ಮಾಸ",

    timelineLabel: "ಕಾಲಾನುಕ್ರಮ",
    timelineHeading: "ಐತಿಹಾಸಿಕ ಕಾಲರೇಖೆ",
    timelineIntro: "ಆರಗದ ಪ್ರಾದೇಶಿಕ ಇತಿಹಾಸ ಹಾಗೂ ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ಪ್ರಕಟಿತ ಶಾಸನಗಳ ಪ್ರಮುಖ ದಿನಾಂಕಗಳು.",

    t1Date: "ಕ್ರಿ.ಶ. 8–14ನೇ ಶತಮಾನ",
    t1Sub: "ಆರಂಭಿಕ ಮಲೆನಾಡು ಮತ್ತು ಆರಗ",
    t1Title: "ಸಾಂತರ, ಹೊಯ್ಸಳ ಮತ್ತು ವಿಜಯನಗರ ಆರಗ",
    t1Desc:
      "ತೀರ್ಥಹಳ್ಳಿ–ಆರಗ ಪ್ರದೇಶವು (ಪ್ರಾಚೀನ ಮಧುವಂಕ ನಾಡು ಸಹಿತ) ಸಾಂತರ ಹಾಗೂ ಹೊಯ್ಸಳ ಕಾಲದಿಂದ ಬೆಳೆದು ವಿಜಯನಗರದ ಮಲೆನಾಡು ಪ್ರಾಂತ್ಯದ ರಾಜಧಾನಿಯಾಗಿ (ಆರಗ ರಾಜ್ಯ) ಕರಾವಳಿಯೊಂದಿಗೆ ವ್ಯಾಪಾರ ಸಂಪರ್ಕ ಹೊಂದಿತ್ತು.",

    t2Date: "ಕ್ರಿ.ಶ. 1545",
    t2Sub: "ಸ್ಥಾಪನೆ",
    t2Title: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ಸ್ಥಾಪನೆ",
    t2Desc:
      "ವಿಜಯನಗರದ ಸದಾಶಿವರಾಯ ಹಾಗೂ ಕೆಳದಿ ಸದಾಶಿವ ನಾಯಕನ ಕಾಲದಲ್ಲಿ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾದಪ್ಪಯ್ಯನ ಮೂಲಕ) ಆರಗದ ವಿರೂಪಸಮುದ್ರ (ಈಗ ಹಿರೇಕೆರೆ ಎಂದು ಕರೆಯಲ್ಪಡುತ್ತದೆ) ಕೆರೆಯ ಪೂರ್ವಕ್ಕೆ ಕುಶಾವತಿ ನದಿ ತೀರದಲ್ಲಿ ಅಗ್ರಹಾರ ಹಾಗೂ ಶೈವ–ವೈಷ್ಣವ ದೇವಸ್ಥಾನಗಳನ್ನು ಸ್ಥಾಪಿಸಲಾಯಿತು.",

    t3Date: "ಸು. ಕ್ರಿ.ಶ. 1570–1573",
    t3Sub: "ಪುನರ್‌ವ್ಯವಸ್ಥೆ",
    t3Title: "ಶಿಲಾಶಾಸನಗಳು ಮತ್ತು ‘ಯಜಮಾನ ಸದಾಶಿವಪುರ’ ಬಿರುದು",
    t3Desc:
      "ವೃತ್ತಿಗಳ ಕುರಿತ ಗೊಂದಲದ ನಂತರ (ಸ್ಥಳೀಯ ದಾಖಲೆಗಳು ರಾಮಚಂದ್ರಪುರ ಮಠದ ಘಟನೆಯನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತವೆ; EC VIII Tl. 5 ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾದಪ್ಪಯ್ಯನ ಮಕ್ಕಳಿಂದ ವೃತ್ತಿಗಳ ಮಾರಾಟವನ್ನು ದಾಖಲಿಸುತ್ತದೆ), 1573ರ ಚಂದ್ರಗ್ರಹಣದಂದು ಕೆಳದಿ ರಾಮರಾಜ ನಾಯಕನು ಚಿನ್ನಭಂಡಾರದ ರಾಮಕೃಷ್ಣಪ್ಪಯ್ಯನನ್ನು ಯಜಮಾನನಾಗಿ ನೇಮಿಸಿ ‘ಯಜಮಾನ ಸದಾಶಿವಪುರ’ ಎಂದು ಹೆಸರಿಟ್ಟನು.",

    t4Date: "ಕ್ರಿ.ಶ. 1577",
    t4Sub: "ಶಾಶ್ವತ ಶಾಸನ",
    t4Title: "ಧ್ರುವ ಶಾಸನ, ಸಂಧ್ಯಾಮಂಟಪ ಮತ್ತು ಗ್ರಾಮ ದಾನ",
    t4Desc:
      "ಈಶ್ವರ ಸಂವತ್ಸರದಲ್ಲಿ (1577) ದೇವಸ್ಥಾನ, ಸತ್ರ, ಅಧ್ಯಯನ, ಪುರಾಣ ಹಾಗೂ ಸಂಧ್ಯಾಮಂಟಪಕ್ಕಾಗಿ 40ಕ್ಕೂ ಹೆಚ್ಚು ಗ್ರಾಮಗಳ ಆದಾಯದೊಂದಿಗೆ ಶಾಶ್ವತ ಭೂದಾನ ಶಾಸನವನ್ನು (Tl. 5 ಮತ್ತು Tl. 19 ಹಿಂಬದಿ) ನೀಡಲಾಯಿತು.",

    t5Date: "ಕ್ರಿ.ಶ. 1707",
    t5Sub: "ನಂತರದ ಕೆಳದಿ ಕಾಲ",
    t5Title: "ಕೆಳದಿ ಬಸವಪ್ಪ ನಾಯಕನ ಕಾಲದಲ್ಲಿ ಸಕ್ರಿಯ ಅಗ್ರಹಾರ",
    t5Desc:
      "ಬಸವಪ್ಪ ನಾಯಕನ ತಾಮ್ರಶಾಸನ (Tl. 93) ಮಧುವಂಕ ನಾಡು ಸೀಮೆಯ ದಪ್ಪಡಮಾಗಿ ಗ್ರಾಮದ ಭೂಮಿಯನ್ನು ‘ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ಉತ್ತಾರ’ ಎಂದು ಉಲ್ಲೇಖಿಸುತ್ತದೆ — ಸ್ಥಾಪನೆಯ 160 ವರ್ಷಗಳ ನಂತರವೂ ಅಗ್ರಹಾರ ಸಕ್ರಿಯವಾಗಿದ್ದುದಕ್ಕೆ ಸಾಕ್ಷಿ.",

    t6Date: "ಕ್ರಿ.ಶ. 2017",
    t6Sub: "ಪುನರ್‌ಪ್ರತಿಷ್ಠಾಪನೆ",
    t6Title: "ಅಷ್ಟಬಂಧ ಪುನರ್‌ಪ್ರತಿಷ್ಠಾಪನೆ ಮತ್ತು ಬ್ರಹ್ಮಕಲಶಾಭಿಷೇಕ",
    t6Desc:
      "ವಂಶಸ್ಥರು, ಗ್ರಾಮಸ್ಥರು, ಅರ್ಚಕರು ಮತ್ತು ಭಕ್ತರ ಸಹಕಾರದೊಂದಿಗೆ ಶ್ರೀ ಸಾಂಬಸದಾಶಿವ, ಶ್ರೀ ದುರ್ಗಾಪರಮೇಶ್ವರಿ, ಶ್ರೀ ಷಣ್ಮುಖ ಮತ್ತು ನಾಗ ದೇವರಿಗೆ ಅಷ್ಟಬಂಧ ಸಂಯೋಜನ ಪೂರ್ವಕ ಪುನರ್‌ಪ್ರತಿಷ್ಠಾಪನೆ ಹಾಗೂ ಬ್ರಹ್ಮಕಲಶಾಭಿಷೇಕ ನೆರವೇರಿಸಲಾಯಿತು.",

    t7Date: "ಇಂದಿನ ದಿನಗಳಲ್ಲಿ",
    t7Sub: "ಜೀವಂತ ಪರಂಪರೆ",
    t7Title: "ಪುನರುಜ್ಜೀವನ, ನಿತ್ಯ ಪೂಜೆ ಮತ್ತು ವಾರ್ಷಿಕ ಉತ್ಸವಗಳು",
    t7Desc:
      "ವಲಸೆಯ ನಂತರ ಹಳೆಯ ಮನೆಗಳ ಅವಶೇಷಗಳು ಇತಿಹಾಸವನ್ನು ನೆನಪಿಸುತ್ತಿದ್ದರೂ, ವಂಶಸ್ಥರು, ಗ್ರಾಮಸ್ಥರು, ಅರ್ಚಕರು ಮತ್ತು ಭಕ್ತರ ಸಹಕಾರದಿಂದ ದೇವಸ್ಥಾನಗಳ ನಿರ್ವಹಣೆ, ನಿತ್ಯ ಪೂಜೆ, ಶ್ರಾವಣ ಮತ್ತು ಕಾರ್ತೀಕ ರುದ್ರಾಭಿಷೇಕ, ಶರನ್ನವರಾತ್ರಿ, ಮಹಾಶಿವರಾತ್ರಿ ಪಲ್ಲಕ್ಕಿ ಉತ್ಸವ ಹಾಗೂ ವಾರ್ಷಿಕ ಯಕ್ಷಗಾನ ನಡೆಯುತ್ತಿವೆ.",

    tlBtnTl5: "Tl. 5 ತಾಮ್ರಶಾಸನ ನೋಡಿ →",
    tlBtnTl18: "Tl. 18 ಶಿಲಾಶಾಸನ ನೋಡಿ →",
    tlBtnTl19: "Tl. 19 ಶಿಲಾಶಾಸನ ನೋಡಿ →",
    tlBtnTl93: "Tl. 93 ತಾಮ್ರಶಾಸನ ನೋಡಿ →",
    btnReadShasana: "ಪೂರ್ಣ ಶಾಸನ ಓದಿ →",

    insLabel: "ಶಾಸನಶಾಸ್ತ್ರ · Epigraphia Carnatica Vol. VIII",
    insHeading: "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ಶಾಸನಗಳು ಮತ್ತು ಅರ್ಥ",
    insIntro:
      "ಬಿ. ಲೂಯಿಸ್ ರೈಸ್ ಅವರ ಎಪಿಗ್ರಾಫಿಯಾ ಕರ್ನಾಟಿಕಾ ಸಂಪುಟ 8ರಲ್ಲಿ (ತೀರ್ಥಹಳ್ಳಿ ತಾಲೂಕು, 1904) ಪ್ರಕಟವಾಗಿರುವ ನಾಲ್ಕು ಶಾಸನಗಳು ಈ ಅಗ್ರಹಾರದ ಸ್ಥಾಪನೆ, ಯಜಮಾನತ್ವ ಮತ್ತು ದಾನಗಳನ್ನು ನೇರವಾಗಿ ದಾಖಲಿಸುತ್ತವೆ.",

    sh1Date: "1573 ಮತ್ತು 1577",
    sh1Meta: "ತಾಮ್ರಶಾಸನ · ನಾಗರಿ ಲಿಪಿ · ತೀರ್ಥಹಳ್ಳಿ (ಚಿನ್ನಭಂಡಾರದ ಶಾಮರಾವ್ ಅವರ ಬಳಿ)",
    sh1Body:
      "ಅಗ್ರಹಾರದ ಪ್ರಮುಖ ಶಾಸನ. ಕೆಳದಿ ಸದಾಶಿವರಾಯ ನಾಯಕನ ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾದಪ್ಪಯ್ಯನು ಆರಗದ ವಿರೂಪಸಮುದ್ರ (ಈಗ ಹಿರೇಕೆರೆ ಎಂದು ಕರೆಯಲ್ಪಡುತ್ತದೆ) ಕೆರೆಯ ಪೂರ್ವಕ್ಕೆ ಕುಶಾವತಿ ನದಿ ತೀರದಲ್ಲಿ ‘ಸದಾಶಿವಪುರ’ ಅಗ್ರಹಾರವನ್ನು ಸ್ಥಾಪಿಸಿ, ಅರುವತ್ತು ಅಗ್ರಹಾರಗಳ ಮಹಾಜನಗಳಿಂದ ಭೂಮಿಯನ್ನು ಖರೀದಿಸಿ ಶೈವ–ವೈಷ್ಣವ ದೇವಸ್ಥಾನಗಳನ್ನು ನಿರ್ಮಿಸಿದನೆಂದು ದಾಖಲಿಸುತ್ತದೆ. 1573ರಲ್ಲಿ (ಶಕ 1495, ಶ್ರೀಮುಖ, ಮಾರ್ಗಶಿರ ಶುದ್ಧ 15, ಚಂದ್ರಗ್ರಹಣ) ರಾಮರಾಜ ನಾಯಕನು ಚಿನ್ನಭಂಡಾರದ ನಾರಾಯಣಪ್ಪಯ್ಯನ ಮಗ ರಾಮಕೃಷ್ಣಪ್ಪಯ್ಯನನ್ನು ಯಜಮಾನನನ್ನಾಗಿ ನೇಮಿಸಿ ‘ಯಜಮಾನ ಸದಾಶಿವಪುರ’ ಎಂದು ಹೆಸರಿಟ್ಟನು. 1577ರಲ್ಲಿ (ಈಶ್ವರ, ಶ್ರಾವಣ ಶುದ್ಧ 15) ಶಾಶ್ವತ ಧ್ರುವ ಶಾಸನವನ್ನು ನೀಡಲಾಯಿತು.",
    sh1Quote:
      "“...ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾದಪ್ಪಯ್ಯನು ಆರಗದ ವಿರೂಪಸಮುದ್ರದ ಕೆರೆಯಿಂದ ಮೂಡಲಾಗಿ ಕುಶಾವತಿ ನದಿ ತೀರದಲ್ಲಿ ಸದಾಶಿವರಾಯ ನಾಯಕರ ಹೆಸರಲ್ಲಿ ಸದಾಶಿವಪುರವೆಂದು ಅಗ್ರಹಾರವನ್ನು ಮಾಡಿ...”",
    sh1Sign: "ಸಹಿ: ಶ್ರೀ-ಸದಾಶಿವ",

    sh2Date: "ಸು. 1570",
    sh2Meta: "ಶಿಲಾಶಾಸನ · ನಾಗರಿ ಲಿಪಿ · ಅಗಳಬಾಗಿಲು, ಸದಾಶಿವ ದೇವಸ್ಥಾನದ ಎದುರು",
    sh2Body:
      "ಎರಡೂ ಬದಿಗಳು ಬಹಳಷ್ಟು ಸವೆದುಹೋಗಿದ್ದರೂ, ಉಳಿದಿರುವ ಸಾಲುಗಳು ‘ಮೊದಲ ಕಲ್ಲಿನ’ ಉಲ್ಲೇಖ ಮಾಡುತ್ತಾ, ಕೈ ನಾಯಕನು ಆರಗ–ಗುತ್ತಿ ಸೀಮೆಯ ಅಗ್ರಹಾರಗಳಿಗೆ 415 ವರಹ ಆದಾಯದ ಭೂಮಿಯನ್ನು (96 ಖಂಡುಗ ಭತ್ತ ಸಹಿತ) ದಾನ ನೀಡಿದನೆಂದು ಹೇಳುತ್ತವೆ. ಕುಶಾವತಿ ತೀರದ ಸದಾಶಿವಪುರದ ಯಜಮಾನರು ಮತ್ತು ಮಹಾಜನರು ದೇವಸ್ಥಾನ, ಗ್ರಾಮ ಧರ್ಮ ಹಾಗೂ ಜೀರ್ಣೋದ್ಧಾರಕ್ಕಾಗಿ ಭೂಮಿಯನ್ನು ನೀಡಿದರು.",
    sh2Quote:
      "“...ಆರಗದ ಕುಶಾವತಿ ತೀರದ ಸದಾಶಿವಪುರದ ಯಜಮಾನರು... ದೇವಸ್ಥಾನ ಮುಂತಾದ ಗ್ರಾಮ ಧರ್ಮಗಳಿಗೆ... ಜೀರ್ಣೋದ್ಧಾರ ಪುರಸ್ಸರವಾದ ಭೂದಾನ...”",
    sh2Sign: "ಸ್ಥಳ: ಸದಾಶಿವ ದೇವಸ್ಥಾನದ ಪ್ರಾಂಗಣ",

    sh3Date: "1573 ಮತ್ತು 1577",
    sh3Meta: "ಎರಡು ಬದಿಯ ಶಿಲಾಶಾಸನ · ಅಗಳಬಾಗಿಲು ಸದಾಶಿವ ದೇವಸ್ಥಾನದ ಎದುರು",
    sh3Body:
      "Tl. 5 ಶಾಸನದ ಕಲ್ಲಿನ ಸಾರಾಂಶ. ಮುಂಭಾಗದಲ್ಲಿ (ಶಕ 1495, ಶ್ರೀಮುಖ, ಶ್ರಾವಣ ಶುದ್ಧ 15, ಭಾನುವಾರ — 1573) ಸದಾಶಿವರಾಯ ಮತ್ತು ರಾಮರಾಜ ನಾಯಕನ ಹೆಸರು, ಚಂದ್ರಗ್ರಹಣದಂದು ಈಶ್ವರಾರ್ಪಿತ ಭೂದಾನ ಹಾಗೂ ರಾಮಕೃಷ್ಣಪ್ಪಯ್ಯನಿಗೆ ಯಜಮಾನತ್ವ ನೀಡಿದ್ದನ್ನು ದಾಖಲಿಸುತ್ತದೆ. ಹಿಂಬದಿಯಲ್ಲಿ (ಈಶ್ವರ — 1577) ದೇವಸ್ಥಾನ, ಸತ್ರ, ಪುರಾಣ ಮತ್ತು ವೃತ್ತಿವಂತರಿಗೆ ಶಾಶ್ವತ ಭೂಮಿಯ ನವೀಕರಣವಿದೆ.",
    sh3Quote:
      "“...ಸೋಮೋಪರಾಗ ಪುಣ್ಯಕಾಲದಲ್ಲಿ ಈಶ್ವರಾರ್ಪಿತವಾಗಿ ಕೊಟ್ಟು... ಯಜಮಾನತ್ವವನ್ನು ರಾಮಕೃಷ್ಣಪ್ಪಯ್ಯಗಳಿಗೆ ದಾನಧಾರಾಪೂರ್ವಕವಾಗಿ ಕೊಟ್ಟು...”",
    sh3Sign: "ಗಮನಿಸಿ: ಹಿಂಬದಿಯಲ್ಲಿ 1577ರ ನವೀಕರಣ ಇದೆ",

    sh4Date: "1707",
    sh4Meta: "ತಾಮ್ರಶಾಸನ · ಶಕ 1630 (ಸರ್ವಜಿತ್, ಮಾರ್ಗಶಿರ ಶುದ್ಧ 10) · ಕೆಳದಿ ಬಸವಪ್ಪ ನಾಯಕ",
    sh4Body:
      "ಕಳಿಲೆ ಗುರು ಮಲ್ಲಿಕಾರ್ಜುನ ದೇವರಿಗೆ 6 ವರಹ ಕಾಣಿಕೆ ಸ್ವೀಕರಿಸಿ ನೀಡಲಾದ ತಾಮ್ರಶಾಸನ. ಮಧುವಂಕ ನಾಡು ಸೀಮೆಯ ದಪ್ಪಡಮಾಗಿ ಗ್ರಾಮದಲ್ಲಿ (5½ ವರಹ, ಲಿಂಗಮುದ್ರೆ ಕಲ್ಲಿನೊಂದಿಗೆ) ನೀಡಿದ ಭೂಮಿಯನ್ನು ‘ಸದಾಶಿವಪುರದ ಅಗ್ರಹಾರಕ್ಕೆ ಉತ್ತಾರವಾದ’ ಸ್ವತ್ತೆಂದು ಉಲ್ಲೇಖಿಸುತ್ತದೆ — 1545ರ ನಂತರ 160ಕ್ಕೂ ಹೆಚ್ಚು ವರ್ಷಗಳಾದರೂ ಅಗ್ರಹಾರ ಅಸ್ತಿತ್ವದಲ್ಲಿದ್ದುದಕ್ಕೆ ಪ್ರಬಲ ಸಾಕ್ಷಿ.",
    sh4Quote:
      "“...ಸದಾಶಿವಪುರದ ಅಗ್ರಹಾರಕ್ಕೆ ಉತ್ತಾರವಾದ ಮಧುವಂಕ ನಾಡ ಸೀಮೆ ದಪ್ಪಡಮಾಗಿ ಗ್ರಾಮ 1ಕ್ಕೆ ಐದುವರೆ ವರಹ...”",
    sh4Sign: "ಸಹಿ: ಶ್ರೀ-ಸದಾಶಿವ",
    shSourceLink: "EC Vol. VIII ಪಠ್ಯ ↗",

    drawerTitle: "1573 / 1577ರ ಶಾಸನದಲ್ಲಿ ಉಲ್ಲೇಖಿತ ದಾನ ಗ್ರಾಮಗಳು (42 ಹೆಸರುಗಳು)",
    drawerIntro:
      "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ದೇವಸ್ಥಾನಗಳು, ವೇದಾಧ್ಯಯನ, ಔತಣ ಹಾಗೂ ಕುಟುಂಬಗಳ ನಿರ್ವಹಣೆಗಾಗಿ ಈ ಗ್ರಾಮಗಳ ಆದಾಯ ಮತ್ತು ತೋಟದ ಉತ್ಪನ್ನಗಳನ್ನು ನಿಯೋಜಿಸಲಾಗಿತ್ತು:",

    v1: "ಹಲವುಸಾಲೆ",
    v2: "ನೇರ್ಲಕೊಪ್ಪ",
    v3: "ಬಸ್ತಿಕೊಪ್ಪ",
    v4: "ಮುಕ್ತಿಹರಿಹರಪುರ",
    v5: "ಕೂಡಣ ಚಟಗೇರಿ",
    v6: "ಸಾಲೂರು ಹೋಬಳಿಯ ಮಾಧವಪುರ",
    v7: "ಪದ್ಮಲಾಪುರ",
    v8: "ನಿಜಗೂರು ಅಗ್ರಹಾರ",
    v9: "ದರಳಗೋಡು",
    v10: "ಬೆಡನಬಯಲು",
    v11: "ತಾರಗೊಳ್ಳಿ",
    v12: "ಯೋಗಿಮಳಲಿ",
    v13: "ಮುತ್ತಿಕೊಪ್ಪ ಹಾರುವಬಳ್ಳಿ",
    v14: "ಸೂಲದಮಕ್ಕಿ",
    v15: "ಮಳಲಿ",
    v16: "ಕೋಟೆಹಳ್ಳಿ",
    v17: "ಮಾವಿನಕೊಡಗಿ",
    v18: "ಬಾವಿಕೈಯ",
    v19: "ಅಳ್ಳಲಾಪುರ",
    v20: "ಕೌದವಳ್ಳಿ",
    v21: "ಆರಳಸುರಳಿ",
    v22: "ಹೊನ್ನೆಕೊಪ್ಪ ಸೂಲದಮಕ್ಕಿ",
    v23: "ಗುಂಡಿಗನ ಗದ್ದೆ",
    v24: "ಕನ್ನಂಗಿ",
    v25: "ನಾರುಗವಳ್ಳಿ ಅಗ್ರಹಾರ",
    v26: "ಮಂಗುಲದ ಅಗ್ರಹಾರ",
    v27: "ಹುಲುಕೋಡು ಅಗ್ರಹಾರ",
    v28: "ಅಕಲಾಪುರ",
    v29: "ವಿರೂಪಾಪುರ",
    v30: "ಹುತ್ತದಹಳ್ಳಿ",
    v31: "ಕಮ್ಮುಚ್ಚಿ",
    v32: "ಕುಂಬಾರಗೇರಿ",
    v33: "ಕಟ್ಟೆಕೊಪ್ಪ",
    v34: "ಕೊಡವೀಸ",
    v35: "ಕುದುರೆಗೋಡು",
    v36: "ಬಿಳುವೆ",
    v37: "ಹರಿಹರಪುರ",
    v38: "ಮಕ್ಕಿಕೊಪ್ಪ",
    v39: "ಕೂಳಹಳ್ಳಿ",
    v40: "ಮತ್ತೂರು ಸೀಮೆ ಮುಂಡವಳ್ಳಿ",
    v41: "ಹೊನ್ನೆಕೊಪ್ಪ",
    v42: "ಬಾಳಗೋಡು",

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
      "ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರದ ಪ್ರಕಟಿತ ಶಾಸನಗಳನ್ನು ಒಳಗೊಂಡಿದೆ: <code>Tl. 5</code>, <code>Tl. 18</code>, <code>Tl. 19</code> ಮತ್ತು <code>Tl. 93</code>.",
    s1Tip:
      "ಒಳಗೆ ಹುಡುಕಿ: <code>Sadasivapura</code>, <code>Agalabagalu</code>, <code>Kusavati</code>, <code>Ramakrishnappayya</code>",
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

    notesLabel: "ಬೆಳವಣಿಗೆ",
    placesTitle: "ಮುಂದಿನ ಸ್ಥಳಗಳು",
    placesIntro: "ಮುಂದೆ ಸೇರಿಸಲಿರುವ ಸುತ್ತಮುತ್ತಲಿನ ಮಲೆನಾಡು ಪರಂಪರೆ ಸ್ಥಳಗಳು:",
    pl1: "ಆರಗ",
    pl2: "ಕೇಶವಪುರ / ಕ್ಷೇಮಪುರ",
    pl3: "ಕವಲೇದುರ್ಗ ಕೋಟೆ",
    pl4: "ಅಂಬುತೀರ್ಥ",
    pl5: "ಕಪ್ಪಗೋಡು ದೇವಸ್ಥಾನ / ಕಲ್ಲು ದೇವಸ್ಥಾನ (ದವಣೆಬೈಲು)",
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
    if (currentLang === "kn") {
      document.documentElement.setAttribute("translate", "no");
      document.documentElement.classList.add("notranslate");
    } else {
      document.documentElement.removeAttribute("translate");
      document.documentElement.classList.remove("notranslate");
    }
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

  let initialLang = "en";
  try {
    const saved = localStorage.getItem("sa_lang");
    if (saved === "kn" || saved === "en") initialLang = saved;
  } catch (_err) {
    // Ignore storage restrictions
  }
  setLanguage(initialLang);
})();
