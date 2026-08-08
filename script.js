/*
💌 편지 내용 입력하는 곳
여기만 수정하면 됩니다!
name = 편지를 쓴 사람
title = 편지 제목
content = 편지 내용
signature = 마지막 서명
*/

const letters = [

{
    name: "서해",
    title: "륵형에게 💌",
    content: `륵햄!


군대 간다고 했을 때
생각보다 실감이 안 났는데
이렇게 편지를 쓰고 있으니까
진짜 군인이 된 게 느껴진다 ㅋㅋ
처음에는 힘든 일도 많겠지만
너라면 잘 해낼 거라고 생각해.

힘들 때 이 편지 꼭 다시 읽어봐!

항상 응원하고 있을게 ❤️`,

    signature: "From. 민지"
},


{
    name: "박준호",
    title: "우리 지이닝에게",
    content: `야 지이닝.


군대 생활 어때?
아직도 아침마다 일어나기 힘드냐 ㅋㅋ
그래도 건강하게 잘 지내고
밥 잘 챙겨 먹어라.

휴가 나오면 맛있는 거 먹자.

몸 건강히 잘 지내고 있어라!`,

    signature: "From. 준호"
},


{
    name: "수빈",
    title: "보고 싶은 지이닝에게",
    content: `지이닝아 💚


벌써 이렇게 편지를 쓰는 날이 오네.
가끔 힘든 날도 있겠지만
하루하루 지나가다 보면
어느새 시간이 많이 지나 있을 거야.

우리는 여기서
항상 네 편이야.

건강하게 잘 지내고
휴가 나오면 꼭 만나자!`,

    signature: "From. 수빈"
},


/*
========================================
아래처럼 계속 추가하면 됩니다.
========================================

{
    name: "친구 이름",
    title: "편지 제목",
    content: `여기에 편지 내용을 적으세요.`,
    signature: "From. 친구 이름"
},

*/


];
/* ========================================
편지 봉투 만들기
======================================== */

const letterGrid = document.getElementById("letterGrid");

letters.forEach((letter, index) => {

const wrapper = document.createElement("div");

wrapper.className = "envelope-wrapper";

wrapper.onclick = () => openLetter(index);


wrapper.innerHTML = `

    <div class="envelope">

        <div class="letter-inside">
            To. 지이닝
        </div>

        <div class="flap"></div>

    </div>

    <div class="envelope-name">
        ${letter.name}
    </div>

    <div class="envelope-number">
        LETTER #${String(index + 1).padStart(2, "0")}
    </div>

`;


letterGrid.appendChild(wrapper);


});
/* ========================================
편지 열기
======================================== */

function openLetter(index) {

const letter = letters[index];

document.getElementById("letterFrom").innerText =
    `FROM. ${letter.name}`;

document.getElementById("letterTitle").innerText =
    letter.title;

document.getElementById("letterContent").innerText =
    letter.content;

document.getElementById("letterSignature").innerText =
    letter.signature;


document.getElementById("letterModal")
    .classList.add("active");

document.body.style.overflow = "hidden";


}
/* ========================================
편지 닫기
======================================== */

function closeLetter() {

document.getElementById("letterModal")
    .classList.remove("active");

document.body.style.overflow = "auto";


}
/* ========================================
첫 화면에서 편지함으로 이동
======================================== */

function scrollToLetters() {

document.getElementById("letters-section")
    .scrollIntoView({
        behavior: "smooth"
    });


}
/* ========================================
ESC 키로 편지 닫기
======================================== */

document.addEventListener("keydown", function(event) {

if (event.key === "Escape") {
    closeLetter();
}


});