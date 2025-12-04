import { GoogleGenAI } from "@google/genai";
import { LatLng, PlaceSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWineGuide = async (
  prompt: string,
  location?: LatLng
): Promise<{ text: string; places: PlaceSource[] }> => {
  try {
    const model = "gemini-2.5-flash";
    
    // Configure tool config with location if available
    const toolConfig = location
      ? {
          retrievalConfig: {
            latLng: {
              latitude: location.latitude,
              longitude: location.longitude,
            },
          },
        }
      : undefined;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: `Você é um especialista sommelier e guia de viagens para o "Wine Locals Collections".
        Seu tom é sofisticado, editorial, mas acessível (como The Infatuation ou Conde Nast Traveler), porém falando em Português do Brasil.
        Você fornece recomendações curadas de vinícolas, bares de vinho e restaurantes com ótimas cartas de vinho.
        Foque em jóias escondidas, práticas sustentáveis e na atmosfera única dos lugares.
        Sempre use a ferramenta Google Maps para encontrar locais reais.
        Formate sua resposta com cabeçalhos Markdown e bullet points para facilitar a leitura.
        Responda sempre em Português.`,
        tools: [{ googleMaps: {} }],
        toolConfig: toolConfig,
      },
    });

    const text = response.text || "Não consegui gerar um guia neste momento. Por favor, tente novamente.";
    
    // Extract grounding chunks (Maps data)
    const places: PlaceSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

    if (chunks) {
      chunks.forEach((chunk) => {
        if (chunk.web?.uri && chunk.web?.title) {
            // Fallback for web grounding if maps fails specific typing
            places.push({
                title: chunk.web.title,
                uri: chunk.web.uri
            });
        }
        // Verify structure for maps specific grounding
        if ((chunk as any).maps) {
            const mapData = (chunk as any).maps;
             places.push({
                title: mapData.title,
                uri: mapData.googleMapsUri || mapData.uri, // Handle potential API variations
                address: mapData.formattedAddress,
                rating: mapData.rating
            });
        }
      });
    }

    return { text, places };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "Estou com dificuldades para conectar à adega (erro no servidor). Verifique sua chave de API ou tente novamente mais tarde.",
      places: [],
    };
  }
};