"use client";

import { useEffect } from "react";
import { initPortfolio } from "@/lib/portfolio";

/* Starts every animation and interaction once the page is in the browser. */
export default function Effects() {
  useEffect(() => initPortfolio(), []);
  return null;
}
