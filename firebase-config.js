// === Firebase 설정 파일 ===
// Firebase 콘솔 > 프로젝트 설정 > "내 앱" 섹션에서 복사한 값을 아래에 그대로 붙여넣으세요.
// 이 파일 이름을 firebase-config.js 로 바꾼 뒤 index.html과 같은 폴더에 두세요.

const firebaseConfig = {
    apiKey: "AIzaSyCJoYQaYGXv23ymLQ85QRsrr8fhbioCpE8",
    authDomain: "gawon-sports.firebaseapp.com",
    projectId: "gawon-sports",
    storageBucket: "gawon-sports.firebasestorage.app",
    messagingSenderId: "1070203079556",
    appId: "1:1070203079556:web:73881fab7e51d62298abd1",
    databaseURL: "https://gawon-sports-default-rtdb.asia-southeast1.firebasedatabase.app"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const auth = firebase.auth();
