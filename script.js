/* 연락처 버튼 클릭 시 이름 변경 + 모달 열기/닫기 */
const btn = document.querySelector('#contactBtn');
const title = document.querySelector('h1');
const modal = document.querySelector('#modal');
const closeBtn = document.querySelector('#closeBtn');

btn.addEventListener('click', () => {
    title.textContent = '반가워용~👋';
    modal.classList.add('is-open'); // 모달 열기
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('is-open'); // 모달 닫기
});

modal.addEventListener('click', (e) => {
    // 배경(.modal)을 직접 클릭했을 때만 닫기 (안쪽 박스는 제외)
    if (e.target === modal) modal.classList.remove('is-open');
});
