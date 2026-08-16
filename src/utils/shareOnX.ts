import { LilIdentity } from "./generateIdentity";

export function shareOnX(identity: LilIdentity) {
  const text =
    `I just entered the Lilverse Portal 👁️

Lil ID #${identity.id}

Origin: ${identity.origin}
Aura: ${identity.aura}
Rank: ${identity.rank}

Ready for the Robinhood Chain free mint.

@LilverseHQ`;

  window.open(
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      text
    )}`,
    "_blank"
  );
}