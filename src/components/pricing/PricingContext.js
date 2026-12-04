"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { offerEndsAt } from "@/data/pricing";

const PricingContext = createContext(null);

export const usePricing = () => useContext(PricingContext);

// Shares the chosen currency, chosen package and offer status across the pricing page.
export function PricingProvider({ children }) {
  const [currency, setCurrency] = useState("INR");
  const [interest, setInterest] = useState("");
  const [offerActive, setOfferActive] = useState(true);

  // Checked in the browser, so the offer ends on time without redeploying.
  useEffect(() => {
    setOfferActive(Date.now() < new Date(offerEndsAt).getTime());
  }, []);

  return (
    <PricingContext.Provider value={{ currency, setCurrency, interest, setInterest, offerActive }}>
      {children}
    </PricingContext.Provider>
  );
}
