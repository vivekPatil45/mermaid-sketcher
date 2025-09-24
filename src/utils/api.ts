// /**
//  * API utility for generating Mermaid diagrams using Google Gemini API
//  */

// const GEMINI_API_ENDPOINT = "https://gemini.googleapis.com/v1/chat/completions";

// // Check if we should use the mock API or the real one
// const shouldUseMock = () => !localStorage.getItem("gemini_api_key");

// export const generateMermaidDiagram = async (prompt: string): Promise<string> => {
//   if (shouldUseMock()) {
//     console.log("Using MOCK generation with prompt:", prompt);
//     await new Promise((resolve) => setTimeout(resolve, 1500));

//     // Return a sample diagram based on the prompt
//     if (prompt.toLowerCase().includes("flowchart")) {
//       return `flowchart TD
//     A[Start] --> B{Is it raining?}
//     B -->|Yes| C[Take umbrella]
//     B -->|No| D[Enjoy the sun]
//     C --> E[Go outside]
//     D --> E
//     E --> F[End]`;
//     } else if (prompt.toLowerCase().includes("sequence")) {
//       return `sequenceDiagram
//     participant User
//     participant System
//     participant Database
    
//     User->>System: Request data
//     System->>Database: Query data
//     Database-->>System: Return results
//     System-->>User: Display results`;
//     } else if (prompt.toLowerCase().includes("class")) {
//       return `classDiagram
//     class Animal {
//       +name: string
//       +age: int
//       +makeSound(): void
//     }
//     class Dog {
//       +breed: string
//       +fetch(): void
//     }
//     class Cat {
//       +color: string
//       +climb(): void
//     }
//     Animal <|-- Dog
//     Animal <|-- Cat`;
//     } else {
//       return `graph TD
//     A[${prompt.substring(0, 20)}...] --> B[Generated]
//     B --> C[Diagram]
//     C --> D[Example]`;
//     }
//   }

//   try {
//     const apiKey = localStorage.getItem("gemini_api_key");
//     if (!apiKey) throw new Error("API key is required. Please add your Gemini API key.");

//     console.log("Sending request to Gemini with prompt:", prompt);
//     const response = await fetch(GEMINI_API_ENDPOINT, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${apiKey}`,
//       },
//       body: JSON.stringify({
//         model: "gemini-1.5", // Replace with the Gemini model you want
//         input: `Create a Mermaid diagram based on this description: ${prompt}`,
//         temperature: 0.7,
//         max_output_tokens: 1000,
//       }),
//     });

//     if (!response.ok) {
//       const errorData = await response.json().catch(() => ({}));
//       const errorMessage = errorData.error?.message || `API request failed with status ${response.status}`;
//       throw new Error(errorMessage);
//     }

//     const data = await response.json();
//     // Adjust this depending on Gemini's response format
//     const generatedText = data.output?.[0]?.content?.trim() || "";

//     // Extract content between backticks
//     const backtickPattern = /`(.*?)`/gs;
//     const backtickMatch = [...generatedText.matchAll(backtickPattern)];

//     if (backtickMatch.length > 0) {
//       return backtickMatch.map((match) => match[1]).join("\n");
//     }

//     return generatedText;
//   } catch (error) {
//     console.error("Error in Gemini API call:", error);
//     throw new Error(error instanceof Error ? error.message : "Failed to generate diagram. Please try again later.");
//   }
// };
// export const generateMermaidDiagram = async (prompt: string) => {
//   const apiKey = localStorage.getItem("gemini_api_key"); // get key from browser
//   if (!apiKey) return alert("Add Gemini API key first");

//   const res = await fetch("/api/gemini", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ prompt, apiKey }),
//   });

//   const data = await res.json();
//   if (data.diagram) {
//     console.log("Generated diagram:", data.diagram);
//   } else {
//     console.error("Error:", data.error);
//   }
// };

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
