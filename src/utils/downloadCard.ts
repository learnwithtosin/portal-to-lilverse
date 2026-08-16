import { toPng } from "html-to-image";

export async function downloadCard(filename: string) {
  const node = document.getElementById("identity-card");

  if (!node) return;

  try {
    const dataUrl = await toPng(node, {
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: "#121218",
    });

    const link = document.createElement("a");

    link.download = filename;

    link.href = dataUrl;

    link.click();
  } catch (err) {
    console.error(err);
  }
}