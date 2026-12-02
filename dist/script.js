// 모바일 메뉴
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".site-nav");

function setMenuOpen(isOpen) {
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  menu.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!menu.classList.contains("is-open"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 860 && menu.classList.contains("is-open")) {
    setMenuOpen(false);
  }
});

for (const link of menu.querySelectorAll("a")) {
  link.addEventListener("click", () => setMenuOpen(false));
}

// 프로젝트 카테고리
const filterButtons = document.querySelectorAll(".work-filter button");
const projectCards = Array.from(
  document.querySelectorAll(".project-grid .project-card"),
);
const filterStatus = document.querySelector(".filter-status");
const projectTotals = document.querySelectorAll("[data-project-total]");
const projectTotal = String(projectCards.length);

for (const total of projectTotals) {
  total.textContent = total.hasAttribute("data-project-total-padded")
    ? projectTotal.padStart(2, "0")
    : projectTotal;
}

function showProjects(category) {
  let count = 0;

  for (const button of filterButtons) {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.category === category),
    );
  }

  for (const card of projectCards) {
    card.hidden = category !== "all" && card.dataset.category !== category;
    if (!card.hidden) count += 1;
  }

  filterStatus.textContent = `${count}개 작업을 표시합니다.`;
}

for (const button of filterButtons) {
  const category = button.dataset.category;
  const count =
    category === "all"
      ? projectCards.length
      : projectCards.filter((card) => card.dataset.category === category).length;
  button.querySelector("span").textContent = String(count);
  button.addEventListener("click", () => showProjects(category));
}

// 필터로 숨은 프로젝트의 링크를 누르면 전체 목록으로 복귀
const projectLinks = document.querySelectorAll('a[href^="#project-"]');

for (const link of projectLinks) {
  link.addEventListener("click", () => {
    const projectId = link.hash.slice(1);
    const card = document.getElementById(projectId);
    if (card && card.hidden) showProjects("all");
  });
}
