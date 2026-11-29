import { siteContent } from "@/content/site";
import { jsonResponse } from "@/lib/ai-json";

export async function GET() {
  return jsonResponse({
    name: "gotovalues",
    url: "https://gotovalues.com",
    language: "pl",
    areaServed: ["PL", "Zabrodzie", "Wyszków", "powiat wyszkowski"],
    contact: "kontakt@gotovalues.com",
    localItPage: "https://gotovalues.com/wsparcie-it/wyszkow-zabrodzie",
    services: siteContent.offer.pillars.map((pillar) => ({
      name: pillar.title,
      url: `https://gotovalues.com${pillar.href}`,
      description: pillar.description,
      capabilities: pillar.bullets,
    })),
  });
}
