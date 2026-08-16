type Props = {
  children: React.ReactNode;
};

export default function Container({ children }: Props) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "0 32px",
        position: "relative",
        zIndex: 2,
      }}
    >
      {children}
    </div>
  );
}