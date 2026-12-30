// 작업 분야별 필터 기능
const projectGrid = document.querySelector(".project-grid");
const projectCards = document.querySelectorAll(".project-card");
const filterButtons = document.querySelectorAll(".work-filter button");
const filterStatus = document.querySelector(".filter-status");

function showProjects(category) {
  let visibleCount = 0;

  filterButtons.forEach(function (button) {
    const isSelected = button.dataset.category === category;
    button.setAttribute("aria-pressed", String(isSelected));
  });

  projectCards.forEach(function (card) {
    const isMatch = category === "all" || card.dataset.category === category;
    card.hidden = !isMatch;
    if (isMatch) {
      visibleCount += 1;
    }
  });

  projectGrid.classList.toggle("is-filtered", category !== "all");
  filterStatus.textContent = visibleCount + "개 작업을 표시합니다.";
}

// 각 필터 버튼에 작업 개수를 표시하고 클릭 이벤트 연결
filterButtons.forEach(function (button) {
  const category = button.dataset.category;
  let matchCount = 0;

  projectCards.forEach(function (card) {
    if (category === "all" || card.dataset.category === category) {
      matchCount += 1;
    }
  });

  button.querySelector("span").textContent = String(matchCount);
  button.addEventListener("click", function () {
    showProjects(category);
  });
});

// 전체 작업 개수 표시
document.querySelectorAll("[data-project-total]").forEach(function (el) {
  el.textContent = String(projectCards.length);
});

// 필터로 숨겨진 작업의 바로가기 링크 클릭 시 전체 보기로 복원
document.querySelectorAll('a[href^="#project-"]').forEach(function (link) {
  link.addEventListener("click", function () {
    const targetId = link.getAttribute("href").slice(1);
    const targetCard = document.getElementById(targetId);
    if (targetCard && targetCard.hidden) {
      showProjects("all");
    }
  });
});
