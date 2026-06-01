import {
  sortingBtnRecentEl,
  sortingBtnRelevantEl,
  jobListSearchEl,
  searchInputEl,
  searchFormEl,
  state,
  spinnerSearchEl,
  baseApiUrl,
  numberEl,
  getData,
} from "../common.js";
import renderError from "./Error.js";
import renderSpinner from "./Spinner.js";
import renderJobList from "./jobListRender.js";
import renderPagingbtn from "./pagination.js";

async function submitHandeler(event) {
  event.preventDefault();

  // restart list for search
  jobListSearchEl.innerHTML = "";

  //get input search text
  const searchText = searchInputEl.value;

  //reset sort button
  sortingBtnRecentEl.classList.remove("sorting__button--active");
  sortingBtnRelevantEl.classList.add("sorting__button--active");

  //validation
  const forbiddenPattern = /[0-9]/;
  const patternMatch = forbiddenPattern.test(searchText);
  if (patternMatch) {
    renderError("Your search may not contain number");
    return;
  }

  searchInputEl.blur();

  state.currentPage = 1;
  // renderPagingbtn(); befor

  renderSpinner("search");

  //get data from server
  try {
    const data = await getData(baseApiUrl);
    renderSpinner("search");
    const { jobItems } = data;

    const searchTextLower = searchText.toLowerCase();

    //Update State
    state.searchJobItems = jobItems.filter(
      (job) =>
        job.title.toLowerCase().includes(searchTextLower) ||
        job.company.toLowerCase().includes(searchTextLower) ||
        job.description.toLowerCase().includes(searchTextLower),
    );

    if (state.searchJobItems.length <= 0) {
      state.searchJobItems = jobItems;
    }

    numberEl.textContent = state.searchJobItems.length;
    renderJobList();
  } catch (error) {
    renderSpinner("search");
    renderError(error);
  }
  renderPagingbtn();
}

searchFormEl.addEventListener("submit", submitHandeler);
