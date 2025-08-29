# Attorney Answer Generator

A modern, secure web application for generating California civil litigation answers with AI assistance.

## Features

- **Modern UI**: Clean, professional interface with black and turquoise color scheme
- **AI-Enhanced**: Integration with OpenAI ChatGPT for intelligent analysis and suggestions
- **Security**: Built-in rate limiting, input validation, and sanitization
- **Professional**: Based on standard California civil answer templates
- **Responsive**: Works on desktop and mobile devices
- **Download/Copy**: Easy export of generated documents

## Getting Started

### Prerequisites

- Node.js 18+ 
- OpenAI API Key (optional, for AI features)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd answer-generator
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:
```
OPENAI_API_KEY=your_openai_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Vercel Deployment

This application is configured for easy deployment on Vercel:

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add your OpenAI API key as an environment variable in Vercel:
   - Go to your project settings
   - Add `OPENAI_API_KEY` with your API key value
4. Deploy!

### Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key for AI-enhanced features (optional)

## Usage

1. **Input Information**: Enter the plaintiff name, defendant name, and complaint text
2. **Generate**: Click "Generate Answer" to create the legal document
3. **Review**: The generated answer includes standard California civil defenses
4. **AI Analysis**: If OpenAI is configured, additional analysis and suggestions are provided
5. **Export**: Copy to clipboard or download as a text file

## Security Features

- Rate limiting (5 requests per minute per IP)
- Input validation and sanitization
- XSS protection
- Secure API key handling

## Legal Disclaimer

This tool generates standard legal document templates and AI suggestions for educational and reference purposes only. All generated content should be reviewed by a licensed attorney before use in legal proceedings. The application and its creators assume no responsibility for the accuracy or legal effectiveness of generated documents.

## Technology Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- OpenAI API
- React Hot Toast
- Lucide React Icons

## License

MIT License - see LICENSE file for details.
