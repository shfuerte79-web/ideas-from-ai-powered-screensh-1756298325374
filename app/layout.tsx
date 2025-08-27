import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Ideas from: AI-Powered Screenshot to Text',
  description: '[
  {
    "title": "Screenshot Summarizer",
    "one_liner": "Turn screen captures into concise summaries and action items.",
    "why_now": "With remote work and digital collaboration surging, managing information efficiently is crucial.",
    "novel_mechanism": "Utilizes advanced summarization techniques in conjunction with OCR to distill key points from images.",
    "ai_stack": [
      "Claude/GPT",
      "RAG",
      "Vision"
    ],
    "edge_use_cases": [
      "Extracting key details from meeting notes taken as screenshots.",
      "Creating to-do lists from project screenshots."
    ],
    "blue_ocean": true,
    "execution_72h": {
      "mvp_scope": [
        "OCR integration",
        "Summarization engine",
        "User interface for display"
      ],
      "tools": [
        "Next.js",
        "Supabase",
        "OpenAI API"
      ],
      "data_bootstrap": [
        "Use open-source OCR models",
        "Pre-trained summarization models"
      ],
      "risk": [
        "Accuracy of text extraction",
        "User adoption"
      ],
      "mitigation": [
        "Implement user feedback loop",
        "Provide manual adjustment features for extracted text"
      ]
    },
    "go_to_market": {
      "hooks": [
        "See the transformation of your chaotic screenshots into actionable insights with one click."
      ],
      "channels": [
        "ProductHunt",
        "X",
        "LinkedIn"
      ],
      "pricing": {
        "free": "Limit to 10 images/month",
        "pro": "$10/month",
        "business": "$50/month for team access"
      }
    },
    "moat": [
      "Distribution through integration with collaboration tools",
      "Unique summarization model",
      "Data collection for continuous improvement"
    ],
    "scores": {
      "novelty": 8,
      "72h_feasibility": 9,
      "revenue_potential": 7,
      "defensibility": 8
    },
    "total_score": 32,
    "reasoning": "It offers a unique combination that not only extracts text but also synthesizes information, making it far more useful than basic OCR tools."
  }
]',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={inter.className}>{children}</body>
    </html>
  )
}