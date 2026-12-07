"use client";

import { useState } from "react";
import CampaignFrame from "./CampaignFrame";
import { CAMPAIGNS } from "../data/campaigns";

// the brands along the foot of the work page's banner, each showing one film of
// its campaign: `film` is its place in the campaign (the first by default) and
// `thumb` the second its poster is taken from
const BRANDS = [
  { key: "helium", name: "Helium", logo: "/logos/helium%20logo%20-new.webp", film: 2, thumb: 38 },
  { key: "vyapar", name: "Vyapar", logo: "/logos/vyapar.png" },
  { key: "platinumrx", name: "PlatinumRx", logo: "/featured%20works/logo-platinumrx.webp" },
  { key: "apnamart", name: "ApnaMart", logo: "/featured%20works/logo-apnamart.webp" },
  { key: "ivyhomes", name: "Ivy Homes", logo: "/logos/ivy-homes.webp" },
];

export default function WorkHero() {
  const [active, setActive] = useState(BRANDS[0].key);
  const campaign = CAMPAIGNS[active];
  const { film = 0, thumb } = BRANDS.find((b) => b.key === active);
  const title = `${campaign.title} - ${campaign.by}`;

  return (
    <div className="wk-reel">
      <div className="wk-screen">
        {/* keyed by brand, so switching stops whatever was playing */}
        <CampaignFrame
          key={active}
          frame={{ ...campaign.frames[film], alt: title, thumb }}
          title={title}
          muted={active === "vyapar"}
          useHls={active === "vyapar"}
        />
      </div>
      <div className="wk-brands" role="group" aria-label="Choose a brand's film">
        {BRANDS.map((b) => (
          <button
            key={b.key}
            type="button"
            className="wk-brand"
            aria-pressed={active === b.key}
            onClick={() => setActive(b.key)}
          >
            <img src={b.logo} alt={b.name} />
          </button>
        ))}
      </div>
    </div>
  );
}
