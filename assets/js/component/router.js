import { jobDetailsContentEl, baseApiUrl, getData, state } from "../common.js";
import renderSpinner from "./Spinner.js";
import renderJobDetails from "./jobDetails.js";
import renderError from "./Error.js";
async function loadHandler() {
  const id = window.location.hash.substring(1);
  if (id) {
    jobDetailsContentEl.innerHTML = "";
    renderSpinner("jobList");
    try {
      const data = await getData(baseApiUrl);
      const { jobItems } = data;
      jobItems.forEach((item) => {
        if (item.id == id) {
          state.activeJobItem = item;
          renderJobDetails(item);
        }
      });
      renderSpinner("jobList");
    } catch (error) {
      renderSpinner("jobList");
      renderError(error);
    }
  }
}

window.addEventListener("DOMContentLoaded", loadHandler);
window.addEventListener("hashchange", loadHandler);
