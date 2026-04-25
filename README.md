# 💬 Modern AI Chat UI - n8n Webhook Integration

A beautiful, modern chat interface built with **Next.js**, **TypeScript**, and **TailwindCSS** that seamlessly connects to an **n8n webhook** for AI-powered conversations.

## ✨ Features

- 🎨 **Modern Design**: Minimalist, elegant UI with glass morphism effects
- 🌓 **Dark/Light Mode**: Smooth theme switching with persistent preferences
- ⚡ **Real-time Chat**: Send messages and receive responses from n8n webhooks
- ✍️ **Typing Animation**: Beautiful loading state with animated dots
- 📱 **Responsive**: Fully responsive design for desktop and mobile
- ⌨️ **Keyboard Support**: Press Enter to send, Shift+Enter for new line
- 🔧 **Easy Configuration**: Simple webhook URL setup via settings panel
- 🚀 **Performance**: Optimized with Next.js App Router and TailwindCSS

## 🛠️ Tech Stack

- **Frontend**: React 19 + Next.js 16 (App Router)
- **Styling**: TailwindCSS + CSS animations
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Language**: TypeScript
- **State Management**: React Hooks (useState, useRef, useEffect)

## 📦 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /var/www/html/rag-agent
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure your n8n webhook URL:**

   Create or edit `.env.local` in the root directory:
   ```env
   NEXT_PUBLIC_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-workflow-id
   ```

   Or set it through the UI settings panel (⚙️ button).

## 🚀 Usage

### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main chat page with state management
│   ├── layout.tsx            # App layout
│   └── globals.css           # Global styles & animations
├── components/
│   ├── MessageBubble.tsx     # Message display components
│   ├── ChatInput.tsx         # Input field with send button
│   └── TypingDots.tsx        # Loading animation
└── lib/
    └── n8nService.ts        # Webhook API service
```

## 🎯 Component Overview

### `MessageBubble.tsx`
Displays chat messages with:
- User messages (right-aligned, blue)
- AI messages (left-aligned, gray)
- Timestamps
- Smooth slide-in animation

### `ChatInput.tsx`
Input component featuring:
- Auto-expanding textarea
- Enter key to send (Shift+Enter for new line)
- Send button with loading state
- Glass morphism design

### `TypingDots.tsx`
Loading indicator with:
- Animated bouncing dots
- "n8n is thinking..." text
- Theme-aware styling

### `n8nService.ts`
API service with:
- `sendToN8N()` - POST request to webhook
- `getWebhookUrl()` - Retrieve configured URL
- Error handling and timeout (30s)
- Support for various response formats

## 🔌 n8n Webhook Integration

The chat sends POST requests to your n8n webhook with the following format:

```json
{
  "message": "User's message text"
}
```

### Expected Response Format

The webhook should return a response containing the AI's reply. The service handles multiple response formats:

```json
{
  "message": "AI response text",
  "output": "Alternative response field",
  "reply": "Another alternative field",
  "response": "Yet another alternative"
}
```

**Example n8n Workflow Setup:**

1. Add a **Webhook** trigger node
2. Connect to your AI/LLM node (e.g., OpenAI, Claude, Local LLM)
3. Return response with a **Return** node:
   ```json
   {
     "message": "{{ $json.ai_response }}"
   }
   ```

## 🎨 Customization

### Change Theme Colors

Edit `src/app/page.tsx` and `src/components/*.tsx`:

- **User bubbles**: Modify `bg-blue-600/80` class
- **AI bubbles**: Modify `bg-gray-700/80` class
- **Buttons**: Change gradient colors in button classes

### Adjust Message Animations

In `src/app/globals.css`, modify the `@keyframes slideIn`:

```css
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);  /* Adjust distance */
  }
}
```

### Modify Input Behavior

In `src/components/ChatInput.tsx`:
- Change `maxHeight` in textarea to adjust max lines
- Modify timeout in `n8nService.ts` (default: 30s)

## ⚙️ Configuration Options

### Environment Variables

- `NEXT_PUBLIC_N8N_WEBHOOK_URL`: Your n8n webhook endpoint
- `NEXT_PUBLIC_*` prefix makes it available in the browser

### Runtime Configuration

- Set webhook URL via the settings panel (⚙️ icon)
- Settings are saved to localStorage
- Theme preference is stored locally

## 🐛 Troubleshooting

### Webhook URL Not Found (404)

- Verify your n8n instance is running
- Check the webhook URL format
- Ensure the workflow is active in n8n

### No Response from n8n

- Check n8n logs for errors
- Verify response format matches expected fields
- Check network tab in browser DevTools

### Styling Issues

- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild with `npm run build`
- Check TailwindCSS is processing correctly

## 📝 Environment Setup

This project uses Next.js environment variables. The `.env.local` file is loaded automatically.

For different environments:
- `.env.local` - Local development (not committed)
- `.env` - Default values (optional)
- `.env.production` - Production overrides (optional)

## 🔒 Security

- Webhook URL validation
- Timeout protection (30s)
- Error messages don't expose sensitive data
- CORS handled by n8n webhook setup

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review n8n webhook configuration
3. Check browser console for errors
4. Verify network requests in DevTools

---

**Happy chatting! 🎉**
