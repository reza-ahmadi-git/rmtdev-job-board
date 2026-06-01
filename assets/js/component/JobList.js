import {
  jobListSearchEl,
  jobDetailsContentEl,
  spinnerJobDetailsEl,
  baseApiUrl,
  getData,
  state,
  jobListBookmarksEl,
} from "../common.js";
import renderSpinner from "./Spinner.js";
import renderJobDetails from "./jobDetails.js";

async function clickHandeler(event) {
  event.preventDefault();
  const jobItemEl = event.target.closest(".job-item");

  document
    .querySelectorAll(".job-item--active")
    .forEach((item) => item.classList.remove("job-item--active"));

  jobItemEl.classList.add("job-item--active");

  jobDetailsContentEl.innerHTML = "";

  renderSpinner("jobList");

  const jobId = jobItemEl.children[0].getAttribute("href");

  history.pushState(null, "", `/#${jobId}`);

  //get data from server

  try {
    const data = await getData(baseApiUrl);

    const { jobItems } = data;
    renderSpinner("jobList");
    jobItems.forEach((item) => {
      if (item.id == jobId) {
        state.activeJobItem = item;
        renderJobDetails(item);
      }
    });
  } catch (error) {
    renderSpinner("jobList");
    renderError(error);
  }
}

jobListSearchEl.addEventListener("click", clickHandeler);
jobListBookmarksEl.addEventListener("click", clickHandeler);
