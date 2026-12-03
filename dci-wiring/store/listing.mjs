// A18. Listing manifest for the store submit flow. No submit is sent.

import { readFileSync } from "node:fs";

export function readListing(path) {
  const listing = JSON.parse(readFileSync(path, "utf8"));
  if (listing.name !== "digitalcurrensy.com") {
    throw new Error("name");
  }
  if (listing.price !== null) {
    throw new Error("price");
  }
  if (listing.price_reason !== "FOUNDER_FILL") {
    throw new Error("price_reason");
  }
  if (listing.submit_sent !== false || listing.network !== false) {
    throw new Error("submit");
  }
  return { ...listing, sent: false };
}
