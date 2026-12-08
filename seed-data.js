// === 초기 데이터 심기 스크립트 ===
// 사용법: index.html을 브라우저로 연 뒤, 개발자도구(F12) > Console 탭에 아래 함수를 붙여넣고 Enter.
// seedMatches() 를 실행하면 가원중 대진표+경기일정표 내용이 Firebase에 한 번만 입력됩니다.
// 이미 데이터가 있는 상태에서 다시 실행하면 중복 입력되니, 초기 1회만 사용하세요.

const seedMatches = () => {
  const matches = [
    // ===== 2학년 농구 예선 =====
    { grade: "2학년", stage: "예선", group: "A", matchNo: 1, date: "12/17(목)", period: 2, team1: "1반", team2: "5반", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "예선", group: "B", matchNo: 2, date: "12/17(목)", period: 3, team1: "2반", team2: "3반", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "예선", group: "A", matchNo: 3, date: "12/18(금)", period: 1, team1: "5반", team2: "6반", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "예선", group: "B", matchNo: 4, date: "12/18(금)", period: 5, team1: "2반", team2: "4반", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "예선", group: "B", matchNo: 5, date: "12/21(월)", period: 1, team1: "3반", team2: "4반", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "예선", group: "A", matchNo: 6, date: "12/21(월)", period: 3, team1: "1반", team2: "6반", score1: null, score2: null, status: "scheduled" },

    // ===== 1학년 농구 예선 =====
    { grade: "1학년", stage: "예선", group: "A", matchNo: 1, date: "12/17(목)", period: 1, team1: "2반", team2: "5반", score1: null, score2: null, status: "scheduled" },
    { grade: "1학년", stage: "예선", group: "B", matchNo: 2, date: "12/17(목)", period: 6, team1: "1반", team2: "4반", score1: null, score2: null, status: "scheduled" },
    { grade: "1학년", stage: "예선", group: "A", matchNo: 3, date: "12/18(금)", period: 2, team1: "2반", team2: "3반", score1: null, score2: null, status: "scheduled" },
    { grade: "1학년", stage: "예선", group: "B", matchNo: 4, date: "12/18(금)", period: 6, team1: "4반", team2: "1반", score1: null, score2: null, status: "scheduled" },
    { grade: "1학년", stage: "예선", group: "A", matchNo: 5, date: "12/21(월)", period: 4, team1: "3반", team2: "5반", score1: null, score2: null, status: "scheduled" },

    // ===== 4강 / 3,4위전 / 결승 (대진팀 미정 - 예선 종료 후 관리자가 채워넣음) =====
    { grade: "1학년", stage: "4강", group: "-", matchNo: 1, date: "12/22(화)", period: 3, team1: "미정", team2: "미정", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "4강", group: "-", matchNo: 1, date: "12/22(화)", period: 5, team1: "미정", team2: "미정", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "4강", group: "-", matchNo: 2, date: "12/23(수)", period: 3, team1: "미정", team2: "미정", score1: null, score2: null, status: "scheduled" },
    { grade: "1학년", stage: "4강", group: "-", matchNo: 2, date: "12/23(수)", period: 4, team1: "미정", team2: "미정", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "3,4위전", group: "-", matchNo: 1, date: "12/28(월)", period: 3, team1: "미정", team2: "미정", score1: null, score2: null, status: "scheduled" },
    { grade: "1학년", stage: "3,4위전", group: "-", matchNo: 1, date: "12/28(월)", period: 4, team1: "미정", team2: "미정", score1: null, score2: null, status: "scheduled" },
    { grade: "2학년", stage: "결승", group: "-", matchNo: 1, date: "12/28(월)", period: 5, team1: "미정", team2: "미정", score1: null, score2: null, status: "scheduled" },
    { grade: "1학년", stage: "결승", group: "-", matchNo: 1, date: "12/28(월)", period: 6, team1: "미정", team2: "미정", score1: null, score2: null, status: "scheduled" },
  ];

  const ref = db.ref("matches");
  matches.forEach(m => ref.push(m));
  console.log(matches.length + "개 경기 데이터가 입력되었습니다. Firebase 콘솔의 Realtime Database에서 확인하세요.");
};

// 콘솔에서 바로 실행하려면:
// seedMatches()
