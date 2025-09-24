
// src/utils/api.ts
export const generateMermaidDiagram = async (prompt: string): Promise<string> => {
  const apiKey = localStorage.getItem("gemini_api_key");
  if (!apiKey) {
    throw new Error("API key is required. Please add your Gemini API key.");
  }

  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt, apiKey }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `API request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.diagram;
  } catch (error) {
    console.error("Error generating diagram:", error);
    throw new Error(error instanceof Error ? error.message : "Failed to generate diagram");
  }
};
