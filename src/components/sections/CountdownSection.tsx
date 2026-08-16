import Container from "../common/Container";

export default function CountdownSection() {
  return (
    <section id="countdown" className="section">

      <Container>

        <h2
          style={{
            textAlign: "center",
            fontSize: "3rem",
            marginBottom: 50,
          }}
        >
          Portal Opens Soon
        </h2>

        <div className="count-grid">

          {["Days", "Hours", "Minutes", "Seconds"].map((item) => (
            <div
              key={item}
              className="count-card"
            >
              <h3>00</h3>

              <p>{item}</p>

            </div>
          ))}

        </div>

      </Container>

    </section>
  );
}