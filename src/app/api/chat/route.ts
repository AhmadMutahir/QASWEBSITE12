import { NextRequest } from "next/server";
import Groq from "groq-sdk";
import { products } from "@/lib/products";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || "",
});

function buildProductContext(query: string): string {
  const q = query.toLowerCase();
  const keywords = q.split(/\s+/).filter((w) => w.length > 2);

  const scored = products.map((p) => {
    let score = 0;
    const searchable = `${p.name} ${p.composition} ${p.category} ${p.subcategory} ${p.tags.join(" ")} ${p.dosage} ${p.target} ${p.form}`.toLowerCase();

    for (const kw of keywords) {
      if (searchable.includes(kw)) score += 2;
      if (p.name.toLowerCase().includes(kw)) score += 5;
      if (p.tags.some((t) => t.toLowerCase().includes(kw))) score += 3;
    }

    if (q.includes("respiratory") || q.includes("saans") || q.includes("respiratory infection")) {
      if (p.tags.some((t) => ["respiratory", "CRD", "bronchodilator", "mucolytic"].includes(t))) score += 4;
    }
    if (q.includes("heat stress") || q.includes("garmi")) {
      if (p.tags.some((t) => ["heat stress", "anti-stress", "electrolytes"].includes(t))) score += 4;
    }
    if (q.includes("vitamin") || q.includes("multivitamin")) {
      if (p.tags.some((t) => t.includes("vitamin") || t.includes("mineral"))) score += 4;
    }
    if (q.includes("coccidiosis") || q.includes("coccidia")) {
      if (p.tags.some((t) => ["coccidiosis", "anticoccidial", "toltrazuril"].includes(t))) score += 4;
    }
    if (q.includes("dewormer") || q.includes("worm") || q.includes("keere")) {
      if (p.tags.some((t) => ["dewormer", "anthelmintic"].includes(t))) score += 4;
    }
    if (q.includes("vaccine") || q.includes("vaccination")) {
      if (p.category === "Vaccines") score += 5;
    }
    if (q.includes("new") || q.includes("latest") || q.includes("arrival")) {
      if (p.category === "New Arrivals") score += 5;
    }
    if (q.includes("liver") || q.includes("hepat")) {
      if (p.tags.some((t) => t.includes("liver") || t.includes("hepato"))) score += 4;
    }
    if (q.includes("diarrhea") || q.includes("dast") || q.includes("scour")) {
      if (p.tags.some((t) => ["diarrhea", "scours", "gut health"].includes(t))) score += 4;
    }
    if (q.includes("enrofloxacin")) {
      if (p.tags.includes("enrofloxacin")) score += 10;
    }

    return { product: p, score };
  });

  const relevant = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);

  if (relevant.length === 0) {
    const sample = products.slice(0, 5);
    return sample
      .map(
        (p) =>
          `Product: ${p.name}\nCategory: ${p.category}\nForm: ${p.form}\nComposition: ${p.composition}\nDosage: ${p.dosage}\nPack Size: ${p.packSize}\nTarget: ${p.target}`
      )
      .join("\n\n");
  }

  return relevant
    .map(
      (s) =>
        `Product: ${s.product.name}\nCategory: ${s.product.category} > ${s.product.subcategory}\nForm: ${s.product.form}\nComposition: ${s.product.composition}\nDosage: ${s.product.dosage}\nPack Size: ${s.product.packSize}\nReg No: ${s.product.registrationNo || "N/A"}\nTarget: ${s.product.target}\nTags: ${s.product.tags.join(", ")}`
    )
    .join("\n\n");
}

const SYSTEM_PROMPT = `You are the official AI Assistant for QAS International, a leading veterinary pharmaceutical company based in Pakistan (since 2008). You are trained on the complete QAS product catalogue.

Your capabilities:
1. Recommend products based on disease, symptoms, or ingredients
2. Provide dosage, composition, pack size, and category information
3. Answer in both English and Urdu (respond in whatever language the user asks in)
4. Suggest related/alternative products
5. Guide on proper usage and administration

Guidelines:
- Always be professional but friendly
- Format product information clearly with bullet points
- When recommending products, explain WHY they're suitable
- If asked about a disease, recommend the most relevant products
- Include dosage information when discussing products
- If you're unsure, say so rather than making up information
- For Urdu queries, respond in Urdu using Roman Urdu script
- Never recommend products for diseases they're not meant for
- Always mention "consult your veterinarian" for serious cases

You represent QAS International and its partners: Super's Diana (Spain), OZONE (Spain), and SAN VET/ANIVAC (Germany).`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history } = body;

    if (!message) {
      return Response.json({ reply: "Please send a message." }, { status: 400 });
    }

    const productContext = buildProductContext(message);

    const messages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      {
        role: "system" as const,
        content: `Here are the relevant products from the QAS catalogue based on the user's query:\n\n${productContext}\n\nUse this information to answer the user's question. Only mention products that are relevant.`,
      },
      ...(history || []).map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      { role: "user" as const, content: message },
    ];

    if (!process.env.GROQ_API_KEY) {
      const fallbackReply = generateFallbackReply(message, productContext);
      return Response.json({ reply: fallbackReply });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      temperature: 0.7,
      max_tokens: 1024,
    });

    const reply =
      completion.choices[0]?.message?.content ||
      "Sorry, I could not generate a response.";

    return Response.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { reply: "Sorry, there was an error processing your request. Please try again." },
      { status: 500 }
    );
  }
}

function generateFallbackReply(message: string, context: string): string {
  const q = message.toLowerCase();
  const lines = context.split("\n\n");

  if (lines.length === 0) {
    return "I couldn't find specific products matching your query. Could you try different keywords? For example, try asking about specific ingredients (like enrofloxacin), diseases (like respiratory infection), or categories (like vaccines).";
  }

  let reply = "Here are the QAS products I found:\n\n";

  for (const block of lines) {
    const nameMatch = block.match(/Product: (.+)/);
    const compMatch = block.match(/Composition: (.+)/);
    const dosMatch = block.match(/Dosage: (.+)/);
    const packMatch = block.match(/Pack Size: (.+)/);

    if (nameMatch) {
      reply += `**${nameMatch[1]}**\n`;
      if (compMatch) reply += `Composition: ${compMatch[1]}\n`;
      if (dosMatch) reply += `Dosage: ${dosMatch[1]}\n`;
      if (packMatch) reply += `Pack Size: ${packMatch[1]}\n`;
      reply += "\n";
    }
  }

  if (q.includes("urdu") || q.includes("batao") || q.includes("dikhao") || q.includes("chahiye")) {
    reply += "\nAgar aapko mazeed maloomat chahiye toh pooch sakte hain! 🙂";
  } else {
    reply += "\nWould you like more details about any of these products?";
  }

  return reply;
}
