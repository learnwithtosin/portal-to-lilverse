export default function BackgroundEffects() {
  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(circle at center, rgba(124,58,237,.22), transparent 55%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "fixed",
          left: -250,
          bottom: -250,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "rgba(56,189,248,.12)",
          filter: "blur(120px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "fixed",
          right: -250,
          top: -250,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "rgba(236,72,153,.10)",
          filter: "blur(120px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
    </>
  );
}