export interface LilIdentity {
  origin: string;
  aura: string;
  rank: string;
  id: number;
  integrity: number;
}

const origins = [
  "Neo District",
  "Portal X",
  "Dream Sector",
  "Arcadia",
  "Genesis Core",
  "Echo Realm",
];

const auras = [
  "Void",
  "Neon",
  "Solar",
  "Cyber",
  "Nova",
  "Celestial",
];

const ranks = [
  "Genesis",
  "Rare",
  "Epic",
  "Legendary",
  "Mythic",
];

function pick<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export function generateIdentity(): LilIdentity {
  return {
    origin: pick(origins),
    aura: pick(auras),
    rank: pick(ranks),
    id: Math.floor(1000 + Math.random() * 9000),
    integrity: Math.floor(80 + Math.random() * 21),
  };
}