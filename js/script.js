const student = {name : "신동빈", grade : 2};
student.name

const list = ['HTML','CSS','JavaScript'];
list[0];
list.length;

const cardsBox = document.querySelector('#cards');
const filtersBox = document.querySelector('#filters');
const projectCount = document.querySelector('#projectCount');

const projects = [
    {data: '2026.09', tech:'HTML, CSS',
    title: '자기소개서', type: '웹사이트',
    summary: '시맨틱 태그로 구조를 잡고 CSS로 꾸민 첫 번째 페이지입니다.',
    learn: 'HTML 구조와 CSS 선택자',
    url: 'https://lamp09.github.io/Web_Practice/'},
    {data: '2026.09', tech:'HTML, CSS',
    title: '카페 랜딩 페이지', type: '웹사이트',
    summary: '가상 카페의 오픈 안내 페이지입니다. 메뉴 가격표와 신청 폼이 있습니다.',
    learn: '섹션 구성, 앵커 메뉴',
    url: 'https://lamp09.github.io/CafePage/'},
    {data: '2026.10', tech:'HTML, CSS',
    title: '숫자 맞추기 게임', type: '게임',
    summary: '1 부터 100 사이의 숫자를 5번의 기회 안에 맞히는 게임입니다.',
    learn: 'Math.random, 입력 읽기, 남은 기회 관리',
    url: 'https://lamp09.github.io/number-guess/'},
    {data: '2026.10', tech:'HTML, CSS',
    title: 'Todo-list', type: '앱',
    summary: '할 일을 입력해 추가하고, 남은 개수를 보며 완료 항목을 지웁니다.',
    learn: '배열로 목록 관리, 항목 삭제',
    url: 'https://lamp09.github.io/2026_TodoList.ver2/'},
    {data: '2026.11', tech:'HTML, CSS',
    title: '퀴즈 게임', type: '게임',
    summary: '객체 배열로 만든 문제판으로 4 지선다 문제를 풀고 정답을 확인합니다.',
    learn: '객체 배열, 반복문, 정답 비교',
    url: 'https://lamp09.github.io/2026-NumberGuess/'},
    {data: '2026.11', tech:'HTML, CSS',
    title: '카페 키오스크', type: '앱',
    summary: '메뉴를 눌러 주문을 담고 총 수량과 결제금액을 확인합니다.',
    learn: '장바구니 배열, 합계 계산, localStorage 저장',
    url: 'https://lamp09.github.io/cafeKiosk/'},
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', title: '나만의 명함만들기', type: '앱',
    summary: '기본 정보와 연락처, 한줄 소개를 작성하고 나만의 명함을 제작합니다.',
    learn: '섹션 구성, 정보 입력란 구성',
    url: 'https://lamp09.github.io/business-card/' },
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', title: '오늘의 운세', type: '웹사이트',
    summary: '오늘 하루의 운세를 확인하는 웹사이트 입니다.',
    learn: '섹션 구성, 목록 생성 및 삭제, 체크, 랜덤 리스트',
    url: 'https://lamp09.github.io/Today-s-Luck/' },
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', title: '자기소개서', type: '웹사이트',
    summary: '이름, 학과, 사용가능한 언어, 수상 내역 등을 기입한 자기소개서입니다.',
    learn: '섹션 구성, 날짜 및 시간',
    url: 'https://lamp09.github.io/Web_Practice/' },
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', title: '자기소개서', type: '웹사이트',
    summary: '이름, 학과, 사용가능한 언어, 수상 내역 등을 기입한 자기소개서입니다.',
    learn: '섹션 구성, 날짜 및 시간',
    url: 'https://lamp09.github.io/Web_Practice/' }
];

function makeCard(p) {
    const a= document.createElement('a');
    a.className = 'card';
    a.href = p.url;
    a.target = '_blank';
    a.rel = 'noopener';

    const top = document.createElement('div');
    top.className = 'card-top';
    const date = document.createElement('span');
    date.className = 'date'
    date.textContent = p.date;
    const tech = document.createElement('span');
    tech.textContent = p.tech;
    top.append(date, tech);

    const h3 = document.createElement('h3');
    h3.textContent = p.title;

    const sum = document.createElement('p');
    sum.className = 'sum';
    sum.textContent = p.summary;

    const learn = document.createElement('p');
    learn.className = 'learn';
    const b = document.createElement('b');
    b.textContent = '배운 것';
    learn.append(b, p.learn);

    const go = document.createElement('span');
    go.className = 'go';
    go.textContent = '페이지 보기';

    a.append(top, h3, sum, learn, go);
    return a;
}

 
function showCards(type) {
    cardsBox.innerHTML = '';
    for (let i = 0; i < projects.length; i++) {
        if (type == '전체' || projects[i].type === type) {
            cardsBox.appendChild(makeCard(projects[i]));
        }
    }
    const buttons = filtersBox.querySelectorAll('button');
    for (let i = 0; i < buttons.length; i++) {
        const isSelceted = buttons[i].dataset.type === type;
        buttons[i].setAttribute('aria-pressed', isSelceted ? 'true' : 'false');
    }
}


function makeFilters() {
    const types = ['전체'];
    for (let i = 0; i < projects.length; i++) {
        if (!types.includes(projects[i].type)) types.push(projects[i].type);
    }
    types.forEach(function (type) {
        let n = 0;
        for (let i = 0; i < projects.length; i++) {
            if (type === '전체' || projects[i].type === type) n++;
        }
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter';
        btn.dataset.type = type;
        btn.textContent = type + ' ' + n;
        btn.addEventListener('click', function () { showCards(type);});
        filtersBox.appendChild(btn);
    });
}
projectCount.dataset.to = projects.length;
projectCount.textContent = projects.length;

const counters = document.querySelectorAll('.count');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUp(el) {
    const to = parseFloat(el.dataset.to);
    const start = performance.now();
    const time = 1400;
    function step(now) {
    const t = Math.min((now - start) / time, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(to * eased);
    if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}
if (!reduce && 'IntersectionObserver' in window) {
    counters.forEach(function (el) { el.textContent = 0; });
    const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
    if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); }});}, { threshold: 0.6 });
        counters.forEach(function (el) { io.observe(el); });
}



makeFilters();
showCards('전체');
