/* Dutkyobot 공통 스크립트 — 헤더: 스크롤 위치에 따라 플로팅 스타일 전환
   두 레포(dai, quickmod)에 같은 파일을 둡니다. 수정하면 양쪽을 함께 맞춰 주세요. */
(function () {
    "use strict";
    var header = document.getElementById("site-header");
    if (!header) return;

    function update() {
        header.classList.toggle("is-floating", window.scrollY > 20);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
})();
