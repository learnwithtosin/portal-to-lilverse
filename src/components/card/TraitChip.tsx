type Props = {
  label: string;
  value: string | number;
};

export default function TraitChip({
  label,
  value,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",

        padding: "18px 20px",

        borderRadius: 18,

        background: "rgba(255,255,255,.05)",

        border: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <span
        style={{
          color: "#8a8a8a",
          letterSpacing: 1,
          fontSize: 13,
        }}
      >
        {label}
      </span>

      <strong
        style={{
          fontSize: 18,
        }}
      >
        {value}
      </strong>
    </div>
  );
}