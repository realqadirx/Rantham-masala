"use client";

import { useSyncExternalStore } from "react";
import { createPersistentStore } from "./persistent-store";

// The most recent enquiry, for the "enquiry sent" page. It lives in sessionStorage,
// so it disappears when the tab closes. It is saved only after the server confirms
// the enquiry was sent.

const store = createPersistentStore("rantham.last-enquiry", {
  initial: null,
  sanitise: (saved) => (saved?.buyer && Array.isArray(saved.lines) ? saved : null),
  area: "sessionStorage",
});

export const saveLastEnquiry = (enquiry) => store.update(() => enquiry);

export const useLastEnquiry = () =>
  useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
