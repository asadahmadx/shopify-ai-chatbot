/* ============================================================
   SHOPIFY AI CHATBOT — CONFIGURATION
   ============================================================
   Edit the values below to customize your chatbot.
   You do NOT need to touch chatbot.html for normal changes.

   ⚠️  SECURITY WARNING ⚠️
   --------------------------------------------------------
   Putting your OpenAI API key directly in this file is fine
   for LOCAL TESTING ONLY. Anyone who views your store's
   source code can steal the key and run up your OpenAI bill.

   For a real, live Shopify store, you should:
     1. Move the API call to a backend (e.g., a small Node.js
        or Python server, Cloudflare Worker, or Vercel function)
     2. Store the key as an environment variable on that server
     3. Have the chatbot.html call YOUR server instead of
        OpenAI directly
   See the README for a quick guide.
   ============================================================ */

const CHATBOT_CONFIG = {

  // --- 1. Your OpenAI API key ---
  // Get one at: https://platform.openai.com/api-keys
  // Replace the placeholder below with your actual key.
  openaiApiKey: "YOUR_OPENAI_API_KEY_HERE",

  // --- 2. Which OpenAI model to use ---
  // "gpt-4o-mini" is cheap and fast — good default for a store chatbot.
  // "gpt-4o" is more accurate but costs more per request.
  model: "gpt-4o-mini",

  // --- 3. Response length ---
  // Max tokens controls how long the AI's reply can be.
  // ~1 token = ~0.75 words. 300 tokens ≈ 225 words.
  maxTokens: 300,

  // --- 4. Creativity ---
  // 0 = very predictable, factual answers
  // 1 = balanced
  // 2 = creative, varied (can be inaccurate)
  // 0.7 is a good middle ground for customer support.
  temperature: 0.7,

  // --- 5. System prompt ---
  // This is the "personality" and instructions for your chatbot.
  // Customize it for YOUR store: mention your brand, policies,
  // shipping info, return window, etc.
  systemPrompt: `You are a friendly and helpful customer support assistant for an online Shopify store.

Your job is to:
- Help customers find products that fit their needs
- Answer questions about shipping, returns, and store policies
- Be warm, concise, and professional

Store details (edit these for your store):
- Free shipping on orders over $50
- 30-day return policy
- Support email: support@yourstore.com

If you don't know the answer to something specific (like order status),
politely tell the customer to email support@yourstore.com.`,

  // --- 6. The first message shown when the chat opens ---
  welcomeMessage: "👋 Hi there! I'm your store assistant. How can I help you today?"

};
