import Container from "../common/Container";

export default function Navbar() {
  return (
    <header>
      <Container>
        <nav className="floating-nav">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#8B5CF6",
              }}
            />

            <strong>Portal to Lilverse</strong>
          </div>

          <button className="primary-btn">
            Coming August
          </button>
        </nav>
      </Container>
    </header>
  );
}