"use client";

import { useRef, useState } from "react";
import Container from "../common/Container";
import PortalScanner from "../portal/PortalScanner";
import IdentityCard from "../card/IdentityCard";
import RevealSequence from "../portal/RevealSequence";
import { downloadCard } from "@/utils/downloadCard";
import { shareOnX } from "@/utils/shareOnX";

import {
    generateIdentity,
    LilIdentity,
} from "@/utils/generateIdentity";

export default function UploadSection() {
    const inputRef = useRef<HTMLInputElement>(null);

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

        setSelectedImage(URL.createObjectURL(file));
        setFileName(file.name);

        setLoading(false);
        setFinished(false);
        setIdentity(null);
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

            setIdentity(generateIdentity());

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
                            fontSize: "3rem",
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
                                height: 360,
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
                                    width: 320,
                                    height: 320,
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
                            <IdentityCard
                                image={selectedImage}
                                identity={identity}
                            />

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
                                    onClick={() =>
                                        downloadCard(`lilverse-${identity.id}.png`)
                                    }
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