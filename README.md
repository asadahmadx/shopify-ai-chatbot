# 🛍️ Shopify AI Chatbot Starter Kit

A lightweight, beginner-friendly chatbot widget you can drop into any Shopify store. Powered by the OpenAI API — answers customer questions about products, shipping, returns, and anything else you train it on.

**No build tools. No npm. No frameworks.** Just three files you copy into your theme.

---

## ✨ Features

- 💬 **Clean, modern chat UI** — floating button, smooth open/close, mobile-friendly
- 🧠 **OpenAI-powered** — uses GPT models (default: `gpt-4o-mini`, fast and cheap)
- 🎨 **Easy to customize** — colors, copy, and AI behavior all live in one config file
- 📜 **Conversation memory** — the AI remembers context within a session
- 🪶 **Lightweight** — no external dependencies, no libraries to load
- 📝 **Beginner-friendly** — every file is heavily commented

---

## 📂 What's in the box

| File | Purpose |
|------|---------|
| `chatbot.html` | The widget markup, styles, and JavaScript logic |
| `config.js`    | Your settings: API key, model, prompt, welcome message |
| `README.md`    | This file |

---

## 🚀 Quick start (local testing)

1. **Clone or download** this repository.
2. **Get an OpenAI API key** at [platform.openai.com/api-keys](https://platform.openai.com/api-keys).
3. Open `config.js` and replace `YOUR_OPENAI_API_KEY_HERE` with your key.
4. Open `chatbot.html` in your browser — you'll see the chat bubble in the bottom-right corner.

That's it. Click the bubble and start chatting.

---

## 🛒 Installing on a Shopify store

There are two ways to add this to your Shopify store. Method 1 is the fastest; Method 2 is safer for live stores.

### Method 1 — Quick install (good for testing)

1. In your Shopify admin, go to **Online Store → Themes**.
2. Click the **`...`** menu next to your active theme → **Edit code**.
3. Under the **Assets** folder, click **Add a new asset** and upload `config.js`.
4. Open **Layout → `theme.liquid`**.
5. Copy everything between `<!-- WIDGET START -->` and `<!-- WIDGET END -->` from `chatbot.html` and paste it just before the closing `</body>` tag.
6. Also copy the contents of the `<style>` block from `chatbot.html` and paste it inside a `<style>` tag in the `<head>` of `theme.liquid`.
7. In the script tag that says `<script src="config.js"></script>`, replace it with:
   ```liquid
   <script src="{{ 'config.js' | asset_url }}"></script>
   ```
8. Save. Visit your storefront — the chat bubble should appear.

### Method 2 — Secure install (recommended for live stores)

The quick install above puts your OpenAI API key in the browser, where anyone can see it. For a real, public store, set up a small backend that hides the key:

1. Deploy a serverless function ([Vercel](https://vercel.com), [Cloudflare Workers](https://workers.cloudflare.com/), or [Netlify Functions](https://www.netlify.com/products/functions/) all have free tiers).
2. Store your OpenAI key as an **environment variable** on that platform.
3. The function receives the chat message, calls OpenAI server-side, and returns the reply.
4. In `chatbot.html`, change the `fetch('https://api.openai.com/...')` call to point to your function's URL.
5. Remove `openaiApiKey` from `config.js`.

A working example backend is on the roadmap — PRs welcome!

---

## ⚙️ Configuration

All settings live in `config.js`:

```js
const CHATBOT_CONFIG = {
  openaiApiKey: "sk-...",        // Your OpenAI key
  model: "gpt-4o-mini",          // or "gpt-4o" for higher quality
  maxTokens: 300,                // Max length of replies
  temperature: 0.7,              // 0 = factual, 2 = creative
  systemPrompt: "You are a...",  // The chatbot's personality + instructions
  welcomeMessage: "👋 Hi..."     // First message shown to the user
};
```

The **system prompt** is the most important setting — it's where you tell the AI about your store, your products, your return policy, and how it should behave. Edit it to match your brand.

---

## 💡 Example use cases

- **Pre-purchase Q&A** — "Does this t-shirt run small?" "What materials is it made of?"
- **Shipping & returns** — "When will my order arrive?" "What's your return policy?"
- **Product recommendations** — "I'm looking for a gift for my dad who likes hiking."
- **Sizing help** — "I'm 5'10", 170 lbs — what size hoodie should I order?"
- **Store policies** — "Do you ship internationally?" "Do you offer student discounts?"
- **Promo code surfacing** — Train the bot on current promos to help customers save.

---

## 🎨 Customizing the look

The widget uses a blue gradient by default. To change colors, search `config.js` and `chatbot.html` for these hex codes and replace them:

- `#5b8def` and `#3a5bd9` — primary gradient (header + send button)
- `#f7f9fc` — message area background
- `#1a1a1a` — bot message text color

You can also change the chat icon by replacing the `<svg>` inside the `.ai-chatbot-launcher` button.

---

## 💰 Cost estimate

Using `gpt-4o-mini` (the default), a typical customer chat (~5 turns) costs roughly **$0.001 – $0.005**. For a store with 1,000 chats per month, expect $1–$5/month in OpenAI fees. Check OpenAI's [pricing page](https://openai.com/api/pricing/) for current rates.

---

## 🛠️ Roadmap

- [ ] Serverless backend template (Vercel / Cloudflare Worker)
- [ ] Shopify product catalog integration (pull live product data)
- [ ] Multi-language support
- [ ] Analytics dashboard
- [ ] Conversation export

---

## 🤝 Contributing

Contributions are welcome! Open an issue or submit a pull request.

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-thing`)
3. Commit your changes
4. Open a PR

---

## 📜 License

MIT License — free to use, modify, and distribute. See `LICENSE` for details.

---

## ⚠️ Disclaimer

This is a starter kit, not a production-ready SaaS. You're responsible for:

- Keeping your OpenAI API key secure (use a backend proxy for live stores)
- Monitoring your OpenAI usage and setting spending limits
- Complying with OpenAI's [usage policies](https://openai.com/policies/usage-policies/) and Shopify's app guidelines
- Disclosing AI use to customers where required by law (e.g., EU AI Act)

---

Made with ☕ for the Shopify dev community. If this helped you, leave a ⭐ on the repo!
