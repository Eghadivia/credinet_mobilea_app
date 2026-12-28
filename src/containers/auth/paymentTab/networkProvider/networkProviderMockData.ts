import type { NetworkProviderItem } from "./networkProvider.types";

/** Mock network providers for the select-provider grid. */
export const NETWORK_PROVIDERS: NetworkProviderItem[] = [
  {
    id: "mtn",
    nameKey: "networkProviderMtnName",
    subtitleKey: "networkProviderMtnSubtitle",
  },
  {
    id: "airtel",
    nameKey: "networkProviderAirtelName",
    subtitleKey: "networkProviderAirtelSubtitle",
  },
  {
    id: "9mobile",
    nameKey: "networkProviderMobile9Name",
    subtitleKey: "networkProviderMobile9Subtitle",
  },
  {
    id: "glo",
    nameKey: "networkProviderGloName",
    subtitleKey: "networkProviderGloSubtitle",
  },
];
