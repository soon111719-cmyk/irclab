/* ==========================================================================
   IRC Lab website content
   이 파일 하나만 고치면 사이트 전체 내용이 바뀝니다.
   - 문자열은 큰따옴표("...") 안에 쓰고, 항목 끝에는 쉼표(,)를 붙여 주세요.
   - check: true 가 붙은 항목은 원문 확인이 필요한 항목입니다.
     확인이 끝나면 check 를 지우고, meta.showReviewTags 를 false 로 바꾸세요.
   ========================================================================== */
window.LAB = {
  meta: {
    nameShort: "IRC Lab",
    nameEn: "Intelligent Robot Control Lab",
    nameKo: "지능형 로봇 제어 연구실",
    univEn: "Kookmin University",
    univKo: "국민대학교",
    deptEn: "Department of Mechanical Engineering",
    email: "changwan@kookmin.ac.kr",
    phone: "02-910-4675",
    phoneIntl: "+82-2-910-4675",
    office: "Rm. 328, Engineering Building",
    addressEn: "Rm. 328, Engineering Building, Kookmin University, 77 Jeongneung-ro, Seongbuk-gu, Seoul 02707, Republic of Korea",
    addressKo: "(02707) 서울특별시 성북구 정릉로 77 국민대학교 공학관 328호",
    rooms: [   // Contact 페이지의 연구실·실험실 위치
      { ko: "교수연구실", en: "Professor’s Office", place: "국민대학교 공학관 328호" },
      { ko: "학생연구실", en: "Student Office", place: "국민대학교 공학관 304호" },
      { ko: "실험실", en: "Experimental Lab", place: "국민대학교 공학관 310호" }
    ],
    lat: 37.611752,
    lng: 126.993911,
    embedMap: false,          // 배포 후 true 로 바꾸면 Contact 페이지에 구글 지도가 표시됩니다
    showReviewTags: false,    // true 로 바꾸면 "확인 필요" 표시가 보입니다
    newsPerPage: 10,          // News 한 페이지에 보일 소식 수
    campusPhoto: { src: "assets/img/contact/kookmin-campus.jpg", caption: "국민대학교 캠퍼스", pos: "50% 52%" },   // Contact 페이지 사진 (지우면 사진 없이 표시)
    links: {
      univ: "https://www.kookmin.ac.kr/",
      youtube: "https://www.youtube.com/channel/UCiHJsom72LHaCY4tyUuJLcA",
      scholar: "https://scholar.google.com/citations?user=TuFzbSEAAAAJ",
      orcid: "https://orcid.org/0000-0001-9504-9963",
      cv: "assets/files/chang-wan-ha-cv-20261220.pdf",
      recruit: "https://forms.gle/raAE3u3mkbicoYn86",
      oldSite: "https://sites.google.com/kookmin.ac.kr/irclab/"
    }
  },

  /* ---------------- Home: 배경 이미지 슬라이드 ----------------
     사진을 assets/img/hero/ 에 넣고 src 를 바꾸세요. 가로 1800px 이상의 와이드 이미지를 권장합니다.
     글자가 왼쪽에 올라가므로 왼쪽이 비어 있고 주제가 오른쪽에 있는 사진이 잘 어울립니다.
     pos: 휴대폰처럼 좁은 화면에서 보여 줄 위치(가로% 세로%), area: 캡션을 누르면 이동할 연구분야 id. */
  hero: {
    interval: 6500,
    slides: [
      { src: "assets/img/hero/wafer-robot.jpg", caption: "Wafer-transfer robot motion control", area: "motion", pos: "68% 50%" },
      { src: "assets/img/hero/maglev-coil.jpg", caption: "Levitation electromagnets and air-gap control", area: "maglev", pos: "70% 50%" },
      { src: "assets/img/hero/autonomous-lab.jpg", caption: "Robotic skin and manipulation for autonomous labs", area: "intelligent", pos: "72% 50%" },
      { src: "assets/img/hero/input-shaping.jpg", caption: "Input shaping that stops residual vibration", area: "motion", pos: "50% 50%" },
      { src: "assets/img/hero/maglev-transfer.jpg", caption: "Maglev transfer for semiconductor manufacturing", area: "maglev", pos: "66% 50%" },
      { src: "assets/img/hero/lab-robot.jpg", caption: "Manipulation for self-driving laboratories", area: "intelligent", pos: "62% 50%" },
      { src: "assets/img/hero/overhead-transport.jpg", caption: "Overhead transport for semiconductor fabs", area: "maglev", pos: "72% 50%" }
    ]
  },

  /* ---------------- Research ----------------
     photos: Research 페이지 각 분야에 보이는 사진 (누르면 크게 보기). pos 는 사진에서 보여 줄 위치 */
  research: [
    {
      id: "motion",
      clip: { src: "assets/img/research/input-shaping.jpg", video: "assets/video/input-shaping.mp4", caption: "Unshaped vs. input-shaped motion" },
      title: "Motion Control",
      ko: "모션 제어 · 입력성형",
      summary: "Input shaping and optimized motion profiles that let machines move fast and stop without residual vibration.",
      text: "Precision machines, robots and semiconductor equipment have to move fast and stop exactly. Every flexible mode they excite costs settling time. We design input shapers and motion profiles that cancel those modes, stay robust to modelling errors and keep travel time short.",
      points: [
        "Robust and extra-insensitive input shapers, impulse-time perturbation",
        "Optimized S-curve, polynomial and time-shifted sine motion profiles",
        "Negative and reinforcement-learning-based input shaper design",
        "Transient and residual vibration suppression for lightly damped systems"
      ],
      tags: ["Input shaping", "Motion profile", "Vibration"],
      photos: [
        { src: "assets/img/hero/input-shaping.jpg", caption: "Input-shaping test bench: a cart carrying a flexible rod", pos: "50% 45%" },
        { src: "assets/img/research/wafer-robot-still.jpg", caption: "Wafer-transfer robot", pos: "72% 55%" }
      ]
    },
    {
      id: "maglev",
      clip: { src: "assets/img/research/maglev-coil.jpg", video: "assets/video/maglev-coil.mp4", caption: "Levitation electromagnets holding the air gap" },
      title: "Magnetic Levitation",
      ko: "자기부상 이송 시스템",
      summary: "Contact-free maglev transport for semiconductor and display equipment and for maglev trains: precise, clean and fast.",
      text: "Magnetic levitation removes mechanical contact, and with it friction, wear and particles. We build maglev transport for semiconductor and display manufacturing and for maglev trains, with levitation, guidance and air-gap control that holds its precision under disturbances.",
      points: [
        "Maglev wafer-handling robots and OLED transport systems in vacuum",
        "Levitation, roll/pitch and guidance control; air-gap stabilization",
        "Ropeless elevators for vertical wafer transport",
        "Maglev trains: electromagnetic coupling, linear induction motors, bogie dynamics"
      ],
      tags: ["Maglev", "Semiconductor", "Air-gap control"],
      photos: [
        { src: "assets/img/hero/maglev-transfer.jpg", caption: "Maglev transfer system", pos: "66% 50%" },
        { src: "assets/img/hero/maglev-coil.jpg", caption: "Levitation electromagnets and gap sensors", pos: "72% 50%" },
        { src: "assets/img/hero/overhead-transport.jpg", caption: "Overhead transport", pos: "72% 50%" }
      ]
    },
    {
      id: "intelligent",
      clip: { src: "assets/img/research/lab-robot.jpg", video: "assets/video/lab-robot.mp4", caption: "Robot arm moving a beaker between stations" },
      title: "Intelligent Mechanical Systems",
      ko: "AI · 센서 융합 지능형 기계",
      summary: "Dynamics-, robotics- and control-based machines that bring AI and sensor fusion into the loop.",
      text: "We bring AI and sensor fusion into dynamics-based mechanical systems: learning-based control and condition monitoring, perception for robots, and manipulation for automated laboratories and logistics.",
      points: [
        "AI-based condition monitoring and prediction with IoT sensors",
        "Robotic functional skin and super-sensing (ERC)",
        "Manipulator control for self-driving laboratories",
        "3D shape reconstruction from a single camera"
      ],
      tags: ["AI", "Sensor fusion", "Robotics"],
      photos: [
        { src: "assets/img/research/camera-gantry.jpg", video: "assets/video/camera-gantry.mp4", caption: "3D shape reconstruction from a single camera", pos: "50% 50%" },
        { src: "assets/img/research/robot-skin.jpg", video: "assets/video/robot-skin.mp4", caption: "Robotic skin for autonomous labs", pos: "60% 50%" },
        { src: "assets/img/hero/lab-robot.jpg", caption: "Manipulator for a self-driving laboratory", pos: "55% 50%" }
      ]
    }
  ],

  featured: {
    title: "Next-generation transport systems: maglev and motion control",
    text: "We develop semiconductor and display manufacturing robots that are fast, accurate and clean, by combining magnetic levitation with motion control.",
    points: [
      ["Magnetic levitation", "Non-contact, ultra-precise transport."],
      ["Motion control", "High-speed operation and vibration suppression at the same time."],
      ["Robust control", "Precision kept under external disturbances and changing system characteristics."]
    ]
  },

  /* ---------------- People ---------------- */
  /* photo: 사진 파일 경로. 비워 두면 이름 첫 글자가 대신 표시됩니다.
     예) photo: "assets/img/people/chang-wan-ha.jpg"  (세로 4:5 비율 권장) */
  pi: {
    nameEn: "Chang-Wan Ha",
    nameKo: "하창완",
    photo: "assets/img/people/chang-wan-ha.jpg",
    title: "Assistant Professor",
    degree: "Ph.D.",
    affil: "Department of Mechanical Engineering, Kookmin University",
    email: "changwan@kookmin.ac.kr",
    phone: "02-910-4675",
    office: "Rm. 328, Engineering Building",
    interests: ["Motion control", "Input shaping", "Magnetic levitation", "Mechatronics", "AI-based control"],
    /* bio: 홈 화면 '지도교수' 칸에 보이는 짧은 소개 */
    bio: "Before joining Kookmin University in 2025, he spent over ten years as a senior researcher in the Department of AI Machinery at the Korea Institute of Machinery & Materials (KIMM), and taught at the UST-KIMM School. He received his Ph.D. and M.S. in mechanical engineering from KAIST.",
    /* about: People 페이지 소개 칸. lead 는 굵은 첫 줄, text 는 문단 목록 */
    about: {
      lead: "Prof. Chang-Wan Ha",
      text: [
        "Chang-Wan Ha is an Assistant Professor in the Department of Mechanical Engineering at Kookmin University.",
        "His research focuses on intelligent mechanical and robotic systems based on dynamics, robotics, and control engineering, with particular emphasis on high-performance motion control, input shaping, and motion profile optimization. He also has extensive R&D experience in magnetic levitation transport systems for semiconductor manufacturing.",
        "His research aims to bridge theory and practice through advanced control strategies and experimental validation, enabling high-speed, high-precision, and low-vibration operation of mechanical and robotic systems."
      ]
    },
    career: [
      ["2027.03 –", "Associate Professor", "Dept. of Mechanical Engineering, Kookmin University"],
      ["2025.03 – 2027.02", "Assistant Professor", "Dept. of Mechanical Engineering, Kookmin University"],
      ["2023.09 – 2025.02", "Associate Professor", "UST-KIMM School"],
      ["2014.07 – 2025.02", "Senior Researcher", "Dept. of AI Machinery, Korea Institute of Machinery & Materials (KIMM)"],
      ["2014.03 – 2014.07", "Postdoctoral Researcher", "Dept. of Mechanical Engineering, KAIST"]
    ],
    education: [
      ["2010.02 – 2014.02", "Ph.D.", "Mechanical Engineering, KAIST"],
      ["2008.02 – 2010.01", "M.S.", "Mechanical Engineering, KAIST"],
      ["2004.03 – 2008.02", "B.S.", "Mechanical Engineering, Handong Global University"]
    ],
    /* activities, awards: [기간 또는 연도, 영문, 한글 설명]. 한글 설명은 작은 글씨로 아랫줄에 표시되고, 비워도 됩니다. */
    activities: [
      ["2026 – present", "Board Member, Korean Society of Mechanical Engineers (KSME)", "대한기계학회 학술이사"],
      ["2024.07 – present", "Council Member, KSME", "대한기계학회 평의원"],
      ["2015 – present", "Director, Dynamics, Control, and Robotics Division, KSME", "대한기계학회 동역학·제어·로봇 부문 총무이사"],
      ["2026 – present", "Director, Education Division, KSME", "대한기계학회 교육부문 편집이사"],
      ["2026.07 – present", "Associate Editor, Journal of Mechanical Science and Technology (JMST)", "JMST 부편집인"],
      ["2026 – present", "Board Member, Seonin Scholarship Foundation", "선인장학재단 등기이사"],
      ["2026 – present", "Faculty Advisor, KRONE, Kookmin University", "국민대 자작항공동아리 KRONE 지도교수"]
    ],
    awards: [
      ["2026", "Outstanding Teaching Award, College of Engineering, Kookmin University", "국민대학교 공과대학 교육부문 우수교수상"],
      ["2026", "Rising Star Award, Dynamics, Control, and Robotics Division, KSME", "대한기계학회 동역학·제어·로봇 신진 학술상"],
      ["2026", "Award, KSME–SEMES Open Innovation Challenge", "KSME-SEMES 오픈이노베이션 챌린지 장려상"],
      ["2024", "Award, Defense Rapid Acquisition Technology Research Institute (DRATRI)", "국방신속획득기술연구원 공로상"],
      ["2024", "Outstanding Teaching Award, University of Science & Technology (UST)", "UST 우수강의상"],
      ["2024", "Award, Korea Institute of Machinery & Materials (KIMM)", "KIMM 기관발전공로상"],
      ["2023", "Award, Korean Intellectual Property Office (KIPO)", "산학연 협력유공자 포상 (특허청장상)"],
      ["2023 / 2022 / 2020", "Intellectual Property Award, KIMM", "KIMM 지식재산권상"],
      ["2022 / 2021 / 2018", "Outstanding Achievement Award, KIMM", "KIMM 성과우수상"],
      ["2021", "Top 100 National R&D Achievements, Ministry of Science and ICT (MSIT)", "국가연구개발 우수성과 100선 (과기부 장관상)"],
      ["2019", "Young Researcher Award, KIMM", "KIMM 젊은연구자상"],
      ["2019", "Best Paper Award, KSME", "KSME 최우수논문상"],
      ["2019 / 2016", "Excellent Paper Award, KSME", "KSME 우수논문상"],
      ["2018", "Chairman’s Commendation, National Research Council of Science & Technology (NST)", "국가과학기술연구회 이사장 포상"],
      ["2017 – 2021", "Listed in Marquis Who’s Who in the World", ""],
      ["2017", "Albert Nelson Marquis Lifetime Achievement Award, Marquis Who’s Who", ""],
      ["2015", "Young Researcher Award, Division of Dynamics and Control, KSME", "KSME 동역학 및 제어 부문 젊은연구자상"],
      ["2014", "Excellent Paper Award, Korean Society of Manufacturing Technology Engineers (KSMTE)", "KSMTE 우수논문상"],
      ["2010", "Excellent Paper Award, Dept. of Mechanical Engineering, KAIST", "KAIST 기계공학과 우수논문상"],
      ["2010", "Excellent Research Award, Dept. of Mechanical Engineering, KAIST", "KAIST 기계공학과 우수연구상"],
      ["2008", "Chairman’s Commendation, Handong Global University", "한동대학교 이사장상 표창"],
      ["2004", "Commendation, Member of the National Assembly", "정의화 국회의원 표창"]
    ]
  },

  /* group 이름이 같은 사람끼리 묶여서 표시됩니다. 적힌 순서대로 나옵니다.
     photo: 세로 4:5 얼굴 사진, 600×750 권장 (예: "assets/img/people/jongseok-an.jpg"), 비워 두면 이름 첫 글자
     check: true → 영문 이름 등 확인이 필요한 사람 (showReviewTags 가 true 일 때 "확인 필요" 표시) */
  members: [
    { group: "M.S. Students", nameEn: "Jongseok An", nameKo: "안종석", photo: "assets/img/people/jongseok-an.jpg", role: "M.S. Student", since: "2026.03",
      email: "whdtjr1031@kookmin.ac.kr", topic: "Precision Motion Trajectory Planning for Transient and Residual Vibration Suppression" },
    { group: "M.S. Students", nameEn: "Dohun No", nameKo: "노도훈", photo: "assets/img/people/dohun-no.jpg", role: "M.S. Student", since: "2026.03",
      email: "wonick08@kookmin.ac.kr", topic: "Negative Input Shaper Design and Motion Control of SCARA-Type Robots" },
    { group: "M.S. Students", nameEn: "Yulri Lee", nameKo: "이율리", photo: "assets/img/people/yulri-lee.jpg", role: "M.S. Student", since: "2026.09",
      email: "yulri1007@kookmin.ac.kr", topic: "Self-driving lab, manipulator control" },
    { group: "M.S. Students", nameEn: "Jungwook Choi", nameKo: "최정욱", photo: "assets/img/people/jungwook-choi.jpg", role: "M.S. Student", since: "2027.03",
      email: "soon111719@kookmin.ac.kr", topic: "Reinforcement-Learning-Based Vibration Suppression for EV Drivetrains and Closed-Form Impulse-Train Design for Input-Shaper Limits" },
    { group: "Undergraduate Researchers", nameEn: "Byeonguk Oh", nameKo: "오병욱", photo: "assets/img/people/byeonguk-oh.jpg", role: "Undergraduate Researcher", since: "",
      email: "byeonguk417@kookmin.ac.kr", topic: "" },
    { group: "Undergraduate Researchers", nameEn: "Yumin Park", nameKo: "박유민", photo: "assets/img/people/yumin-park.jpg", role: "Undergraduate Researcher", since: "",
      email: "rharlfdl@kookmin.ac.kr", topic: "" }
  ],

  /* Past members: 이름과 근무 기간만 적습니다. 끝난 연도별로 묶여 최근 순으로 표시됩니다.
     예) { nameEn: "Gildong Hong", nameKo: "홍길동", period: "2025.03 – 2027.02" } */
  past: [
    { nameEn: "Younggwang Song", nameKo: "송영광", period: "2026.05 – 2026.08" },
    { nameEn: "Hyunjun Cho", nameKo: "조현준", period: "2026.05 – 2026.08" }
  ],

  /* ---------------- Publications ----------------
     최신 논문을 맨 위에 추가하세요. 번호(J1, J2 ...)는 자동으로 매겨집니다.
     idx: SCIE / SCOPUS / KCI,  q: Q1~Q4,  f: Impact Factor,  fy: IF 기준 연도,  jcr: JCR Rank 상위 %,  area: motion / maglev / intelligent / packaging
     feat: true → 대표 논문 표시용 (vs: 짧은 저널명) */
  highlight: ["Chang-Wan Ha"],

  /* 저널 로고: 홈 '최근 논문' 카드의 학술지 칸에 흰색으로 들어갑니다.
     학술지 이름에 match 의 글자가 들어 있으면 그 로고를 씁니다 (위에서부터 먼저 맞는 것).
     로고 파일은 assets/img/journals/ 에 넣고, 배경이 투명한 SVG 나 PNG 를 써 주세요.
     로고가 없는 학술지는 학술지 약칭이 크게 표시됩니다.
     예) { match: "IEEE", logo: "assets/img/journals/ieee.svg" },
         { match: ["ISA Transactions", "Mechatronics", "Automatica", "Machine Tools"], logo: "assets/img/journals/elsevier.svg" } */
  journalLogos: [],

  journals: [
    { t: "Design of Optimized Time-Shifted Sine Motion Profiles for High-Speed, Low-Vibration Motion", a: "Chang-Wan Ha, Dong-Wook Lee", v: "Applied Sciences", vol: "16(6)", pg: "3098", y: 2026, m: 3, doi: "10.3390/app16063098", idx: "SCIE", q: "Q2", f: "2.9", fy: 2025, jcr: "30.4", area: "motion", feat: true, vs: "Applied Sciences" },
    { t: "Robust Airgap Stabilization of a Magnetic Levitation Wafer Handling Robot Under Harsh Operating Conditions via Acceleration Feedforward and Disturbance Observer", a: "Chang-Wan Ha", v: "International Journal of Precision Engineering and Manufacturing", vol: "27(3)", pg: "939–954", y: 2026, m: 3, doi: "10.1007/s12541-025-01408-1", idx: "SCIE", q: "Q1", f: "3.9", fy: 2025, jcr: "23.6", area: "maglev", feat: true, vs: "IJPEM" },
    { t: "Optimal placement of inherent zeros in polynomial-based motion profiles for minimizing residual vibration and travel time under system uncertainties", a: "Chang-Wan Ha, Dong-Wook Lee", v: "ISA Transactions", vol: "152", pg: "467–476", y: 2024, m: 9, doi: "10.1016/j.isatra.2024.06.013", idx: "SCIE", q: "Q1", f: "6.5", fy: 2024, jcr: "5.3", area: "motion", feat: true, vs: "ISA Transactions" },
    { t: "Optimal design for pallet size and magazine layout using particle swarm optimization", a: "Seung-Pil Lee, Chang-Hyun Kim, Chang-Wan Ha, Hwan-Seong Kim", v: "Journal of Advanced Marine Engineering and Technology", vol: "48(3)", pg: "145–152", y: 2024, m: 6, doi: "10.5916/jamet.2024.48.3.145", idx: "KCI", area: "intelligent" },
    { t: "Magnetic Levitation Guiding System of a Ropeless Elevator for Semiconductor Wafer Vertical Transport: Experimental Evaluation", a: "Chang-Wan Ha, Sungho Jung, Jinseong Park, Jaewon Lim", v: "IEEE Access", vol: "12", pg: "31674–31684", y: 2024, m: 2, doi: "10.1109/ACCESS.2024.3368144", idx: "SCIE", q: "Q2", f: "3.6", fy: 2024, jcr: "35.2", area: "maglev", feat: true, vs: "IEEE Access" },
    { t: "Pallet Size Optimization for Special Cargo Based on Neighborhood Search Algorithm", a: "Hyeon-Soo Shin, Chang-Hyun Kim, Chang-Wan Ha, Hwan-Seong Kim", v: "Journal of Navigation and Port Research", vol: "47(5)", pg: "271–280", y: 2023, m: 10, doi: "10.5394/KINPR.2023.47.5.271", idx: "KCI", area: "intelligent" },
    { t: "Optimizing Friction Block Location on Brake Pads for High-Speed Railway Vehicles Using Artificial Neural Networks", a: "Hee Rok Hong, Chang-Wan Ha", v: "Applied Sciences", vol: "13(17)", pg: "9634", y: 2023, m: 8, doi: "10.3390/app13179634", idx: "SCIE", q: "Q1", f: "2.5", fy: 2023, jcr: "24.0", area: "intelligent" },
    { t: "Development of a Magnetic Levitation Wafer Handling Robot Transfer System with High-Accuracy and High-Cleanliness: Experimental Evaluation", a: "Chang-Wan Ha, Sungho Jung, Jinseong Park, Jaewon Lim", v: "Applied Sciences", vol: "13(16)", pg: "9482", y: 2023, m: 8, doi: "10.3390/app13169482", idx: "SCIE", q: "Q1", f: "2.5", fy: 2023, jcr: "24.0", area: "maglev", feat: true, vs: "Applied Sciences" },
    { t: "Experimental Validation of Deadzone Compensation for a Magnetic Levitation Transporting OLED Displays System", a: "Jaeyoung Kim, Galen B. King, Chang-Hyun Kim, Chang-Wan Ha", v: "International Journal of Control, Automation, and Systems", vol: "20(9)", pg: "2937–2947", y: 2022, m: 8, doi: "10.1007/s12555-021-0183-0", idx: "SCIE", q: "Q2", f: "3.2", fy: 2022, jcr: "48.5", area: "maglev" },
    { t: "Development of a Cloud-Based Real-Time Building Health Monitoring and Prediction System Using AI and IoT Sensors", a: "Chang-Wan Ha, Byungtae Ahn, Young-Sik Shin, Jin-Seong Park, Jai-Kyung Lee, Jungjip Kim", v: "Journal of the Korean Society of Hazard Mitigation", vol: "21(6)", pg: "31–39", y: 2021, m: 12, doi: "10.9798/KOSHAM.2021.21.6.31", idx: "KCI", area: "intelligent" },
    { t: "Optimization Process for Polynomial Motion Profiles to Achieve Fast Movement With Low Vibration", a: "Dong-Wook Lee, Chang-Wan Ha", v: "IEEE Transactions on Control Systems Technology", vol: "28(5)", pg: "1892–1901", y: 2020, m: 9, doi: "10.1109/TCST.2020.2998094", idx: "SCIE", q: "Q1", f: "5.485", fy: 2020, jcr: "13.004", area: "motion", feat: true, vs: "IEEE TCST" },
    { t: "Experimental development of levitation control for a high-accuracy magnetic levitation transport system", a: "Jaeyoung Kim, Chang-Wan Ha, Galen B. King, Chang-Hyun Kim", v: "ISA Transactions", vol: "101", pg: "358–365", y: 2020, m: 6, doi: "10.1016/j.isatra.2020.01.026", idx: "SCIE", q: "Q1", f: "5.468", fy: 2020, jcr: "11.667", area: "maglev" },
    { t: "Analysis of Embedded Pre-filter in Motion Profiles", a: "Dongwook Lee, Chang-Wan Ha", v: "Transactions of the Korean Society of Mechanical Engineers A", vol: "43(1)", pg: "15–22", y: 2019, m: 1, doi: "10.3795/KSME-A.2019.43.1.015", idx: "SCOPUS", area: "motion" },
    { t: "Development of a High-accuracy Magnetic Levitation Transport System for OLED Evaporation Process", a: "Chang-Wan Ha, Chang-Hyun Kim, Jaewon Lim", v: "Transactions of the Korean Society of Mechanical Engineers A", vol: "42(12)", pg: "1111–1118", y: 2018, m: 12, doi: "10.3795/KSME-A.2018.42.12.1111", idx: "SCOPUS", area: "maglev" },
    { t: "Experimental Verification of a Magnetic Levitation Transport System for the OLED Display Evaporation Process Under Vacuum", a: "Chang-Wan Ha, Chang-Hyun Kim, Jaewon Lim", v: "IEEE Robotics and Automation Letters", vol: "3(4)", pg: "2786–2791", y: 2018, m: 10, doi: "10.1109/LRA.2018.2839199", idx: "SCOPUS", area: "maglev" },
    { t: "Modeling and designing levitation, roll and pitch controller for high accuracy maglev tray system", a: "Jaeyoung Kim, Galen B. King, Chang-Hyun Kim, Chang-Wan Ha", v: "Mechatronics", vol: "53", pg: "181–191", y: 2018, m: 8, doi: "10.1016/j.mechatronics.2018.06.011", idx: "SCIE", q: "Q1", f: "2.978", fy: 2018, jcr: "22.868", area: "maglev" },
    { t: "Design and Control of Passive Carrier Type Maglev Transfer System in Consideration of Levitation Electromagnet Interval", a: "Younghak Lee, Chang-Wan Ha, Jaewon Lim, Jong-Min Lee, Chang-Hyun Kim", v: "Transactions of the Korean Society of Mechanical Engineers A", vol: "42(7)", pg: "669–679", y: 2018, m: 7, doi: "10.3795/KSME-A.2018.42.7.669", idx: "SCOPUS", area: "maglev" },
    { t: "An Impulse-time Perturbation Approach for a Symmetric Extra-insensitive Input Shaper", a: "Chang-Wan Ha, Dongwook Lee, Keun-Ho Rew, Kyung-Soo Kim", v: "International Journal of Control, Automation, and Systems", vol: "16(3)", pg: "1239–1246", y: 2018, m: 6, doi: "10.1007/s12555-017-0045-y", idx: "SCIE", q: "Q3", f: "2.181", fy: 2018, jcr: "50.806", area: "motion" },
    { t: "Analysis of Embedded Prefilters in Motion Profiles", a: "Chang-Wan Ha, Dongwook Lee", v: "IEEE Transactions on Industrial Electronics", vol: "65(2)", pg: "1481–1489", y: 2018, m: 2, doi: "10.1109/TIE.2017.2726959", idx: "SCIE", q: "Q1", f: "7.503", fy: 2018, jcr: "0.820", area: "motion" },
    { t: "A Study on the Control and Estimation of Gap Sensor Offset in High-Precision Magnetic Levitation Transport System", a: "Min Kim, Chang-Hyun Kim, Chang-Wan Ha, Mooncheol Won", v: "The Transactions of the Korean Institute of Electrical Engineers", vol: "67(1)", pg: "87–95", y: 2018, m: 1, doi: "10.5370/KIEE.2018.67.1.87", idx: "SCOPUS", area: "maglev" },
    { t: "Analysis and Experimental Evaluation of Normal Force of Linear Induction Motor for Maglev Vehicle", a: "Jaewon Lim, Jae-Hoon Jeong, Chang-Hyun Kim, Chang-Wan Ha, Doh-Young Park", v: "IEEE Transactions on Magnetics", vol: "53(11)", pg: "8300504", y: 2017, m: 11, doi: "10.1109/TMAG.2017.2699694", idx: "SCIE", q: "Q3", f: "1.467", fy: 2017, jcr: "60.577", area: "maglev" },
    { t: "Analysis and Control of Electromagnetic Coupling Effect of Levitation and Guidance Systems for Semi-High-Speed Maglev Train Considering Current Direction", a: "Jae-Hoon Jeong, Chang-Wan Ha, Jaewon Lim, Jang-Young Choi", v: "IEEE Transactions on Magnetics", vol: "53(6)", pg: "8300204", y: 2017, m: 6, doi: "10.1109/TMAG.2017.2659703", idx: "SCIE", q: "Q3", f: "1.467", fy: 2017, jcr: "60.577", area: "maglev" },
    { t: "Yaw Motion Control of Electromagnetic Guidance System for High-Speed Maglev Vehicles", a: "Chang-Hyun Kim, Chang-Wan Ha, Jaewon Lim, Hyung-Suk Han, Ki-Jung Kim", v: "Journal of Electrical Engineering & Technology", vol: "11(5)", pg: "1299–1304", y: 2016, m: 11, doi: "10.5370/JEET.2016.11.5.1299", idx: "SCIE", q: "Q4", f: "0.525", fy: 2016, jcr: "88.359", area: "maglev" },
    { t: "Analysis and Control of the Electromagnetic Coupling Effect of the Levitation and Guidance Systems for a Semi-High-Speed MAGLEV Using a Magnetic Equivalent Circuit", a: "Jae-Hoon Jeong, Chang-Wan Ha, Jaewon Lim, Jang-Young Choi", v: "IEEE Transactions on Magnetics", vol: "52(7)", pg: "8300104", y: 2016, m: 7, doi: "10.1109/TMAG.2015.2506681", idx: "SCIE", q: "Q3", f: "1.243", fy: 2016, jcr: "64.313", area: "maglev" },
    { t: "Development of Levitation Control for High Accuracy Magnetic Levitation Transport System", a: "Chang-Wan Ha, Chang-Hyun Kim, Jaewon Lim", v: "Journal of Institute of Control, Robotics and Systems", vol: "22(7)", pg: "557–561", y: 2016, m: 7, doi: "10.5302/J.ICROS.2016.16.0104", idx: "SCOPUS", area: "maglev" },
    { t: "The Overall Measurement System Development for On-line Test of Super-speed Maglev Train", a: "Young-Jae Han, Jin-Ho Lee, Jung-Min Jo, Lee-Hyung Kim, Chang-Young Lee, Chang-Wan Ha", v: "The Transactions of the Korean Institute of Electrical Engineers", vol: "65(5)", pg: "902–910", y: 2016, m: 5, doi: "10.5370/KIEE.2016.65.5.902", idx: "SCOPUS", area: "maglev" },
    { t: "Passive Maglev Carrier Control with Consideration of Pitch Motion", a: "Younghak Lee, Chang-Hyun Kim, Chang-Wan Ha, Doh-Young Park, Seok-Jo Yang, Jaewon Lim", v: "Transactions of the Korean Society of Mechanical Engineers A", vol: "40(2)", pg: "213–220", y: 2016, m: 2, doi: "10.3795/KSME-A.2016.40.2.213", idx: "SCOPUS", area: "maglev" },
    { t: "Magnetic Levitation Control through the Introduction of Bogie Pitch Motion into a Control Law", a: "Chang-Wan Ha, Chang-Hyun Kim, Jeong-Min Jo, Jaewon Lim, Hyung-Suk Han", v: "Journal of the Korean Society for Railway", vol: "18(2)", pg: "87–93", y: 2015, m: 4, doi: "10.7782/JKSR.2015.18.2.87", idx: "SCOPUS", area: "maglev" },
    { t: "Embedded Input Shaper: Difference between Trapezoidal Profile and S-curve Profile", a: "Chang-Wan Ha, Dongwook Lee, Byungho Yoon, Keun-Ho Rew, Kyung-Soo Kim", v: "Journal of Institute of Control, Robotics and Systems", vol: "20(11)", pg: "1125–1130", y: 2014, m: 11, doi: "10.5302/J.ICROS.2014.14.8018", idx: "SCOPUS", area: "motion" },
    { t: "Using Intaglio-Shaped Bumps for Increasing the Conductive Particle Density in Lateral Thermosonic Process With Anisotropic Conductive Film", a: "Kyung-Rok Kim, Chang-Wan Ha, Kyung-Soo Kim, Won-Soo Yun", v: "IEEE Transactions on Components, Packaging and Manufacturing Technology", vol: "4(3)", pg: "371–376", y: 2014, m: 3, doi: "10.1109/TCPMT.2014.2299794", idx: "SCIE", q: "Q3", f: "1.180", fy: 2014, jcr: "52.410", area: "packaging" },
    { t: "An impulse-time perturbation approach for enhancing the robustness of extra-insensitive input shapers", a: "Keun-Ho Rew, Chang-Wan Ha, Kyung-Soo Kim", v: "Automatica", vol: "49(11)", pg: "3425–3431", y: 2013, m: 11, doi: "10.1016/j.automatica.2013.08.015", idx: "SCIE", q: "Q1", f: "3.132", fy: 2013, jcr: "10.282", area: "motion" },
    { t: "Robust Zero Placement for Motion Control of Lightly Damped Systems", a: "Chang-Wan Ha, Keun-Ho Rew, Kyung-Soo Kim", v: "IEEE Transactions on Industrial Electronics", vol: "60(9)", pg: "3857–3864", y: 2013, m: 9, doi: "10.1109/TIE.2012.2206334", idx: "SCIE", q: "Q1", f: "6.500", fy: 2013, jcr: "0.605", area: "motion" },
    { t: "Sliding Mechanism of Lateral Thermosonic Process With Anisotropic Conductive Film for High Productivity and High Reliability", a: "Chang-Wan Ha, Kyung-Rok Kim, Kyung-Soo Kim, Soohyun Kim", v: "IEEE Transactions on Components, Packaging and Manufacturing Technology", vol: "3(2)", pg: "205–212", y: 2013, m: 2, doi: "10.1109/TCPMT.2012.2234829", idx: "SCIE", q: "Q2", f: "1.236", fy: 2013, jcr: "48.589", area: "packaging" },
    { t: "Zero Placement of the Asymmetric S-curve Profile to Minimize the Residual Vibration", a: "Chang-Wan Ha, Keun-Ho Rew, Kyung-Soo Kim, Soohyun Kim", v: "Journal of Institute of Control, Robotics and Systems", vol: "18(4)", pg: "308–313", y: 2012, m: 4, doi: "10.5302/J.ICROS.2012.18.4.308", idx: "SCOPUS", area: "motion" },
    { t: "Elastic region of an ACF joint for thermosonic flip-chip bonding", a: "Chang-Wan Ha, Tae-Young Jang, Kyung-Rok Kim, Won-Soo Yun, Kyung-Soo Kim", v: "Journal of Micromechanics and Microengineering", vol: "21(9)", pg: "095015", y: 2011, m: 8, doi: "10.1088/0960-1317/21/9/095015", idx: "SCIE", q: "Q1", f: "2.105", fy: 2011, jcr: "10.227", area: "packaging" },
    { t: "Using lateral vibration for thermosonic flip-chip interconnection with anisotropic conductive film", a: "Kyung-Soo Kim, Chang-Wan Ha, Tae-Young Jang, Sang-Won Joung, Won-Soo Yun", v: "Journal of Micromechanics and Microengineering", vol: "20(10)", pg: "105015", y: 2010, m: 9, doi: "10.1088/0960-1317/20/10/105015", idx: "SCIE", q: "Q1", f: "2.276", fy: 2010, jcr: "8.647", area: "packaging" },
    { t: "Chip on Glass Interconnection using Lateral Thermosonic Bonding Technology", a: "Chang-Wan Ha, Won-Soo Yun, Keum-Saeng Park, Kyung-Soo Kim", v: "Journal of the Korean Society for Precision Engineering", vol: "27(7)", pg: "7–12", y: 2010, m: 7, doi: "", idx: "SCOPUS", area: "packaging" },
    { t: "A practically efficient method for motion control based on asymmetric velocity profile", a: "Keun-Ho Rew, Chang-Wan Ha, Kyung-Soo Kim", v: "International Journal of Machine Tools and Manufacture", vol: "49(7–8)", pg: "678–682", y: 2009, m: 6, doi: "10.1016/j.ijmachtools.2009.01.008", idx: "SCIE", q: "Q1", f: "1.956", fy: 2009, jcr: "5.600", area: "motion" }
  ],

  conferences: {
    international: [
      { t: "Sensor Offset Compensation for Improved Levitation Performance of Passive Maglev Transport System", a: "Chang-Hyun Kim, Chang-Wan Ha, Jaewon Lim, Jong-Min Lee, Doh-Young Park", v: "IECON 2019 – 45th Annual Conference of the IEEE Industrial Electronics Society", loc: "Lisbon, Portugal", y: 2019, m: 10, doi: "10.1109/IECON.2019.8927792", area: "maglev" },
      { t: "Experimental Verification of a Magnetic Levitation Transport System for the OLED Display Evaporation Process Under Vacuum", a: "Chang-Wan Ha, Chang-Hyun Kim, Jaewon Lim", v: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS 2018)", loc: "Madrid, Spain", y: 2018, m: 10, area: "maglev", check: true },
      { t: "Enhanced magnetic equivalent circuit analysis for a semi-high-speed maglev", a: "", v: "IEEE International Magnetics Conference (INTERMAG 2018)", loc: "Singapore", y: 2018, m: 4, area: "maglev", check: true },
      { t: "Control characteristics of passive maglev transport system", a: "Chang-Hyun Kim, Chang-Wan Ha, Jaewon Lim, Jong-Min Lee, Doh-Young Park", v: "2017 IEEE 26th International Symposium on Industrial Electronics (ISIE)", loc: "Edinburgh, UK", y: 2017, m: 6, doi: "10.1109/ISIE.2017.8001286", area: "maglev" },
      { t: "Levitation and guidance electromagnet force considering fringing flux", a: "", v: "IEEE International Magnetics Conference (INTERMAG Europe 2017)", loc: "Dublin, Ireland", y: 2017, m: 4, area: "maglev", check: true },
      { t: "Normal force of a linear induction motor for maglev vehicles", a: "", v: "IEEE International Magnetics Conference (INTERMAG Europe 2017)", loc: "Dublin, Ireland", y: 2017, m: 4, area: "maglev", check: true },
      { t: "Electromagnetic coupling of levitation and guidance systems in a semi-high-speed maglev", a: "", v: "IEEE International Magnetics Conference (INTERMAG Europe 2017)", loc: "Dublin, Ireland", y: 2016, m: 11, area: "maglev", check: true },
      { t: "Design and control characteristics of guidance system for passive maglev transport system", a: "Younghak Lee, Jinwoo Park, Chang-Wan Ha, Jaewon Lim, Chang-Hyun Kim", v: "2016 IEEE Conference on Electromagnetic Field Computation (CEFC)", loc: "Miami, FL, USA", y: 2016, m: 11, doi: "10.1109/CEFC.2016.7816216", area: "maglev" },
      { t: "Experimental verification and electromagnetic analysis for force performance of levitation and guidance electromagnet in semi-high-speed Maglev train", a: "Jae-Hoon Jeong, Chang-Wan Ha, Min Gyu Kim, Jaewon Lim, Jang-Young Choi", v: "2016 IEEE Conference on Electromagnetic Field Computation (CEFC)", loc: "Miami, FL, USA", y: 2016, m: 11, doi: "10.1109/CEFC.2016.7816088", area: "maglev" },
      { t: "Thrust and efficiency analysis of linear induction motors for semi-high-speed Maglev trains using 2D finite element models", a: "Jae-Hoon Jeong, Jaewon Lim, Chang-Wan Ha, Chang-Hyun Kim, Jang-Young Choi", v: "2016 IEEE Conference on Electromagnetic Field Computation (CEFC)", loc: "Miami, FL, USA", y: 2016, m: 11, doi: "10.1109/CEFC.2016.7816093", area: "maglev" },
      { t: "Analysis and control of electromagnetic coupling effect of levitation and guidance systems for semi-high-speed Maglev train considering current direction", a: "Jae-Hoon Jeong, Chang-Wan Ha, Jaewon Lim, Chang-Hyun Kim, Jang-Young Choi", v: "2016 IEEE Conference on Electromagnetic Field Computation (CEFC)", loc: "Miami, FL, USA", y: 2016, m: 11, doi: "10.1109/CEFC.2016.7816092", area: "maglev" },
      { t: "High-accuracy maglev transport system for the OLED evaporation process", a: "", v: "International Conference on Magnetically Levitated Systems and Linear Drives (MAGLEV 2016)", loc: "Berlin, Germany", y: 2016, m: 9, area: "maglev", check: true },
      { t: "Electromagnetic coupling analysis of levitation and guidance systems using a magnetic equivalent circuit", a: "", v: "2016 Joint MMM–Intermag Conference", loc: "San Diego, CA, USA", y: 2016, m: 1, area: "maglev", check: true },
      { t: "Electromagnetic guidance system design and yaw motion control for high-speed maglev vehicles", a: "", v: "2016 Joint MMM–Intermag Conference", loc: "San Diego, CA, USA", y: 2016, m: 1, area: "maglev", check: true },
      { t: "Magnetic levitation control including bogie roll motion", a: "Chang-Wan Ha, Chang-Hyun Kim, Jaewon Lim, Ju-Byeong Chae, Hyung-Suk Han", v: "IEEE CIS & RAM 2015", loc: "Angkor Wat, Cambodia", y: 2015, m: 7, doi: "10.1109/ICCIS.2015.7274601", area: "maglev" },
      { t: "Input shaper design using impulse-time perturbation method", a: "Chang-Wan Ha, Keun-Ho Rew, Kyung-Soo Kim", v: "14th International Conference on Control, Automation and Systems (ICCAS 2014)", loc: "Ilsan, Korea", y: 2014, m: 10, doi: "10.1109/ICCAS.2014.6987761", area: "motion" },
      { t: "Vibration analysis of a maglev vehicle at standstill on a steel guideway", a: "", v: "International Conference on Magnetically Levitated Systems and Linear Drives (MAGLEV 2014)", loc: "Rio de Janeiro, Brazil", y: 2014, m: 9, area: "maglev", check: true },
      { t: "Tuning the S-curve motion profile in short distance case", a: "Chang-Wan Ha, Keun-Ho Rew, Kyung-Soo Kim, Soohyun Kim", v: "2013 American Control Conference (ACC)", loc: "Washington, DC, USA", y: 2013, m: 6, doi: "10.1109/ACC.2013.6580610", area: "motion" },
      { t: "Robust tuning of the S-curve motion profile for medium distances", a: "", v: "Asia-Pacific Vibration Conference (APVC 2013)", loc: "Jeju, Korea", y: 2013, m: 6, area: "motion", check: true },
      { t: "Formulating a Laplace domain approach for tuning motion profiles", a: "Chang-Wan Ha, Keun-Ho Rew, Kyung-Soo Kim", v: "2011 IEEE/ASME International Conference on Advanced Intelligent Mechatronics (AIM)", loc: "Budapest, Hungary", y: 2011, m: 7, doi: "10.1109/AIM.2011.6027031", area: "motion" },
      { t: "Improving reliability of lateral thermosonic flip-chip bonding with ACF", a: "Chang-Wan Ha, Kyung-Soo Kim", v: "11th Electronics Packaging Technology Conference (EPTC 2009)", loc: "Singapore", y: 2009, m: 12, doi: "10.1109/EPTC.2009.5416577", area: "packaging" },
      { t: "Thermosonic flip chip bonding using lateral vibration with anisotropic conductive film (ACF)", a: "Tae-Young Jang, Chang-Wan Ha, Kyung-Soo Kim", v: "2009 IEEE International Symposium on Assembly and Manufacturing (ISAM)", loc: "Suwon, Korea", y: 2009, m: 11, doi: "10.1109/ISAM.2009.5376921", area: "packaging" },
      { t: "A complete solution to asymmetric S-curve motion profile: Theory & experiments", a: "Chang-Wan Ha, Keun-Ho Rew, Kyung-Soo Kim", v: "2008 International Conference on Control, Automation and Systems (ICCAS)", loc: "Seoul, Korea", y: 2008, m: 10, doi: "10.1109/ICCAS.2008.4694244", area: "motion" }
    ],
    /* 국내 학술대회: 최신순으로 추가. kind: "oral" | "poster", 발표자는 이름 뒤 *.
       pg: 쪽수 (예: "55–56"). 장소를 모르면 loc: "" 로 두고, pg·m·kind 는 빼도 됩니다. 전체 편수는 이 목록에서 자동으로 셉니다 */
    domestic: [
      { t: "소재 합성 자율실험실 내 로봇 기반 분말 정밀 계량 및 시료 취급 기술", a: "이율리*, 안종석, 노도훈, 최정욱, 하창완", v: "2026년도 한국기계가공학회 추계학술대회", loc: "제주 그랜드하얏트", y: 2026, m: 11, kind: "oral", area: "intelligent" },
      { t: "달라진 신입생, 달라져야 할 기계공학교육: 2022 교육과정 개편에 따른 대응과제", a: "하창완*", v: "2026년도 대한기계학회 추계학술대회", loc: "ICC 제주", y: 2026, m: 11, kind: "oral" },
      { t: "다중 진동모드를 갖는 이송계의 강화학습 기반 입력성형 모션 프로파일 최적 설계", a: "이동욱*, 하창완, 김인수", v: "2026년도 대한기계학회 추계학술대회", loc: "ICC 제주", y: 2026, m: 11, kind: "oral", area: "motion" },
      { t: "진동 저감을 위한 시간지연 코사인 모션 프로파일 최적화", a: "안종석*, 노도훈, 이율리, 최정욱, 하창완", v: "2026년도 대한기계학회 추계학술대회", loc: "ICC 제주", y: 2026, m: 11, kind: "poster", area: "motion" },
      { t: "강화학습 기반 입력성형기를 이용한 전기차 구동계 안티저크 진동 억제", a: "최정욱*, 노도훈, 안종석, 이율리, 하창완", v: "2026년도 대한기계학회 추계학술대회", loc: "ICC 제주", y: 2026, m: 11, kind: "poster", area: "motion" },
      { t: "강건성과 지연시간 개선을 위한 UM NA ZV 기반의 Hybrid SPEI 입력 성형 제어 기법 연구", a: "노도훈*, 안종석, 이율리, 최정욱, 하창완", v: "2026년도 대한기계학회 추계학술대회", loc: "ICC 제주", y: 2026, m: 11, kind: "poster", area: "motion" },
      { t: "입력성형 기반 전기차 드라이브라인의 저크 및 비틀림 진동 저감 제어", a: "이상민, 김용훈, 하창완, 김경수", v: "제어로봇시스템학회 학술대회", loc: "", y: 2026, m: 7 },
      { t: "잔류진동 억제를 위한 시간 지연 코사인 모션 프로파일의 영점배치 최적화", a: "안종석*, 노도훈, 최정욱, 이율리, 하창완", v: "2026년도 대한기계학회 동역학·제어·로봇 부문 학술대회", loc: "경주", y: 2026, m: 4, kind: "poster", area: "motion" },
      { t: "강건성과 지연시간 개선을 위한 UM NA ZV 기반의 Hybrid 입력 성형 제어 기법 연구", a: "노도훈*, 안종석, 최정욱, 이율리, 하창완", v: "2026년도 대한기계학회 동역학·제어·로봇 부문 학술대회", loc: "경주", y: 2026, m: 4, kind: "poster", area: "motion" },
      { t: "주파수 강건성 향상 및 오버슈트 저감을 위한 강화학습 기반 3-임펄스 입력 성형기 설계", a: "최정욱*, 안종석, 노도훈, 이율리, 하창완", v: "2026년도 대한기계학회 동역학·제어·로봇 부문 학술대회", loc: "경주", y: 2026, m: 4, kind: "poster", area: "motion" },
      { t: "고속 이송과 진동 저감을 위한 이송계 시스템 최적 모션 프로파일 설계 전략", a: "이동욱, 하창완", v: "대한기계학회 동역학·제어·로봇 부문 춘계학술대회", loc: "", y: 2025, m: 5 },
      { t: "움직임에 의해 발생하는 기계진동 저감방법, 모션제어기술", a: "하창완", v: "대한기계학회 동역학·제어·로봇 부문 춘계학술대회", loc: "", y: 2024 },
      { t: "이웃해 탐색 알고리즘 기반의 특수화물 팔레트 크기 최적화", a: "신현수, 김창현, 하창완, 김환성", v: "한국항해항만학회 2023년도 춘계학술대회", loc: "", y: 2023, m: 5 },
      { t: "자기부상 이송시스템 개발 프로세서", a: "하창완, 박진성, 정성호, 임재원", v: "대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", y: 2023, m: 5 },
      { t: "활주로 제설 트럭의 군집주행을 위한 센서퓨전기술개발", a: "이민영, 차무현, 이동욱, 김민극, 하창완, 이한민, 박찬석, 이훈희, 손성효, 박지일, 김경수, 이근호", v: "대한기계학회 2019년도 추계학술대회", loc: "", pg: "1285–1287", y: 2019, m: 11 },
      { t: "OLED 디스플레이 증착공정을 위한 초정밀 자기부상 물류이송장비 부상제어 성능향상을 위한 하드웨어 구성", a: "김재영, 하창완, 김창현, 임재원", v: "대한기계학회 2019년도 추계학술대회", loc: "", pg: "1280–1281", y: 2019, m: 11 },
      { t: "고속주행과 강인한 진동저감을 위한 모션프로파일 영점배치", a: "하창완, 이동욱", v: "대한기계학회 2019년도 추계학술대회", loc: "", pg: "1277–1279", y: 2019, m: 11 },
      { t: "간접 칼만필터를 이용한 차량의 자세 추정", a: "홍효성, 하창완, 원문철", v: "대한기계학회 동역학 및 제어부문 2019년도 춘계학술대회", loc: "", pg: "88–89", y: 2019, m: 5 },
      { t: "OLED 디스플레이 증착공정용 초정밀 자기부상 이송시스템의 Roll, Pitch 자세제어기설계", a: "하창완, 김재영, 김창현, 임재원", v: "대한기계학회 동역학 및 제어부문 2019년도 춘계학술대회", loc: "", pg: "65–66", y: 2019, m: 5 },
      { t: "OLED 디스플레이 증착공정용 초정밀 자기부상 물류이송시스템 개발", a: "하창완, 김창현, 임재원, 이종민, 박도영", v: "2018년 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "55–56", y: 2018, m: 5 },
      { t: "모션프로파일에 내재된 Pre-filter 해석", a: "하창완, 김동성, 김봉섭, 한형석", v: "2018년 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "59–60", y: 2018, m: 5 },
      { t: "차체부품 용접부 전수검사용 자동화 시스템의 동적거동분석 및 보완설계", a: "하창완, 김창현, 이영학", v: "2018년 대한기계학회 재료 및 파괴부문 춘계학술대회", loc: "", pg: "221–222", y: 2018, m: 4 },
      { t: "자기부상열차의 조향비에 따른 대차의 횡공극 최적화 방안 연구", a: "김일겸, 하창완, 한형석", v: "2017년도 한국철도학회 춘계학술대회", loc: "", y: 2017, m: 5 },
      { t: "초정밀 자기부상 이송장치의 정밀 제어를 위한 공극센서 설치오차가속도추종 연구", a: "김민, 김창현, 하창완, 임재원, 원문철", v: "2017년도 한국철도학회 춘계학술대회", loc: "", y: 2017, m: 5 },
      { t: "가속도센서 측정범위가 자기부상열차 부상제어 성능에 미치는 영향 분석", a: "하창완, 김창현, 임재원", v: "2017년도 한국철도학회 춘계학술대회", loc: "", y: 2017, m: 5 },
      { t: "차체부품 용접부 검사용 복합센싱 자동화 시스템 기구부 설계 및 해석", a: "이영학, 하창완, 김창현", v: "2016년도 한국자동차공학회 추계학술대회", loc: "", y: 2016, m: 11 },
      { t: "차체부품 조립라인 CO2 용접부 전수검사용 복합센싱 모듈 구동부 진동저감을 위한 입력성형기 설계", a: "하창완, 김창현, 이영학", v: "2016년도 한국자동차공학회 추계학술대회", loc: "", y: 2016, m: 11 },
      { t: "튜브수송 Hyperloop 차량의 부상/추진장치 개념설계", a: "한형석, 김창현, 임재원, 하창완", v: "2016년도 한국철도학회 추계학술대회", loc: "", y: 2016, m: 10 },
      { t: "차량 기준 좌표계를 적용한 자기부상열차의 동역학 모델 구축", a: "김일겸, 하창완, 한형석", v: "2016년도 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "224–225", y: 2016, m: 4 },
      { t: "승차감을 고려한 준고속 자기부상열차 부상제어에 관한 연구", a: "채주병, 하창완, 임재원, 김창현, 양석조", v: "2016년도 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "108–109", y: 2016, m: 4 },
      { t: "부상전자석 배치간격에 따른 자기부상 이송 시스템 제어 특성 분석", a: "이영학, 임재원, 하창완, 이종민, 박진우, 김창현", v: "2016년도 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "106–107", y: 2016, m: 4 },
      { t: "기구부 공진 억제하기 위한 초정밀 자기부상 이송시스템의 anti-resonance filter 설계", a: "하창완", v: "2016년도 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "18–19", y: 2016, m: 4 },
      { t: "자기부상 수동형 이송자 시스템 전자기 해석 및 설계에 관한 연구", a: "임재원, 이영학, 김창현, 하창완, 박도영", v: "2016년도 대한전기학회 전기기기 및 에너지변환시스템부문 춘계학술대회", loc: "", pg: "21", y: 2016, m: 3 },
      { t: "초정밀 자기부상 이송장치 기술개발", a: "하창완, 김창현, 임재원, 이종민, 박도영", v: "2016년도 제어로봇시스템학회 학술대회", loc: "", pg: "41–42", y: 2016, m: 3 },
      { t: "전자기적 연성이 있는 중고속 자기부상열차의 부상 및 안내 제어", a: "하창완, 정재훈, 김창현, 임재원", v: "2015년도 대한기계학회 학술대회", loc: "", y: 2015, m: 11 },
      { t: "자기부상용 공극센서의 필터 설계에 따른 부상 안정성 비교", a: "김민, 임재원, 김창현, 하창완, 원문철, 박도영", v: "2015년도 한국철도학회 추계학술대회", loc: "", y: 2015, m: 10 },
      { t: "중고속 자기부상열차 시뮬레이션 모델을 위한 부상시스템 매개변수 추출", a: "김일겸, 하창완, 한형석, 임재원, 김창현", v: "2015년도 한국철도학회 추계학술대회", loc: "", y: 2015, m: 10 },
      { t: "초고속 자기부상열차 부상시스템 제어특성 분석", a: "채주병, 하창완, 김창현, 임재원, 양석조, 한형석", v: "2015년도 한국철도학회 추계학술대회", loc: "", y: 2015, m: 10 },
      { t: "초고속 자기부상열차의 부상제어기술", a: "하창완, 채주병, 김창현, 한형석", v: "2015년도 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "35–36", y: 2015, m: 5 },
      { t: "단전시 자기부상열차의 부상과 안내", a: "하창완, 채주병, 김창현, 한형석", v: "2015년도 한국자동차공학회 부문종합학술대회", loc: "", pg: "1071–1072", y: 2015, m: 5 },
      { t: "선형동기전동기(LSM) 기반의 자기부상열차 부상/안내 제어", a: "채주병, 하창완, 김창현, 한형석", v: "2015년도 한국자동차공학회 부문종합학술대회", loc: "", pg: "1073–1074", y: 2015, m: 5 },
      { t: "자기부상열차 스키드식 비상제동 특성 시험", a: "한형석, 이종민, 김창현, 하창완", v: "2015년도 한국자동차공학회 부문종합학술대회", loc: "", pg: "1077", y: 2015, m: 5 },
      { t: "초고속 자기부상열차의 부상 및 안내 전력소모", a: "김창현, 채주병, 임재원, 하창완, 한형석", v: "2015년도 한국자동차공학회 부문종합학술대회", loc: "", pg: "1075–1076", y: 2015, m: 5 },
      { t: "입력성형기를 이용한 자기부상열차 부상 과도응답특성 개선", a: "하창완, 한형석, 임재원, 김창현, 이종민", v: "2014년도 한국철도학회 추계학술대회", loc: "", pg: "557–562", y: 2014, m: 10 },
      { t: "자기부상열차 부상 시 부상속도에 따른 과도응답특성 분석", a: "최성희, 하창완, 한형석, 임재원, 김창현, 이종민", v: "2014년도 한국철도학회 추계학술대회", loc: "", pg: "545–550", y: 2014, m: 10 },
      { t: "초고속 자기부상열차 매개변수 추정", a: "조윤교, 한형석, 하창완, 임재원, 이종민", v: "2014년도 한국철도학회 추계학술대회", loc: "", pg: "539–544", y: 2014, m: 10 },
      { t: "초고속 자기부상열차 부상공극제어", a: "채주병, 한형석, 하창완, 임재원, 김창현, 양석조", v: "2014년도 한국철도학회 추계학술대회", loc: "", pg: "563–568", y: 2014, m: 10 },
      { t: "모션 프로파일에 내재되어있는 입력성형기", a: "하창완, 류근호, 김경수", v: "2014년도 제어로봇시스템학회 학술대회", loc: "", pg: "342–343", y: 2014, m: 5 },
      { t: "임펄스 시간 변동 기법을 활용한 강인한 입력성형기 설계", a: "하창완, 류근호, 김경수", v: "2014년도 한국생산제조시스템학회 춘계학술대회", loc: "", pg: "116", y: 2014, m: 4 },
      { t: "로프길이 변화가 있는 크레인에서 비대칭적인 모션프로파일을 이용한 진동저감기술", a: "하창완, 류근호, 김경수", v: "2014년도 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "35–36", y: 2014, m: 4 },
      { t: "진동저감을 위한 사다리꼴 모션 프로파일의 설계법", a: "하창완, 류근호, 김경수", v: "2013년도 한국생산제조시스템학회 추계학술대회", loc: "", pg: "69", y: 2013, m: 10 },
      { t: "잔류진동 저감을 위한 S-커브 모션 제어의 영점 배치법", a: "하창완, 류근호, 김경수, 김수현", v: "2013년도 대한기계학회 동역학 및 제어부문 춘계학술대회", loc: "", pg: "121–122", y: 2013, m: 6 },
      { t: "잔류진동 저감을 위한 비대칭 S-curve 설계", a: "하창완, 류근호, 김경수, 김수현", v: "2011년도 제어로봇시스템학회 대전충청지부 학술대회", loc: "", pg: "128–131", y: 2011, m: 12 },
      { t: "횡방향 열초음파 본딩에서 범프 형상 변화를 통한 접촉 저항 성능 향상", a: "김경록, 하창완, 윤원수, 김경수, 김수현", v: "2011년도 한국정밀공학회 춘계학술대회", loc: "", pg: "43–44", y: 2011, m: 6 },
      { t: "횡방향 열초음파 본딩 기법을 이용한 COF 접합", a: "하창완, 김경록, 윤원수, 김경수, 김수현", v: "2011년도 한국정밀공학회 춘계학술대회", loc: "", pg: "45–46", y: 2011, m: 6 },
      { t: "ACF 탄성영역을 이용한 신뢰성 있는 횡방향 열초음파 본딩 기술", a: "하창완, 김경록, 윤원수, 박금생, 김경수", v: "2010년도 한국정밀공학회 춘계학술대회", loc: "", pg: "609–610", y: 2010, m: 6 },
      { t: "ACF 탄성영역을 이용한 횡방향 열초음파 본딩 기술", a: "하창완, 윤원수, 박금생, 김경수", v: "2009년도 한국정밀공학회 추계학술대회", loc: "", pg: "713–714", y: 2009, m: 10 },
      { t: "횡방향 열초음파 기법을 이용한 ACF 플립칩 본딩 특성 규명", a: "하창완, 장태영, 윤원수, 김경수", v: "2009년도 한국정밀공학회 춘계학술대회", loc: "", pg: "1045–1046", y: 2009, m: 6 }
    ]
  },

  /* 특허 제목은 임시 영문 요약입니다(check). 공식 한글 명칭으로 바꿔 주세요. */
  patents: [
    { no: "US 8,287,670 B2", t: "Electronic component bonding method and apparatus using vibration energy", c: "US", s: "reg", date: "2012.10.16" },
    { no: "10-2705362", t: "Logistics robot with height-adjustable drive module", c: "KR", s: "reg" },
    { no: "10-2700632", t: "Logistics robot with height-adjustable drive module and caster module", c: "KR", s: "reg" },
    { no: "10-2700269", t: "Logistics robot with crawler-track drive module", c: "KR", s: "reg" },
    { no: "10-2674564", t: "Vibration control of a transport system", c: "KR", s: "reg" },
    { no: "10-2603028", t: "Track wheel for a mobile robot", c: "KR", s: "reg" },
    { no: "10-2468856", t: "Stacked modular robot", c: "KR", s: "reg" },
    { no: "10-2464411", t: "Stacked modular robot", c: "KR", s: "reg" },
    { no: "10-2459965", t: "Modular robot and its control method", c: "KR", s: "reg" },
    { no: "10-2437090", t: "Building disaster safety management system", c: "KR", s: "reg" },
    { no: "10-2405918", t: "Lift module and stacked modular robot", c: "KR", s: "reg" },
    { no: "10-2405917", t: "Stacked modular robot", c: "KR", s: "reg" },
    { no: "10-2405885", t: "Mobile robot", c: "KR", s: "reg" },
    { no: "10-2302138", t: "Modular transport platform", c: "KR", s: "reg" },
    { no: "10-2289933", t: "Gripper for continuous picking and transfer", c: "KR", s: "reg" },
    { no: "10-2267514", t: "Picking and placing method", c: "KR", s: "reg" },
    { no: "10-2236313", t: "Mobile robot", c: "KR", s: "reg" },
    { no: "10-2209093", t: "Multi-module gripper", c: "KR", s: "reg" },
    { no: "10-2191528", t: "Mobile robot", c: "KR", s: "reg" },
    { no: "10-2173035", t: "Transport system", c: "KR", s: "reg" },
    { no: "10-2128568", t: "S-curve motion profile design method", c: "KR", s: "reg" },
    { no: "10-2128558", t: "Asymmetric trapezoidal motion profile design method", c: "KR", s: "reg" },
    { no: "10-2111365", t: "Input shaper design using impulse-time-distributed perturbation", c: "KR", s: "reg" },
    { no: "10-1991098", t: "Modular automated guided vehicle", c: "KR", s: "reg" },
    { no: "10-1971694", t: "Input shaper design method", c: "KR", s: "reg" },
    { no: "10-1953888", t: "3D inspection equipment and position correction method", c: "KR", s: "reg" },
    { no: "10-1903740", t: "Traverse-type siding branch device for maglev trains", c: "KR", s: "reg" },
    { no: "10-1903034", t: "Maglev overhead hoist transfer device", c: "KR", s: "reg" },
    { no: "10-1883950", t: "Maglev transfer device", c: "KR", s: "reg" },
    { no: "10-1853092", t: "Switch transfer device for maglev trains", c: "KR", s: "reg" },
    { no: "10-1784460", t: "Stacked linear synchronous motor", c: "KR", s: "reg" },
    { no: "10-1779983", t: "Speed measurement for maglev trains", c: "KR", s: "reg" },
    { no: "10-1767156", t: "Electromagnet offset measurement", c: "KR", s: "reg" },
    { no: "10-1767158", t: "Perturbation controller with a symmetric sensitivity curve", c: "KR", s: "reg" },
    { no: "10-1764861", t: "Maglev train with active buffer spring", c: "KR", s: "reg" },
    { no: "10-1729684", t: "Maglev gripper", c: "KR", s: "reg" },
    { no: "10-1721204", t: "Haptic device using magnetic force", c: "KR", s: "reg" },
    { no: "10-1706310", t: "Traverse-type maglev siding branch device and method", c: "KR", s: "reg" },
    { no: "10-1672897", t: "Maglev train with controller", c: "KR", s: "reg" },
    { no: "10-1672898", t: "Maglev train with sensor", c: "KR", s: "reg" },
    { no: "10-1672899", t: "Maglev train with improved bogie frame", c: "KR", s: "reg" },
    { no: "10-1652036", t: "Maglev system with ferromagnetic plate", c: "KR", s: "reg" },
    { no: "10-1314085", t: "Monopropellant-based pneumatic generator", c: "KR", s: "reg" },
    { no: "10-1247586", t: "Title to be confirmed", c: "KR", s: "reg", check: true },
    { no: "10-1138932", t: "Actuator using a magnetorheological unit and its driving method", c: "KR", s: "reg" },
    { no: "10-1091652", t: "Vibration energy application device for electronic component bonding", c: "KR", s: "reg" },
    { no: "10-1066887", t: "Sensorless self-emitting light unit and display device", c: "KR", s: "reg" },
    { no: "10-1046590", t: "Electronic component bonding method using vibration energy", c: "KR", s: "reg" },
    { no: "10-2026-0044095", t: "Parking system for suppressing electric-vehicle fires", c: "KR", s: "app", date: "2026.03.11" },
    { no: "10-2026-0073067", t: "Fall-prevention device and safety management system", c: "KR", s: "app", date: "2026.04.22" }
  ],
  patentTitlesDraft: true,

  /* 프로그램(소프트웨어) 저작권 등록: 최신 등록을 맨 위에 추가하세요. 등록번호의 연도별로 묶여 표시됩니다. */
  software: [
    { t: "반도체 웨이퍼 이송장비용 자기부상 시스템의 자세제어 시뮬레이션 프로그램 ver2.0", no: "C-2023-033789", date: "2023.08.11" },
    { t: "반도체 웨이퍼 핸들링 로봇용 자기부상 이송 시스템의 자세제어 프로그램", no: "C-2023-033790" },
    { t: "공공체육시설 안전관리를 위한 지능형 CCTV 구축용 영상기반의 이용객 검출 및 추적 프로그램", no: "C-2023-021826" },
    { t: "BLDC전동기 벡터제어 및 Gate 신호생성 알고리즘 성능검증 프로그램", no: "C-2023-009351" },
    { t: "화학공장 안전관리를 위한 지능형 CCTV 구축용 영상기반의 이상행동 검출 프로그램", no: "C-2022-048748" },
    { t: "힘제어 기반 조작을 이용한 작업 대상물의 피킹 및 플레이스 작업 프로그램", no: "C-2022-014618" },
    { t: "모바일 메니퓰레이터의 전신 제어 프로그램", no: "C-2022-014510" },
    { t: "반도체 웨이퍼 이송장비용 자기부상 시스템의 자세제어 시뮬레이션 프로그램 Ver. 1.0", no: "C-2021-058560" },
    { t: "도시철도 객차 내 지능형 CCTV 구축을 위한 영상기반의 이상행동 검출 프로그램", no: "C-2021-058561" },
    { t: "반도체 웨이퍼 이송장비용 자기부상 제어 프로그램", no: "C-2021-039379" },
    { t: "반도체 웨이퍼 이송장비 동적거동 분석을 위한 시뮬레이션 프로그램", no: "C-2021-039378" },
    { t: "시설물 재난안전 관리시스템을 위한 ARIMA 모형 기법 기반 기울기 예측 프로그램", no: "C-2020-045832" },
    { t: "시설물 재난안전 관리 시스템을 위한 인공지능 기반 기울기 예측 프로그램 Ver.1.0", no: "C-2020-045833" },
    { t: "실내 이동 로봇의 자율 주행 프로그램", no: "C-2020-039816" },
    { t: "로컬 관리 시스템(Edge) 운영 프로그램 Ver. 1.0", no: "C-2020-039391" },
    { t: "회전정렬 정차가 가능한 인터모달 운송열차 정적해석 프로그램", no: "C-2019-036532" },
    { t: "인공지능을 이용한 화재 대피경로 안내 프로그램", no: "C-2019-023160" }
  ],

  /* ---------------- Projects ---------------- */
  projects: {
    ongoing: [
      { ko: "글로벌 선도연구센터(ERC) – 로봇 기능성 스킨 및 초감각 연구센터", en: "Engineering Research Center (ERC): Robotic Functional Skin and Super-Sensing", sponsor: "National Research Foundation of Korea (NRF) · Ministry of Science and ICT", start: "2025.06", end: "2032.05", grant: "RS-2025-02223634",
        ack: { ko: "이 성과는 정부(과학기술정보통신부)의 재원으로 한국연구재단의 지원을 받아 수행된 연구임 (RS-2025-02223634)",
               en: "This work was supported by the National Research Foundation of Korea (NRF) grant funded by the Korea government (MSIT) (RS-2025-02223634)." } },
      { ko: "개인연구 – 신진연구 (유형B)", en: "Early-Career Researcher Program (Type B)", sponsor: "National Research Foundation of Korea (NRF) · Ministry of Science and ICT", start: "2026.03", end: "2031.02", grant: "RS-2026-25473823",
        ack: { ko: "이 성과는 정부(과학기술정보통신부)의 재원으로 한국연구재단의 지원을 받아 수행된 연구임 (RS-2026-25473823)",
               en: "This work was supported by the National Research Foundation of Korea (NRF) grant funded by the Korea government (MSIT) (RS-2026-25473823)." } },
      { ko: "AI 스타펠로우십 지원사업", en: "AI Star Fellowship Program", sponsor: "Institute of Information & Communications Technology Planning & Evaluation (IITP) · Ministry of Science and ICT", start: "2025.04", end: "2030.12", grant: "RS-2025-02219317",
        ack: { ko: "이 성과는 정부(과학기술정보통신부)의 재원으로 정보통신기획평가원의 지원을 받아 수행된 연구임 (RS-2025-02219317)",
               en: "This work was supported by the Institute of Information & Communications Technology Planning & Evaluation (IITP) grant funded by the Korea government (MSIT) (RS-2025-02219317)." } }
    ],
    /* 행정적으로 끝난 과제는 여기로 옮기면 종료일과 상관없이 Completed 페이지에 나옵니다 */
    completed: [
      { ko: "단일카메라 시차 생성 및 3차원 형상 AI 복원기술", en: "AI-based disparity generation and 3D shape reconstruction from a single camera", sponsor: "Korea Institute of Machinery & Materials (KIMM)", start: "2026.07", end: "2026.12", grant: "" }
    ]
  },

  /* ---------------- Teaching ---------------- */
  courses: [
    { ko: "고체역학", en: "Solid Mechanics", level: "Undergraduate · Year 2", terms: ["2025-1", "2026-1", "2027-1"], book: "R. C. Hibbeler, Mechanics of Materials, 11th ed.", topics: ["Stress and strain", "Axial load", "Torsion", "Bending"] },
    { ko: "동역학", en: "Dynamics", level: "Undergraduate · Year 2", terms: ["2026-2"], track: "Robotics Engineering micro-degree", book: "R. C. Hibbeler, Engineering Mechanics: Dynamics, 15th ed.", topics: ["Kinematics", "Kinetics"] },
    { ko: "전기전자공학", en: "Electrical and Electronics Engineering", level: "Undergraduate · Year 3", terms: ["2025-1", "2026-1", "2027-1"], track: "Advanced Manufacturing Systems micro-degree", book: "신윤기, 전기전자공학 길라잡이", topics: ["Circuit laws", "DC/AC analysis", "Filters", "Automatic control", "Sensor-based measurement"] },
    { ko: "제어공학", en: "Control Engineering", level: "Undergraduate · Year 3", terms: ["2025-2"], track: "Robotics Engineering micro-degree", book: "K. Ogata, Modern Control Engineering, 5th ed.", topics: ["System modelling", "System analysis", "PID and lead-lag design"] },
    { ko: "응용제어공학", en: "Advanced Control Engineering", level: "Undergraduate · Year 4", terms: [], termNote: "Year 4, spring", track: "Robotics Engineering micro-degree", book: "To be announced", topics: [] },
    { ko: "캡스톤디자인 II · 다학제캡스톤디자인 II", en: "Capstone Design II", level: "Undergraduate · Year 4", terms: ["2025-2", "2026-2"], book: "Lecture notes", topics: ["Project-based design on real engineering problems"] },
    { ko: "AI기반 동역학제어시스템", en: "AI-based Dynamic Control Systems", level: "Graduate · BS–MS track", terms: [], book: "Lecture notes", topics: ["Modelling of dynamic systems", "Advanced control theory"] }
  ],

  /* ---------------- News ----------------
     최신 소식을 맨 위에 추가하세요. 한 페이지에 10개씩 보이고, 넘치면 자동으로 다음 페이지가 생깁니다.
     date    : "YYYY-MM-DD"            cat : 분류 (수상 / 학술발표 / 언론보도 / 소식 ...)
     emoji   : 목록 왼쪽 이모티콘. 비워 두면 분류별 기본값 (수상 🏆, 학술발표 🎤, 언론보도 📰, 그 밖 📌)
     image   : 대표 이미지 경로. 본문 맨 위에 쓰입니다 (목록에는 이모티콘이 나옵니다). 비워 두면 분류별 그림이 대신 들어갑니다.
               예) image: "assets/img/news/2026-11-ksme.jpg"  (가로 16:10 정도, 1200px 이상 권장)
     summary : 목록에 보일 두세 줄 요약. 없으면 본문 첫 문단을 씁니다.
     body    : 본문. 문단 하나에 따옴표 하나. "## 소제목" 은 소제목, [ "항목", "항목" ] 은 글머리표 목록이 됩니다.
     photos  : 본문 아래 사진 목록 (누르면 크게 보기)     album: 연결할 갤러리 id     link: 외부 기사 주소 */
  news: [
    { date: "2026-12-09", cat: "수상", title: "국민대학교 공과대학 교육부문 우수교수상",
      image: { src: "assets/img/news/2026-12-teaching-award.jpg", pos: "50% 30%" },
      body: ["평소 교원의 역할을 성실히 수행하였으며, 열정적인 학생교육으로 대학 발전에 공헌한 노력을 인정받아 2026년 12월 09일 국민대학교 공과대학으로부터 교육부문 우수교수상을 받았습니다."] },
    { date: "2026-11-27", cat: "학술발표", title: "2026년도 한국기계가공학회 추계학술대회",
      image: { src: "assets/img/news/2026-11-ksmpe-fall-poster.jpg", pos: "50% 30%" },
      body: [
        "11월 25-28일 제주 그랜드하얏트에서 열린 2026년도 한국기계가공학회 추계학술대회에서 구두 발표 1편을 발표했습니다.",
        "## 구두발표 1건",
        ["[1] 이율리*, 안종석, 노도훈, 최정욱, 하창완, 소재 합성 자율실험실 내 로봇 기반 분말 정밀 계량 및 시료 취급 기술, 2026년도 한국기계가공학회 추계학술대회, 11월 25-28일, 제주 그랜드하얏트, 2026년."]
      ] },
    { date: "2026-11-12", cat: "수상", title: "대한기계학회 동역학·제어·로봇 부문 신진 학술상",
      image: { src: "assets/img/news/2026-11-young-investigator-award.jpg", pos: "50% 16%" },
      links: [{ text: "국민대학교 소식", url: "https://www.kookmin.ac.kr/comm/board/user/be8e117863cfd580d7ed5931a799207c/view.do?currentPageNo=1&searchTy=0000&searchValue=&dataSeq=1077250&parentSeq=1077250" }],
      summary: "고속·고정밀 이송 시스템, 자기부상, AI 기반 상태 모니터링 연구 성과로 대한기계학회 동역학·제어·로봇 부문 신진 학술상을 받았습니다.",
      body: [
        "국민대 기계공학부 하창완 교수는 동역학·제어·로봇 공학을 기반으로 차세대 반도체 제조 장비를 위한 초고속·초정밀 이송 기술과 인공지능 기반 지능형 기계시스템 기술을 연구해 왔다. 특히 자기부상 기술과 정밀 모션제어 기술을 활용하여 고속 이송 과정에서 발생하는 진동을 최소화하고, 기계시스템의 정밀도와 성능을 향상시키는 제어 기술을 개발해 왔다.",
        "또한 인공지능을 활용하여 기계시스템의 상태를 실시간으로 모니터링하고, 수집된 데이터를 바탕으로 이상 상태를 진단하는 지능형 상태 감시 및 진단 기술을 연구하고 있다. 이러한 연구는 반도체 제조 장비를 비롯한 첨단 제조 시스템의 정밀도와 신뢰성을 높이고, 산업 현장에서 요구되는 기계시스템의 고속화·정밀화·지능화에 기여할 것으로 기대된다."
      ] },
    { date: "2026-11-12", cat: "학술발표", title: "2026년도 대한기계학회 추계학술대회", album: "ksme-2026-fall",
      image: { src: "assets/img/news/2026-11-ksme-fall-poster.jpg", pos: "50% 22%" },
      summary: "11월 11–14일 제주 ICC에서 열린 대한기계학회 추계학술대회에서 구두 발표 2편, 포스터 발표 3편을 발표했습니다.",
      body: [
        "11월 11–14일 제주 ICC에서 열린 2026년도 대한기계학회 추계학술대회에서 구두 발표 2편, 포스터 발표 3편을 발표했습니다.",
        "하창완 교수는 본부 학술이사로 학술대회 조직위원으로 활동하였습니다.",
        "## 구두발표 2건",
        ["[1] 하창완*, 달라진 신입생, 달라져야 할 기계공학교육: 2022 교육과정 개편에 따른 대응과제, 2026년도 대한기계학회 추계학술대회, 11월 11-14일, ICC제주, 2026년.",
         "[2] 이동욱*, 하창완, 김인수, 다중 진동모드를 갖는 이송계의 강화학습 기반 입력성형 모션 프로파일 최적 설계, 2026년도 대한기계학회 추계학술대회, 11월 11-14일, ICC제주, 2026년."],
        "## 포스터발표 3건",
        ["[1] 안종석*, 노도훈, 이율리, 최정욱, 하창완, 진동 저감을 위한 시간지연 코사인 모션 프로파일 최적화, 2026년도 대한기계학회 추계학술대회, 11월 11-14일, ICC제주, 2026년.",
         "[2] 최정욱*, 노도훈, 안종석, 이율리, 하창완, 강화학습 기반 입력성형기를 이용한 전기차 구동계 안티저크 진동 억제, 2026년도 대한기계학회 추계학술대회, 11월 11-14일, ICC제주, 2026년.",
         "[3] 노도훈*, 안종석, 이율리, 최정욱, 하창완, 강건성과 지연시간 개선을 위한 UM NA ZV 기반의 Hybrid SPEI 입력 성형 제어 기법 연구, 2026년도 대한기계학회 추계학술대회, 11월 11-14일, ICC제주, 2026년."]
      ] },
    { date: "2026-09-14", cat: "언론보도", title: "국민대 KRONE, 전국 대학생 경진대회서 4개상 수상",
      image: { src: "assets/img/news/2026-09-krone.jpg", pos: "50% 85%" },
      links: [{ text: "중앙일보 기사", url: "https://www.joongang.co.kr/article/25461609" }],
      body: ["하창완 교수가 지도하는 국민대학교 기계공학부 무인항공기 제작 동아리 KRONE(크론)이 전국 대학생 경진대회에서 4개의 상을 받은 소식이 중앙일보에 보도되었습니다."] },
    { date: "2026-09-01", cat: "수상", title: "2026 KSME-SEMES 오픈 이노베이션 챌린지 장려상",
      image: { src: "assets/img/news/2026-09-ksme-semes-award.jpg", pos: "50% 17%" },
      links: [{ text: "뉴스티앤티 기사", url: "https://www.newstnt.com/news/articleView.html?idxno=723316" },
              { text: "국민대학교 소식", url: "https://www.kookmin.ac.kr/comm/board/user/be8e117863cfd580d7ed5931a799207c/view.do?currentPageNo=5&searchTy=0000&searchValue=&dataSeq=1077124&parentSeq=1077124" }],
      summary: "AI 기반 웨이퍼 이송 로봇 모션 제어 기술로 전문가 그룹 장려상을 받았습니다. 로봇 끝단 진동을 수 µm 이하로 억제하는 것이 목표입니다.",
      body: [
        "하창완 교수가 이끄는 연구팀은 ‘AI 기반 웨이퍼 이송 로봇의 고정밀·저진동 자율최적화 모션제어 기술 개발’을 주제로 2026 KSME-SEMES 오픈 이노베이션 챌린지 전문가 그룹 장려상을 수상했다.",
        "고속으로 움직이는 웨이퍼 이송 로봇의 끝단 진동을 수 마이크로미터(μm) 이하로 억제하는 것을 목표로, 엔지니어가 수작업으로 조정하던 제어 설정값을 인공지능(AI)이 스스로 최적화하는 기술을 제안했다. 로봇의 움직임과 진동 특성 변화에 맞춰 동작을 최적화함으로써 이송 생산성을 높이고 균일한 성능을 유지하며, 실시간 상태 모니터링을 통해 장비 신뢰성 향상에도 기여할 것으로 기대된다.",
        "## 수상 정보",
        ["대회: 제11회 KSME-SEMES 오픈 이노베이션 챌린지 (전문가 그룹)",
         "팀명: 국민대 IRC Lab",
         "팀원: 하창완*, 노도훈, 이율리, 안종석, 최정욱"]
      ] },
    { date: "2026-04-23", cat: "학술발표", title: "2026년도 대한기계학회 동역학·제어·로봇 부문 춘계학술대회", album: "ksme-2026-spring",
      image: { src: "assets/img/news/2026-04-ksme-dcr-spring-conference.jpg", pos: "50% 0%" },
      summary: "4월 22-26일 경주 The K 호텔에서 열린 대한기계학회 동역학·제어·로봇 부문 춘계학술대회에서 포스터 발표 3편을 발표했습니다.",
      body: [
        "4월 22-26일 경주 The K 호텔에서 열린 2026년도 대한기계학회 동역학·제어·로봇 부문 춘계학술대회에서 포스터 발표 3편을 발표했습니다.",
        "하창완 교수는 학술대회 조직위원회에서 수석총무로 활동하였습니다.",
        "## 포스터발표 3건",
        ["[1] 안종석*, 노도훈, 최정욱, 이율리, 하창완, “잔류진동 억제를 위한 시간 지연 코사인 모션 프로파일의 영점배치 최적화,” 2026년도 대한기계학회 동역학·제어·로봇 부문 학술대회, 4월 22-26일, 경주, 2026년.",
         "[2] 노도훈*, 안종석, 최정욱, 이율리, 하창완, “강건성과 지연시간 개선을 위한 UM NA ZV 기반의 Hybrid 입력 성형 제어 기법 연구,” 2026년도 대한기계학회 동역학·제어·로봇 부문 학술대회, 4월 22-26일, 경주, 2026년.",
         "[3] 최정욱*, 안종석, 노도훈, 이율리, 하창완, “주파수 강건성 향상 및 오버슈트 저감을 위한 강화학습 기반 3-임펄스 입력 성형기 설계,” 2026년도 대한기계학회 동역학·제어·로봇 부문 학술대회, 4월 22-26일, 경주, 2026년."]
      ] }
  ],

  /* ---------------- Gallery (사진 앨범) ----------------
     앨범 하나 = 행사 하나. 날짜가 최근인 앨범부터 카드로 표시되고, 카드를 누르면 그 앨범의 사진이 나옵니다.
     같은 날짜·같은 행사의 사진은 새 앨범을 만들지 말고 기존 앨범의 photos 에 추가하세요.
     id 는 영문·숫자·하이픈만.   date: "2026.11.11–14" 또는 "2026.12.10" 형식 (이 순서로 정렬됩니다)
     cat: 분류 (학회 / 수상 / 행사 ...)   place: 장소   text: 한 줄 설명
     emoji: 사진이 없는 앨범의 표지 이모티콘. 비워 두면 분류별 기본값 (학회 🎤, 수상 🏆, 행사 🎉, 그 밖 📷)
     photos: 사진 목록. 첫 장이 카드 표지가 되고 홈 '최근 활동'에도 쓰입니다.
     예) photos: ["assets/img/gallery/ksme-2026-fall-1.jpg", "assets/img/gallery/ksme-2026-fall-2.jpg"]
         설명·표지 위치를 정하려면 { src: "...jpg", caption: "포스터 발표", pos: "50% 30%" } 처럼 적습니다.
         pos 는 표지(가로로 긴 칸)에 보여 줄 위치: "가로% 세로%", 세로가 0% 면 사진 위쪽, 100% 면 아래쪽 */
  gallery: [
    { id: "christmas-tree-2026", cat: "행사", title: "연구실 크리스마스 트리 설치", date: "2026.12.10", place: "공학관 328호", text: "",
      photos: [{ src: "assets/img/gallery/2026-12-10-christmas-tree.jpg", pos: "50% 55%" }] },
    { id: "ksme-2026-fall", cat: "학회", title: "2026년도 대한기계학회 추계학술대회", date: "2026.11.11–14", place: "제주 ICC", text: "구두 발표 2편, 포스터 발표 3편",
      photos: [{ src: "assets/img/gallery/ksme-2026-fall-1.jpg", caption: "포스터 발표 (11월 13일)", pos: "50% 20%" }] },
    { id: "hiking-2026", cat: "행사", title: "연구실 단합 등산", date: "2026.06.18", place: "", text: "",
      photos: [{ src: "assets/img/gallery/2026-06-18-hiking.jpg", pos: "50% 50%" }] },
    { id: "ksme-2026-spring", cat: "학회", title: "2026년도 대한기계학회 춘계학술대회", date: "2026.04.22–26", place: "경주 The K 호텔", text: "동역학·제어·로봇 부문, 포스터 발표 3편",
      photos: [{ src: "assets/img/gallery/ksme-2026-spring-1.jpg", caption: "경주 첨성대 앞에서", pos: "50% 78%" }] },
    { id: "ksme-2025-fall", cat: "학회", title: "2025년도 대한기계학회 추계학술대회", date: "2025.12.10–13", place: "정선 강원랜드 컨벤션센터", text: "대한기계학회 창립 80주년 기념 학술대회",
      photos: [{ src: "assets/img/gallery/ksme-2025-fall-1.jpg", caption: "창립 80주년 기념 학술대회 포토부스", pos: "50% 2%" }] },
    { id: "urop-2025-summer", cat: "행사", title: "여름방학 UROP", date: "2025.07.23", place: "", text: "",
      photos: [{ src: "assets/img/gallery/2025-07-23-urop.jpg", caption: "전자 키트 실습", pos: "50% 30%" }] }
  ],

  /* ---------------- Join us ---------------- */
  join: {
    title: "대학원생 · 학부연구생 모집",
    en: "We are looking for graduate students (M.S. / Ph.D.) and undergraduate research students interested in dynamics, control and robotics.",
    ko: "이론을 넘어 실무까지 경험하고 싶은 열정 있는 학생들의 많은 지원을 기다립니다.",
    areas: ["Dynamics", "Control", "Robotics"],
    alpha: "알파프로젝트에 관심 있는 학생은 이메일로 연락 주세요."
  }
};
