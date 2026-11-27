"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { money, pricing, regionIds, type RegionId } from "@/config";

// One country choice for the whole homepage: the program tabs, pricing,
// calculator and contact form all follow it. The page is built for Australia,
// then switches after load if the visitor chose a country before or their
// time zone is in the US or Canada. Time zone, not browser language: many
// Australians browse with their language set to US English.

const STORAGE_KEY = "region";

const CA_ZONE =
  /^America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Swift_Current|Moncton|Glace_Bay|Goose_Bay|Whitehorse|Dawson|Dawson_Creek|Fort_Nelson|Creston|Yellowknife|Inuvik|Cambridge_Bay|Rankin_Inlet|Resolute|Iqaluit|Atikokan|Coral_Harbour|Blanc-Sablon|Nipigon|Thunder_Bay|Rainy_River|Pangnirtung)$/;
const US_ZONE =
  /^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak|Boise|Detroit|Menominee|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+)|Pacific\/Honolulu)$/;

function detect(): RegionId {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (CA_ZONE.test(zone)) return "ca";
    if (US_ZONE.test(zone)) return "us";
  } catch {}
  return "au";
}

function stored(): RegionId | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return regionIds.includes(value as RegionId) ? (value as RegionId) : null;
  } catch {
    return null;
  }
}

type RegionState = { region: RegionId; setRegion: (r: RegionId) => void };

const RegionContext = createContext<RegionState>({ region: "au", setRegion: () => {} });

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const [region, setState] = useState<RegionId>("au");

  useEffect(() => {
    setState(stored() ?? detect());
  }, []);

  const setRegion = useCallback((r: RegionId) => {
    setState(r);
    try {
      localStorage.setItem(STORAGE_KEY, r);
    } catch {}
  }, []);

  return <RegionContext.Provider value={{ region, setRegion }}>{children}</RegionContext.Provider>;
}

export const useRegion = () => useContext(RegionContext);

/** A link that switches the page to a country and jumps to its pricing. */
export function RegionLink({
  region,
  className,
  children,
}: {
  region: RegionId;
  className?: string;
  children: React.ReactNode;
}) {
  const { setRegion } = useRegion();
  return (
    <a href="#pricing" className={className} onClick={() => setRegion(region)}>
      {children}
    </a>
  );
}

/** The hourly rate in the visitor's currency, for use in server-rendered copy. */
export function RegionRate() {
  const { region } = useRegion();
  return <>{money(pricing.regions[region].hourlyRate, region)}</>;
}
