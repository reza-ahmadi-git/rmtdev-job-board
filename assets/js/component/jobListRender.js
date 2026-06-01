import {
  jobListSearchEl,
  state,
  itemSizePerPage,
  jobListBookmarksEl,
} from "../common.js";
function renderJobList(whichJobList = "search") {
  const jobListEl =
    whichJobList === "search" ? jobListSearchEl : jobListBookmarksEl;
  jobListEl.innerHTML = "";
  let jobItems;
  if (whichJobList === "search") {
    jobItems = state.searchJobItems.slice(
      state.currentPage * itemSizePerPage - itemSizePerPage,
      state.currentPage * itemSizePerPage,
    );
  } else {
    jobItems = state.bookMarkJobItem;
  }

  jobItems.forEach((jobItem) => {
    const jobItemHtml = `
            <li class="job-item ${state.activeJobItem.id === jobItem.id ? "job-item--active" : ""}">
                        <a class="job-item__link" href="${jobItem.id}">
                            <div class="job-item__badge">${jobItem.badgeLetters}</div>
                            <div class="job-item__middle">
                                <h3 class="third-heading">${jobItem.title}</h3>
                                <p class="job-item__company">${jobItem.company}</p>
                                <div class="job-item__extras">
                                    <p class="job-item__extra"><i class="fa-solid fa-clock job-item__extra-icon"></i>${jobItem.duration}</p>
                                    <p class="job-item__extra"><i class="fa-solid fa-money-bill job-item__extra-icon"></i> ${jobItem.salary}</p>
                                    <p class="job-item__extra"><i class="fa-solid fa-location-dot job-item__extra-icon"></i> ${jobItem.location}</p>
                                </div>
                            </div>
                            <div class="job-item__right">
                                <i class="fa-solid fa-bookmark job-item__bookmark-icon"></i>
                                <time class="job-item__time daysAgo">${jobItem.daysAgo} <small>daysAgo</small></time>
                            </div>
                        </a>
                    </li>
            `;
    jobListEl.insertAdjacentHTML("beforeend", jobItemHtml);
  });
}

export default renderJobList;
