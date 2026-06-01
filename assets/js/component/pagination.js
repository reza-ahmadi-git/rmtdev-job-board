import {
  state,
  paginationEl,
  paginationBtnNextEl,
  paginationBtnBackEl,
  paginationNumberNextEl,
  paginationNumberBackEl,
  itemSizePerPage,
} from "../common.js";
import renderJobList from "./jobListRender.js";

function paggingHandler(event) {
  const clickedButton = event.target.closest(".pagination__button");
  if (!clickedButton) return;
  const nextPage = clickedButton.className.includes("--next") ? true : false;
  nextPage ? state.currentPage++ : state.currentPage--;
  renderJobList();
  renderPagingbtn();
}

paginationEl.addEventListener("click", paggingHandler);

function renderPagingbtn() {
  if (state.currentPage >= 2) {
    paginationBtnBackEl.classList.remove("pagination__button--hidden");
  } else {
    paginationBtnBackEl.classList.add("pagination__button--hidden");
  }
  const end = state.searchJobItems.length - state.currentPage * itemSizePerPage;
  if (end <= 0) {
    paginationBtnNextEl.classList.add("pagination__button--hidden");
  } else {
    paginationBtnNextEl.classList.remove("pagination__button--hidden");
  }

  paginationNumberBackEl.textContent = state.currentPage - 1;
  paginationNumberNextEl.textContent = state.currentPage + 1;

  paginationBtnBackEl.blur();
  paginationBtnNextEl.blur();
}

export default renderPagingbtn;
