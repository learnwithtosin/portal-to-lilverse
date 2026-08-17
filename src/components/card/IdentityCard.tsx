"use client";

import { LilIdentity } from "@/utils/generateIdentity";
import TraitChip from "./TraitChip";

type Props = {
    image: string;
    identity: LilIdentity;
};

export default function IdentityCard({
    image,
    identity,
}: Props) {
    const rarityColor: Record<string, string> = {
        Mythic: "#FBBF24",
        Legendary: "#F97316",
        Epic: "#A855F7",
        Rare: "#3B82F6",
        Genesis: "#22C55E",
    };

    return (
        <div
            id="identity-card"
            style={{
                width: "100%",
                maxWidth: 430,
                margin: "40px auto",
                padding: "clamp(20px, 4vw, 32px)",

                borderRadius: 30,

                background: `
                    radial-gradient(circle at top,#8B5CF622,transparent 35%),
                    radial-gradient(circle at bottom right,#38BDF822,transparent 40%),
                    linear-gradient(180deg,#241536,#121218)
                    `,

                border: "1px solid rgba(255,255,255,.08)",

                boxShadow:
                    "0 30px 80px rgba(124,58,237,.25)",
            }}
        >
            <div
                style={{
                    textAlign: "center",
                    marginBottom: 28,
                }}
            >
                <div
                    style={{
                        color: "#888",
                        fontSize: 13,
                        letterSpacing: 2,
                    }}
                >
                    LILVERSE IDENTITY
                </div>

                <h2
                    style={{
                        marginTop: 12,
                    }}
                >
                    Lil ID #{identity.id}
                </h2>
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <div
                    style={{
                        padding: 8,
                        boxShadow: "0 0 35px rgba(139,92,246,.45)",
                        borderRadius: "50%",

                        background:
                            "linear-gradient(45deg,#8B5CF6,#EC4899,#38BDF8)",
                    }}
                >
                    <img
                        src={image}
                        crossOrigin="anonymous"
                        alt="Lil Avatar"
                        draggable={false}
                        style={{
                            width: "min(180px, 38vw)",
                            height: "min(180px, 38vw)",
                            objectFit: "cover",
                            borderRadius: "50%",
                        }}
                    />
                </div>
            </div>

            <div
                style={{
                    marginTop: 18,
                    textAlign: "center",
                }}
            >
                <span
                    style={{
                        background: rarityColor[identity.rank],

                        padding: "8px 18px",

                        borderRadius: 999,

                        fontWeight: 700,

                        color: "#111",
                    }}
                >
                    {identity.rank}
                </span>
            </div>

            <div
                style={{
                    display: "grid",
                    gap: 14,
                    marginTop: 30,
                }}
            >
                <TraitChip
                    label="ORIGIN"
                    value={identity.origin}
                />

                <TraitChip
                    label="AURA"
                    value={identity.aura}
                />

                <TraitChip
                    label="PORTAL INTEGRITY"
                    value={`${identity.integrity}%`}
                />
            </div>

            <div
                style={{
                    marginTop: 30,

                    textAlign: "center",

                    color: "#888",

                    fontSize: 14,
                }}
            >
                Portal Generated Before Mint

                Robinhood Chain • August 2026
            </div>
        </div>
    );
}