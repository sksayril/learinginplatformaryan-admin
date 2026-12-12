export async function translateEnToHi(text: string): Promise<string> {
  if (!text.trim()) return "";
  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) return "";
    const data = await res.json();
    return data.translatedText || "";
  } catch {
    return "";
  }
}

export const YEARS_2000_TO_2030 = Array.from({ length: 31 }, (_, i) =>
  String(2030 - i)
);
