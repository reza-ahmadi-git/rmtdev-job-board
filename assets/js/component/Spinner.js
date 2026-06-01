import { spinnerSearchEl, spinnerJobDetailsEl } from "../common.js";

function renderSpinner(witchSpinner) {
  const spinnerEl =
    witchSpinner == "search" ? spinnerSearchEl : spinnerJobDetailsEl;
  spinnerEl.classList.toggle("spinner--visible");
}

export default renderSpinner;
