// Generic smart app link. Share ONE URL: https://<domain>/app
// Installed: the OS opens the app and this never runs. Not installed:
// straight to the store. Page markup lives in lib/store-page.js.
import { pageResponse } from "../lib/store-page.js";

export async function onRequestGet() {
  return pageResponse();
}
