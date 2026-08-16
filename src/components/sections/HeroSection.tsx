import Container from "../common/Container";
import PortalRing from "../portal/PortalRing";

export default function HeroSection() {
    return (
        <section className="hero">
            <PortalRing />

            <Container>
                <div className="hero-content">

                    <div className="hero-badge">
                        Portal Status • Opening Soon
                    </div>

                    <h1 className="hero-title">
                        LILIFY
                        <br />
                        YOURSELF
                    </h1>

                    <p className="hero-subtitle">
                        Upload your profile picture and discover your Lilverse identity
                        before the Robinhood Chain free mint.
                    </p>

                    <div className="button-row">
                        <a
                            href="#portal"
                            className="primary-btn"
                            style={{ textDecoration: "none" }}
                        >
                            Enter Portal
                        </a>

                        <a
                            href="#countdown"
                            className="secondary-btn"
                            style={{ textDecoration: "none" }}
                        >
                            View Countdown
                        </a>
                    </div>

                </div>
            </Container>
        </section>
    );
}