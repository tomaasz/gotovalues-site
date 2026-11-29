import { siteContent } from "@/content/site";
import { jsonResponse } from "@/lib/ai-json";

export async function GET() {
  return jsonResponse({
    name: "gotovalues",
    url: "https://gotovalues.com",
    language: "pl",
    areaServed: ["PL", "powiat wyszkowski", "powiat wołomiński"],
    contact: "kontakt@gotovalues.com",
    localItPage: "https://gotovalues.com/wsparcie-it/powiat-wyszkowski-wolominski",
    services: siteContent.offer.pillars.map((pillar) => ({
      name: pillar.title,
      url: `https://gotovalues.com${pillar.href}`,
      description: pillar.description,
      capabilities: pillar.bullets,
    })),
  });
}
