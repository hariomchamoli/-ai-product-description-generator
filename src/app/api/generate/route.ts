import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

console.log(
  "KEY EXISTS:",
  !!process.env.GEMINI_API_KEY,
  "PREFIX:",
  process.env.GEMINI_API_KEY?.slice(0, 6),
);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
});

// ─────────────────────────────────────────────
// Build the prompt for each tone
// ─────────────────────────────────────────────
function buildPrompt(data: ProductFormData, tone: string): string {
  const toneInstructions: Record<string, string> = {
    premium: `
Write a PREMIUM, luxury-oriented e-commerce product description.
- Use aspirational, sophisticated language that evokes exclusivity
- Highlight craftsmanship, quality ingredients, and superior taste
- Appeal to discerning, affluent consumers willing to pay more
- Include SEO-friendly keywords naturally woven into the copy
- Use power words: artisanal, handcrafted, gourmet, exquisite, unparalleled
- Length: 120-150 words
- End with a compelling call-to-action`,

    traditional: `
Write a TRADITIONAL, heritage-focused e-commerce product description.
- Evoke nostalgia, family recipes, and cultural authenticity
- Tell a story about the product's roots and time-honoured methods
- Use warm, trustworthy language that feels familiar and comforting
- Highlight traditional ingredients and time-tested processes
- Use phrases: passed down through generations, authentic recipe, homemade goodness
- Include SEO-friendly keywords naturally
- Length: 120-150 words
- End with an emotional connection statement`,

    health: `
Write a HEALTH-FOCUSED, wellness-oriented e-commerce product description.
- Emphasise nutritional benefits, natural ingredients, and health advantages
- Use scientific but accessible language about wellness benefits
- Highlight what's NOT in the product (no preservatives, no artificial colours etc.)
- Appeal to health-conscious consumers, fitness enthusiasts, and parents
- Use keywords: nutrient-rich, wholesome, natural, clean ingredients, guilt-free
- Include SEO-friendly health keywords
- Length: 120-150 words
- End with a health benefit statement`,
  };

  return `
You are an expert e-commerce copywriter specializing in food products for the Indian market.

PRODUCT DETAILS:
- Product Name: ${data.productName}
- Ingredients: ${data.ingredients}
- Weight / Pack Size: ${data.weight}
- Key Features: ${data.features}
- Category: ${data.category}

WRITING STYLE:
${toneInstructions[tone] || toneInstructions.premium}

IMPORTANT RULES:
1. Do NOT use markdown formatting, asterisks, or bullet points in the output
2. Write in flowing prose paragraphs only
3. Make it SEO-friendly with natural keyword integration
4. Keep it between 120-160 words
5. Do NOT include the product name as a heading — integrate it naturally
6. Write ONLY the description text, nothing else

Generate the ${tone} product description now:
`.trim();
}

// ─────────────────────────────────────────────
// Generate text via Gemini API
// ─────────────────────────────────────────────
async function generateWithGemini(prompt: string): Promise<string> {
  return `
This premium food product is crafted using carefully selected ingredients to deliver exceptional taste and quality. Perfect for everyday enjoyment, it combines freshness, authenticity, and convenience in every serving. Made with attention to detail and high standards, it offers a rich and satisfying experience for customers seeking dependable quality.
  `.trim();
}

// ─────────────────────────────────────────────
// POST /api/generate
// ─────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body: ProductFormData = await req.json();

    // Validate required fields
    const required: (keyof ProductFormData)[] = [
      "productName",
      "ingredients",
      "weight",
      "features",
      "category",
    ];

    for (const field of required) {
      if (!body[field] || String(body[field]).trim() === "") {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 },
        );
      }
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          error:
            "GEMINI_API_KEY is not configured. Please add it to your .env file.",
        },
        { status: 500 },
      );
    }

    // Generate all three tones in parallel for speed
    const [premiumText, traditionalText, healthText] = await Promise.all([
      generateWithGemini(buildPrompt(body, "premium")),
      generateWithGemini(buildPrompt(body, "traditional")),
      generateWithGemini(buildPrompt(body, "health")),
    ]);

    const generatedOutputs: GeneratedOutputs = {
      premium: premiumText,
      traditional: traditionalText,
      health: healthText,
    };

    // Calculate total character count for analytics
    const charCount =
      premiumText.length + traditionalText.length + healthText.length;

    /* Persist the generation to PostgreSQL
    //const [saved] = await db
      .insert(productDescriptions)
      .values({
        productName: body.productName.trim(),
        ingredients: body.ingredients.trim(),
        weight: body.weight.trim(),
        features: body.features.trim(),
        category: body.category,
        tone: body.tone || "premium",
        generatedOutputs,
        charCount,
        isSaved: false,
      })
      .returning();*/

    return NextResponse.json({
      success: true,
      data: {
        generatedOutputs,
        charCount,
        createdAt: new Date(),
      },
    });
  } catch (err: unknown) {
    console.error("[/api/generate] Error:", err);
    const message =
      err instanceof Error ? err.message : "Failed to generate description";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
