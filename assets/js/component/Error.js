import { errorEl, errorTextEl, defaultDisplayTime } from "../common.js";

function renderError(message) {
  errorTextEl.textContent = message;
  errorEl.classList.add("error--visible");
  setInterval(() => {
    errorEl.classList.remove("error--visible");
  }, defaultDisplayTime);
}

export default renderError;
