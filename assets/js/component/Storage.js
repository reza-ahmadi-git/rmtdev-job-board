import { state } from "../common.js";
const storageJobItem = localStorage.getItem("bookmarkJobItem");
if (storageJobItem) {
  state.bookMarkJobItem = JSON.parse(storageJobItem);
}
