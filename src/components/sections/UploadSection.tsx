"use client";

import { useRef, useState } from "react";
import Container from "../common/Container";
import PortalScanner from "../portal/PortalScanner";
import IdentityCard from "../card/IdentityCard";
import RevealSequence from "../portal/RevealSequence";
import { shareOnX } from "@/utils/shareOnX";
import { toPng } from "html-to-image";

import {
    generateIdentity,
    LilIdentity,
} from "@/utils/generateIdentity";

export default function UploadSection() {
    const inputRef = useRef<HTMLInputElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [fileName, setFileName] = useState("");

    const [loading, setLoading] = useState(false);
    const [finished, setFinished] = useState(false);

    const [identity, setIdentity] = useState<LilIdentity | null>(null);
    const [scanStep, setScanStep] = useState(0);

    function handleFile(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        const file = e.target.files?.[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {
            setSelectedImage(reader.result as string);

            setFileName(file.name);

            setLoading(false);
            setFinished(false);
            setIdentity(null);
        };

        reader.readAsDataURL(file);
    }

    function chooseAnother() {
        setFinished(false);
        setLoading(false);
        setIdentity(null);

        inputRef.current?.click();
    }

    function removeImage() {
        setSelectedImage(null);
        setFileName("");

        setLoading(false);
        setFinished(false);

        setIdentity(null);

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    }

    async function downloadCard() {
        if (!cardRef.current || !identity) return;

        try {
            const dataUrl = await toPng(cardRef.current, {
                cacheBust: true,
                pixelRatio: 3,
                backgroundColor: "#16131d",
            });

            const link = document.createElement("a");

            link.download = `Lil-ID-${identity.id}.png`;

            link.href = dataUrl;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);
        } catch (err) {
            console.error("Download failed:", err);
            alert("Unable to generate image. Please try again.");
        }
    }

    function lilify() {
        if (!selectedImage) return;

        setLoading(true);

        setScanStep(0);

        const interval = setInterval(() => {
            setScanStep((prev) => {
                if (prev >= 4) {
                    clearInterval(interval);
                    return prev;
                }

                return prev + 1;
            });
        }, 500);

        setTimeout(() => {
            clearInterval(interval);

            const newIdentity = generateIdentity();

            setIdentity(newIdentity);

            setLoading(false);
            setFinished(true);
        }, 2800);
    }

    return (
        <section
            id="portal"
            className="section"
        >
            <Container>
                <div className="glass">
                    <h2
                        style={{
                            textAlign: "center",
                            fontSize: "clamp(2rem, 6vw, 3rem)",
                        }}
                    >
                        Enter the Portal
                    </h2>

                    <p
                        style={{
                            textAlign: "center",
                            color: "#999",
                            margin: "18px 0 40px",
                        }}
                    >
                        Upload your X profile picture.
                    </p>

                    <input
                        hidden
                        ref={inputRef}
                        id="upload"
                        type="file"
                        accept="image/*"
                        onChange={handleFile}
                    />

                    {!selectedImage && (
                        <label
                            htmlFor="upload"
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "min(360px, 60vw)",
                                minHeight: 220,
                                borderRadius: 28,
                                border: "2px dashed rgba(255,255,255,.15)",
                                cursor: "pointer",
                                fontSize: 20,
                            }}
                        >
                            Click To Upload
                        </label>
                    )}

                    {selectedImage && !loading && !finished && (
                        <div
                            style={{
                                textAlign: "center",
                            }}
                        >
                            <img
                                src={selectedImage}
                                alt="Uploaded avatar"
                                style={{
                                    width: "min(320px, 80vw)",
                                    height: "min(320px, 80vw)",
                                    objectFit: "cover",
                                    borderRadius: 24,
                                    marginBottom: 20,
                                }}
                            />

                            <p
                                style={{
                                    color: "#999",
                                    marginBottom: 30,
                                }}
                            >
                                {fileName}
                            </p>

                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                                    gap: 14,
                                    width: "100%",
                                    maxWidth: 560,
                                    margin: "0 auto",
                                }}
                            >
                                <button
                                    className="secondary-btn"
                                    onClick={chooseAnother}
                                >
                                    Choose Another
                                </button>

                                <button
                                    className="secondary-btn"
                                    onClick={removeImage}
                                >
                                    Remove
                                </button>

                                <button
                                    className="primary-btn"
                                    onClick={lilify}
                                >
                                    Lilify Me
                                </button>
                            </div>
                        </div>
                    )}

                    {loading && (
                        <>
                            <PortalScanner />

                            <RevealSequence step={scanStep} />
                        </>
                    )}

                    {finished && selectedImage && identity && (
                        <div
                            style={{
                                textAlign: "center",
                            }}
                        >
                            <div ref={cardRef}>
                                <IdentityCard
                                    image={selectedImage!}
                                    identity={identity}
                                />
                            </div>

                            <h2
                                style={{
                                    marginTop: 30,
                                }}
                            >
                                Identity Unlocked
                            </h2>

                            <p
                                style={{
                                    color: "#999",
                                    marginTop: 10,
                                    marginBottom: 30,
                                }}
                            >
                                Welcome to Lilverse.
                            </p>

                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    gap: 16,
                                    flexWrap: "wrap",
                                }}
                            >
                                <button
                                    className="secondary-btn"
                                    onClick={chooseAnother}
                                >
                                    Upload Another
                                </button>

                                <button
                                    className="primary-btn"
                                    onClick={downloadCard}
                                >
                                    Download Lil ID
                                </button>

                                <button
                                    className="secondary-btn"
                                    onClick={() => shareOnX(identity)}
                                >
                                    Share My Lil ID
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </Container>
        </section>
    );
}