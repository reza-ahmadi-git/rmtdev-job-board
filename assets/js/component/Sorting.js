import {
  sortingBtnRecentEl,
  sortingBtnRelevantEl,
  sortingEl,
  state,
} from "../common.js";
import renderJobList from "./jobListRender.js";
import renderPagingbtn from "./pagination.js";
function clickHandler(event) {
  const clickButtonEl = event.target.closest(".sorting__button");
  if (!clickButtonEl) {
    return;
  }
  state.currentPage = 1;
  renderPagingbtn();
  const recent = clickButtonEl.className.includes("--recent") ? true : false;

  if (recent) {
    sortingBtnRecentEl.classList.add("sorting__button--active");
    sortingBtnRelevantEl.classList.remove("sorting__button--active");
    state.searchJobItems.sort((a, b) => {
      return a.daysAgo - b.daysAgo;
    });
  } else {
    sortingBtnRecentEl.classList.remove("sorting__button--active");
    sortingBtnRelevantEl.classList.add("sorting__button--active");
    state.searchJobItems.sort((a, b) => {
      return b.relevanceScore - a.relevanceScore;
    });
  }
  renderJobList();
}

sortingEl.addEventListener("click", clickHandler);
