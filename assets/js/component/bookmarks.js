import {
  state,
  bookmarksBtnEl,
  jobDetailsEl,
  jobListBookmarksEl,
} from "../common.js";
import renderJobList from "./jobListRender.js";

function mouseEnterHandler() {
  bookmarksBtnEl.classList.add("bookmarks-btn--active");
  jobListBookmarksEl.classList.add("job-list--visible");
  renderJobList("bookMarks");
}

function mouseLeaveHandler() {
  bookmarksBtnEl.classList.remove("bookmarks-btn--active");
  jobListBookmarksEl.classList.remove("job-list--visible");
}

function clickHandler(event) {
  if (!event.target.className.includes("bookmark")) return;
  if (
    state.bookMarkJobItem.some(
      (bookMark) => bookMark.id === state.activeJobItem.id,
    )
  ) {
    state.bookMarkJobItem = state.bookMarkJobItem.filter(
      (b) => b.id !== state.activeJobItem.id,
    );
  } else {
    state.bookMarkJobItem.push(state.activeJobItem);
  }

  //localStorage
  localStorage.setItem(
    "bookmarkJobItem",
    JSON.stringify(state.bookMarkJobItem),
  );

  renderJobList("search");
}

jobDetailsEl.addEventListener("click", clickHandler);
bookmarksBtnEl.addEventListener("mouseenter", mouseEnterHandler);
bookmarksBtnEl.addEventListener("mouseleave", mouseLeaveHandler);
