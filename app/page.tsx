'use client'

import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  Mic,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  ChevronDown,
  Code2,
  Server,
  MessageSquare,
  Shield,
  Zap,
  Link2,
  Brain,
  FileCode,
  Package,
  Globe,
  Database,
} from 'lucide-react'

const B = '#099DFD'
const BL = '#4DC4FF'

const problems = [
  {
    title: 'Hours lost to searching',
    desc: 'Developers dig through 10 pages to find the one sentence they need. That time compounds across every user, every day.',
  },
  {
    title: 'No follow-up questions',
    desc: 'Static docs can\'t respond to context. "How do I do X for my use case?" has no answer without a human support ticket.',
  },
  {
    title: 'Voice layer doesn\'t exist',
    desc: 'Chatbots exist. Voice interfaces for documentation don\'t. No one has built specifically for docs — until now.',
  },
  {
    title: 'Vendor lock-in everywhere',
    desc: 'Every AI docs tool sends your content to a third party and charges per seat. DocTalk is self-hosted — your docs, your server, your costs.',
  },
]

const whatYouGet = [
  {
    icon: Server,
    title: 'Server SDK',
    desc: 'A Next.js app you deploy once — on Vercel, Railway, Docker, or your own infra. Indexes your docs, handles all voice sessions.',
  },
  {
    icon: Package,
    title: 'Client SDK',
    desc: 'doctalk.js — a single zero-dependency vanilla JS file. Drop it into any website with 2 lines of HTML. No framework required.',
  },
  {
    icon: Database,
    title: 'Your infrastructure',
    desc: 'Your Agora account, your docs, your data, your costs. Nothing passes through a third party. You own everything.',
  },
]

const metrics = [
  { value: '< 500ms', label: 'Voice latency', sub: 'via Agora SD-RTN' },
  { value: '2 lines', label: 'To embed', sub: 'of HTML on any site' },
  { value: '0 data', label: 'Stored', sub: 'fully self-hosted' },
  { value: 'MIT', label: 'License', sub: 'open source forever' },
]

const steps = [
  {
    n: '01',
    icon: Server,
    title: 'Deploy the Server',
    description: 'Self-host the DocTalk server on Vercel, Railway, or your own infra. It indexes your docs and manages all voice conversations.',
  },
  {
    n: '02',
    icon: Code2,
    title: 'Add 2 Lines of HTML',
    description: 'Drop the widget script into your docs site. No complex setup, no framework required — pure vanilla JS.',
  },
  {
    n: '03',
    icon: Mic,
    title: 'Users Talk to Docs',
    description: 'Your users click the microphone, ask questions, and get instant answers sourced directly from your documentation.',
  },
]

const features = [
  { icon: Mic, title: 'Voice Conversation', desc: 'Natural voice input and output. Users talk to their docs like they would talk to a person. Sub-500ms latency via Agora SD-RTN.' },
  { icon: MessageSquare, title: 'Live Transcript', desc: 'See every word as it\'s spoken in real time via Agora RTM. Perfect for accessibility and transcription records.' },
  { icon: Link2, title: 'Related Page Links', desc: 'After each agent response, DocTalk automatically surfaces the top 3 most relevant doc pages as chips in the transcript.' },
  { icon: Brain, title: 'Page-Context Retrieval', desc: 'The widget passes the current page title + URL path to the server, which pre-loads relevant docs so answers stay contextual.' },
  { icon: Zap, title: 'Zero-Dependency Widget', desc: 'doctalk.js is pure vanilla JavaScript. One file. No build step. No npm install. Paste 2 lines and it works on any website ever made.' },
  { icon: Shield, title: 'Self-Hosted', desc: 'Complete control over your data. Deploy on your own infrastructure. Your docs and conversations never leave your servers.' },
]

const agoraFeatures = [
  {
    title: 'SD-RTN Technology',
    desc: 'Sub-500ms latency via Agora\'s Software Defined Real-Time Network — a global private network built for real-time media. Conversations feel natural.',
  },
  {
    title: 'Managed ASR/LLM/TTS Pipeline',
    desc: 'One REST call creates an agent that handles the full pipeline: Deepgram ASR → GPT-4o-mini → MiniMax TTS. No audio infrastructure to manage.',
  },
  {
    title: 'RTM Live Transcripts',
    desc: 'Agora RTM streams word-by-word transcript messages to the browser as the agent speaks. DocTalk renders them live and triggers doc-link lookups.',
  },
  {
    title: 'Token-Based Auth',
    desc: 'Short-lived tokens scoped per channel, generated server-side from your App Certificate. The browser client never sees your credentials.',
  },
]

const useCases = [
  { emoji: '📚', title: 'Documentation Sites', desc: 'Help developers find answers faster. Reduce support ticket volume by letting users ask questions conversationally.' },
  { emoji: '👨‍💻', title: 'Developer Portals', desc: 'Give API consumers an interactive voice assistant built right into your portal. No third-party chatbot required.' },
  { emoji: '🔓', title: 'Open Source Projects', desc: 'Lower the barrier to entry for new contributors. Help them understand your codebase through conversation.' },
]

const techTable = [
  { layer: 'Voice pipeline', tech: 'Agora Conversational AI Engine' },
  { layer: 'Real-time transport', tech: 'Agora SD-RTN' },
  { layer: 'Live transcripts', tech: 'Agora RTM' },
  { layer: 'Speech-to-text', tech: 'Deepgram nova-3' },
  { layer: 'LLM', tech: 'GPT-4o-mini (via Agora)' },
  { layer: 'Text-to-speech', tech: 'MiniMax (via Agora)' },
  { layer: 'Framework', tech: 'Next.js 15 (App Router)' },
  { layer: 'Search / RAG', tech: 'MiniSearch (BM25, in-memory)' },
  { layer: 'Client widget', tech: 'Vanilla JS — zero dependencies' },
]

// ── Documentation data ────────────────────────────────────────────────────────

const docsTabs = ['How It Works', 'Configuration', 'Integration', 'Deployment', 'Roadmap']

const docsContent: Record<string, React.ReactNode> = {
  'How It Works': (
    <div className="space-y-8">
      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>Architecture Overview</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: '#888888' }}>
          DocTalk has two parts: a <span style={{ color: BL }}>server you deploy</span> and a <span style={{ color: BL }}>client widget</span> any website embeds.
          The widget opens an iframe pointing to your DocTalk server — that iframe owns the entire voice session. Your host website is never involved.
        </p>
        <pre className="code-block p-4 text-xs overflow-x-auto">
          <code style={{ color: '#555555' }}>{`Your website                        DocTalk server (you deploy)
────────────                        ───────────────────────────
doctalk.js (2 lines)           →    /doctalk.js       widget script
DocTalk.init({ apiBase })      →    /embed            voice UI (iframe)
                               →    /api/invite-agent starts Agora agent
                               →    /api/search-links doc links per response`}</code>
        </pre>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>Full Request Flow</h3>
        <div className="space-y-3">
          {[
            ['1', 'User clicks "Talk to Docs" button on your website'],
            ['2', 'doctalk.js opens an iframe → /embed?ctx=<page context>'],
            ['3', 'DocTalkEmbed calls /api/generate-agora-token → gets RTC + RTM tokens'],
            ['4', 'DocTalkEmbed calls /api/invite-agent → starts Agora agent; server loads docs + builds system prompt'],
            ['5', 'Agora agent joins the RTC channel'],
            ['6', 'User speaks → Deepgram ASR → GPT-4o-mini → MiniMax TTS → user hears answer'],
            ['7', 'Agora RTM sends word-by-word transcript to the browser'],
            ['8', 'After each agent turn: /api/search-links fetches top 3 doc pages → shown as chips'],
          ].map(([n, text]) => (
            <div key={n} className="flex gap-3 items-start">
              <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono" style={{ background: 'rgba(9,157,253,0.12)', border: '1px solid rgba(9,157,253,0.25)', color: B }}>{n}</span>
              <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>MiniSearch RAG</h3>
        <p className="text-sm leading-relaxed mb-3" style={{ color: '#888888' }}>
          DocTalk indexes your documentation using MiniSearch (BM25 keyword search) in two layers per session:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl p-4" style={{ background: 'rgba(9,157,253,0.04)', border: '1px solid rgba(9,157,253,0.12)' }}>
            <div className="text-xs font-mono font-semibold mb-2" style={{ color: B }}>Layer 1 — Priority Base</div>
            <p className="text-sm" style={{ color: '#888888' }}>Up to 280K chars from your docs ordered by importance: intro → AI/conversational → real-time guides → API references → everything else.</p>
          </div>
          <div className="rounded-xl p-4" style={{ background: 'rgba(9,157,253,0.04)', border: '1px solid rgba(9,157,253,0.12)' }}>
            <div className="text-xs font-mono font-semibold mb-2" style={{ color: BL }}>Layer 2 — Context Search</div>
            <p className="text-sm" style={{ color: '#888888' }}>Up to 40K additional chars retrieved by searching for the user's current page context (title + URL path) passed via <code>?ctx=</code>.</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>Project Structure</h3>
        <pre className="code-block p-4 text-xs overflow-x-auto">
          <code>{`doc-talk/
├── app/
│   ├── api/
│   │   ├── generate-agora-token/   `}<span style={{ color: '#555' }}># RTC + RTM token generation</span>{`
│   │   ├── invite-agent/           `}<span style={{ color: '#555' }}># Starts the Agora voice agent</span>{`
│   │   ├── stop-conversation/      `}<span style={{ color: '#555' }}># Stops the agent</span>{`
│   │   └── search-links/           `}<span style={{ color: '#555' }}># Related doc links for transcript</span>{`
│   ├── embed/                      `}<span style={{ color: '#555' }}># Full-screen voice UI (loaded in iframe)</span>{`
│   └── page.tsx                    `}<span style={{ color: '#555' }}># Demo landing page</span>{`
├── components/
│   ├── DocTalkEmbed.tsx            `}<span style={{ color: '#555' }}># Embed page orchestration</span>{`
│   ├── DocTalkWidget.tsx           `}<span style={{ color: '#555' }}># Floating button widget</span>{`
│   └── DocConversation.tsx         `}<span style={{ color: '#555' }}># Core RTC + RTM conversation UI</span>{`
├── lib/
│   ├── search-index.ts             `}<span style={{ color: '#555' }}># MiniSearch index builder</span>{`
│   ├── docs-loader.ts              `}<span style={{ color: '#555' }}># Docs content loading</span>{`
│   ├── system-prompt.ts            `}<span style={{ color: '#555' }}># Agent system prompt builder</span>{`
│   └── agora.ts                    `}<span style={{ color: '#555' }}># Agora token + agent API helpers</span>{`
└── public/
    └── doctalk.js                  `}<span style={{ color: '#555' }}># The client SDK — drop into any website</span></code>
        </pre>
      </div>
    </div>
  ),

  'Configuration': (
    <div className="space-y-8">
      <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>
        All configuration is done via environment variables in <code className="font-mono text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(9,157,253,0.1)', color: BL }}>.env.local</code>.
        Start from <code className="font-mono text-xs" style={{ color: BL }}>cp .env.local.example .env.local</code>.
      </p>

      <div>
        <h3 className="font-display font-bold text-lg mb-4" style={{ color: '#FFFFFF' }}>Required</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(9,157,253,0.12)' }}>
                <th className="text-left py-2 pr-4 font-mono text-xs" style={{ color: B }}>Variable</th>
                <th className="text-left py-2 font-mono text-xs" style={{ color: '#555' }}>Description</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'rgba(9,157,253,0.06)' }}>
              {[
                ['NEXT_PUBLIC_AGORA_APP_ID', 'Your Agora project App ID — from console.agora.io'],
                ['NEXT_AGORA_APP_CERTIFICATE', 'Your Agora App Certificate — keep server-side only'],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td className="py-2.5 pr-4 font-mono text-xs align-top" style={{ color: BL }}>{k}</td>
                  <td className="py-2.5 text-xs" style={{ color: '#888' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-lg mb-2" style={{ color: '#FFFFFF' }}>Docs Source (pick one)</h3>
        <p className="text-xs mb-4" style={{ color: '#555' }}>You must provide your documentation content via one of these three options.</p>
        <div className="space-y-4">
          <div className="rounded-xl p-4" style={{ background: 'rgba(9,157,253,0.04)', border: '1px solid rgba(9,157,253,0.12)' }}>
            <div className="text-xs font-mono font-semibold mb-2" style={{ color: B }}>Option A — Local folder (development only)</div>
            <pre className="code-block p-3 text-xs mb-2"><code style={{ color: BL }}>DOCS_PATH=/path/to/your/docs/folder</code></pre>
            <p className="text-xs" style={{ color: '#555' }}>DocTalk reads all .md and .mdx files recursively. Not suitable for Vercel or cloud deployments.</p>
          </div>
          <div className="rounded-xl p-4" style={{ background: 'rgba(9,157,253,0.04)', border: '1px solid rgba(9,157,253,0.12)' }}>
            <div className="text-xs font-mono font-semibold mb-2" style={{ color: B }}>Option B — Remote llms.txt URL (recommended for production)</div>
            <pre className="code-block p-3 text-xs mb-2"><code style={{ color: BL }}>DOCS_LLM_URL=https://docs.yourcompany.com/llms.txt</code></pre>
            <p className="text-xs" style={{ color: '#555' }}>Many docs platforms expose an llms.txt — a single plain-text file of your entire docs optimised for LLM consumption. Fetched on each session start.</p>
          </div>
          <div className="rounded-xl p-4" style={{ background: 'rgba(9,157,253,0.04)', border: '1px solid rgba(9,157,253,0.12)' }}>
            <div className="text-xs font-mono font-semibold mb-2" style={{ color: B }}>Option C — Inline string</div>
            <pre className="code-block p-3 text-xs mb-2"><code style={{ color: BL }}>{`DOCS_CONTENT="# My Product\\n\\nMy product does X..."`}</code></pre>
            <p className="text-xs" style={{ color: '#555' }}>Paste docs directly as an env variable. Good for quick tests or very small docs sets.</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-lg mb-4" style={{ color: '#FFFFFF' }}>Branding</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(9,157,253,0.12)' }}>
                <th className="text-left py-2 pr-4 font-mono text-xs" style={{ color: B }}>Variable</th>
                <th className="text-left py-2 pr-4 font-mono text-xs" style={{ color: '#555' }}>Default</th>
                <th className="text-left py-2 font-mono text-xs" style={{ color: '#555' }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['COMPANY_NAME', '"this product"', 'Used in the agent\'s system prompt'],
                ['AGENT_NAME', '"Assistant"', 'The assistant\'s display name'],
                ['AGENT_GREETING', '(none)', 'First thing the agent says when a session starts'],
                ['DOCS_BASE_URL', '(none)', 'Base URL of your docs site, e.g. https://docs.yourcompany.com'],
                ['DOCS_URL_LOCALE', 'en', 'Locale prefix for doc URLs'],
              ].map(([k, d, v]) => (
                <tr key={k} style={{ borderBottom: '1px solid rgba(9,157,253,0.06)' }}>
                  <td className="py-2.5 pr-4 font-mono text-xs align-top" style={{ color: BL }}>{k}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs align-top" style={{ color: '#555' }}>{d}</td>
                  <td className="py-2.5 text-xs" style={{ color: '#888' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  ),

  'Integration': (
    <div className="space-y-8">
      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>The 2-Line Embed</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: '#888888' }}>
          Add these two lines to the bottom of your <code className="font-mono text-xs" style={{ color: BL }}>&lt;body&gt;</code> on any HTML page.
          A floating "Talk to Docs" button appears in the bottom-right corner.
        </p>
        <pre className="code-block p-4 text-xs overflow-x-auto">
          <code>
            <span style={{ color: '#555' }}>{`<!-- Add to the bottom of your <body> -->\n`}</span>
            <span style={{ color: BL }}>{`<script`}</span>
            <span style={{ color: B }}>{` src`}</span>
            <span style={{ color: '#888' }}>{`=`}</span>
            <span style={{ color: '#86efac' }}>{`"https://YOUR-DOCTALK-URL/doctalk.js"`}</span>
            <span style={{ color: BL }}>{`></script>\n`}</span>
            <span style={{ color: BL }}>{`<script>`}</span>
            <span style={{ color: '#888' }}>{`\n  DocTalk.init({\n    `}</span>
            <span style={{ color: B }}>{`apiBase`}</span>
            <span style={{ color: '#888' }}>{`: `}</span>
            <span style={{ color: '#86efac' }}>{`'https://YOUR-DOCTALK-URL'`}</span>
            <span style={{ color: '#888' }}>{`\n  });\n`}</span>
            <span style={{ color: BL }}>{`</script>`}</span>
          </code>
        </pre>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>All Widget Options</h3>
        <pre className="code-block p-4 text-xs overflow-x-auto">
          <code>
            <span style={{ color: BL }}>DocTalk</span>
            <span style={{ color: '#888' }}>.</span>
            <span style={{ color: B }}>init</span>
            <span style={{ color: '#888' }}>{'({'}</span>
            <span style={{ color: '#888' }}>{`\n  `}</span>
            <span style={{ color: B }}>apiBase</span>
            <span style={{ color: '#888' }}>{': '}</span>
            <span style={{ color: '#86efac' }}>'https://your-doctalk.vercel.app'</span>
            <span style={{ color: '#555' }}>,  // required</span>
            <span style={{ color: '#888' }}>{`\n  `}</span>
            <span style={{ color: B }}>label</span>
            <span style={{ color: '#888' }}>{': '}</span>
            <span style={{ color: '#86efac' }}>'Talk to Docs'</span>
            <span style={{ color: '#555' }}>,            // button label</span>
            <span style={{ color: '#888' }}>{`\n  `}</span>
            <span style={{ color: B }}>position</span>
            <span style={{ color: '#888' }}>{': '}</span>
            <span style={{ color: '#86efac' }}>'bottom-right'</span>
            <span style={{ color: '#555' }}>,        // or 'bottom-left'</span>
            <span style={{ color: '#888' }}>{`\n  `}</span>
            <span style={{ color: B }}>color</span>
            <span style={{ color: '#888' }}>{': '}</span>
            <span style={{ color: '#86efac' }}>'#2563eb'</span>
            <span style={{ color: '#555' }}>,             // button color</span>
            <span style={{ color: '#888' }}>{'\n});'}</span>
          </code>
        </pre>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>React / Next.js Integration</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: '#888888' }}>Load the widget script inside a useEffect:</p>
        <pre className="code-block p-4 text-xs overflow-x-auto">
          <code>
            <span style={{ color: BL }}>useEffect</span>
            <span style={{ color: '#888' }}>{'(() => {\n  const '}</span>
            <span style={{ color: '#FFFFFF' }}>script</span>
            <span style={{ color: '#888' }}>{' = document.'}</span>
            <span style={{ color: B }}>createElement</span>
            <span style={{ color: '#888' }}>{"('script');\n  script."}</span>
            <span style={{ color: '#FFFFFF' }}>src</span>
            <span style={{ color: '#888' }}>{' = '}</span>
            <span style={{ color: '#86efac' }}>'https://your-doctalk.vercel.app/doctalk.js'</span>
            <span style={{ color: '#888' }}>{';\n  script.'}</span>
            <span style={{ color: '#FFFFFF' }}>onload</span>
            <span style={{ color: '#888' }}>{' = () => {\n    (window as any).'}</span>
            <span style={{ color: BL }}>DocTalk</span>
            <span style={{ color: '#888' }}>{'.'}</span>
            <span style={{ color: B }}>init</span>
            <span style={{ color: '#888' }}>{"({ apiBase: 'https://your-doctalk.vercel.app' });\n  };\n  document.body."}</span>
            <span style={{ color: B }}>appendChild</span>
            <span style={{ color: '#888' }}>{'(script);\n  return () => document.body.'}</span>
            <span style={{ color: B }}>removeChild</span>
            <span style={{ color: '#888' }}>{'(script);\n}, []);'}</span>
          </code>
        </pre>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>Direct iframe Embed</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: '#888888' }}>
          Use the <code className="font-mono text-xs" style={{ color: BL }}>/embed</code> page directly without doctalk.js if you want full control:
        </p>
        <pre className="code-block p-4 text-xs overflow-x-auto">
          <code>
            <span style={{ color: BL }}>{'<iframe\n'}</span>
            <span style={{ color: '#888' }}>{'  '}</span>
            <span style={{ color: B }}>src</span>
            <span style={{ color: '#888' }}>{'='}</span>
            <span style={{ color: '#86efac' }}>"https://your-doctalk.vercel.app/embed?ctx=Getting+Started"</span>
            <span style={{ color: BL }}>{'\n  '}</span>
            <span style={{ color: B }}>width</span>
            <span style={{ color: '#888' }}>{'="400" '}</span>
            <span style={{ color: B }}>height</span>
            <span style={{ color: '#888' }}>{'="600"\n  '}</span>
            <span style={{ color: B }}>allow</span>
            <span style={{ color: '#888' }}>{'='}</span>
            <span style={{ color: '#86efac' }}>"microphone"</span>
            <span style={{ color: '#888' }}>{'\n  '}</span>
            <span style={{ color: B }}>style</span>
            <span style={{ color: '#888' }}>{'='}</span>
            <span style={{ color: '#86efac' }}>"border: none; border-radius: 12px;"</span>
            <span style={{ color: BL }}>{'\n/>'}</span>
          </code>
        </pre>
        <p className="text-xs mt-2" style={{ color: '#555' }}>
          The <code style={{ color: BL }}>allow="microphone"</code> attribute is required — without it the browser blocks microphone access inside the iframe.
        </p>
      </div>
    </div>
  ),

  'Deployment': (
    <div className="space-y-8">
      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>Deploy to Vercel (Recommended)</h3>
        <div className="space-y-4">
          {[
            {
              n: '1',
              title: 'Push to GitHub',
              content: (
                <pre className="code-block p-3 text-xs mt-2"><code style={{ color: BL }}>{`git remote add origin https://github.com/your-org/doc-talk.git
git push -u origin main`}</code></pre>
              ),
            },
            {
              n: '2',
              title: 'Import on Vercel',
              content: <p className="text-xs mt-1" style={{ color: '#888' }}>Go to vercel.com → New Project → Import your GitHub repo. Vercel auto-detects Next.js — no build config needed.</p>,
            },
            {
              n: '3',
              title: 'Set Environment Variables',
              content: (
                <div className="mt-2 overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr style={{ borderBottom: '1px solid rgba(9,157,253,0.12)' }}>
                        <th className="text-left py-1.5 pr-4 font-mono" style={{ color: B }}>Variable</th>
                        <th className="text-left py-1.5 font-mono" style={{ color: '#555' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['NEXT_PUBLIC_AGORA_APP_ID', 'Your Agora App ID'],
                        ['NEXT_AGORA_APP_CERTIFICATE', 'Your Agora App Certificate'],
                        ['DOCS_LLM_URL', 'https://docs.yourcompany.com/llms.txt'],
                        ['COMPANY_NAME', 'Your company name'],
                        ['AGENT_NAME', "Your assistant's name"],
                        ['AGENT_GREETING', 'Opening message'],
                        ['DOCS_BASE_URL', 'Your docs site base URL'],
                      ].map(([k, v]) => (
                        <tr key={k} style={{ borderBottom: '1px solid rgba(9,157,253,0.06)' }}>
                          <td className="py-1.5 pr-4 font-mono" style={{ color: BL }}>{k}</td>
                          <td className="py-1.5" style={{ color: '#888' }}>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ),
            },
            {
              n: '4',
              title: 'Deploy & Update Your Site',
              content: (
                <pre className="code-block p-3 text-xs mt-2"><code>
                  <span style={{ color: BL }}>{`<script `}</span>
                  <span style={{ color: B }}>src</span>
                  <span style={{ color: '#888' }}>=</span>
                  <span style={{ color: '#86efac' }}>"https://your-project.vercel.app/doctalk.js"</span>
                  <span style={{ color: BL }}>{`></script>\n`}</span>
                  <span style={{ color: BL }}>{`<script>`}</span>
                  <span style={{ color: '#888' }}>{`\n  DocTalk.init({ apiBase: `}</span>
                  <span style={{ color: '#86efac' }}>'https://your-project.vercel.app'</span>
                  <span style={{ color: '#888' }}>{` });\n`}</span>
                  <span style={{ color: BL }}>{`</script>`}</span>
                </code></pre>
              ),
            },
          ].map(({ n, title, content }) => (
            <div key={n} className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono mt-0.5" style={{ background: 'rgba(9,157,253,0.12)', border: '1px solid rgba(9,157,253,0.25)', color: B }}>{n}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: '#FFFFFF' }}>{title}</p>
                {content}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>Production Checklist</h3>
        <div className="space-y-3">
          {[
            { must: true, item: 'Use DOCS_LLM_URL — local DOCS_PATH does not work on cloud deployments' },
            { must: true, item: 'Add API auth to /api/invite-agent — without this, anyone can create agents on your Agora account' },
            { must: true, item: 'Set DOCS_BASE_URL to your real docs URL so transcript links work' },
            { must: false, item: 'Rate limit /api/invite-agent per IP — use @upstash/ratelimit (free tier) to protect your Agora credits' },
            { must: false, item: 'Enable Agora Presence in the Agora Console — suppresses a non-fatal -13001 RTM warning' },
            { must: false, item: 'Test at real iframe dimensions (380×560px) — not at full-browser /embed' },
          ].map(({ must, item }) => (
            <div key={item} className="flex gap-3 items-start">
              <span className="flex-shrink-0 text-xs font-mono font-bold px-1.5 py-0.5 rounded mt-0.5" style={must ? { background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.25)' } : { background: 'rgba(9,157,253,0.08)', color: B, border: '1px solid rgba(9,157,253,0.2)' }}>
                {must ? 'MUST' : 'REC'}
              </span>
              <p className="text-sm" style={{ color: '#888' }}>{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>Other Platforms</h3>
        <p className="text-sm mb-3" style={{ color: '#888' }}>DocTalk is a standard Next.js app. It runs on any platform that supports Node.js:</p>
        <div className="flex flex-wrap gap-2">
          {['Railway', 'Render', 'Self-hosted (nginx)', 'Docker'].map(p => (
            <span key={p} className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: 'rgba(9,157,253,0.08)', border: '1px solid rgba(9,157,253,0.18)', color: B }}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  ),

  'Roadmap': (
    <div className="space-y-8">
      {[
        {
          category: 'RAG Quality (Most Impactful)',
          color: B,
          items: [
            { title: 'Per-question retrieval', priority: 'HIGH', desc: 'A custom LLM proxy that intercepts every LLM call, searches MiniSearch with the actual user question, and injects the most relevant chunks. Makes DocTalk handle any docs size with no quality loss.' },
            { title: 'Persistent index', priority: 'MED', desc: 'MiniSearch rebuilds from disk on every cold start. Fix: serialise the index to a file on first build and reload from file on subsequent starts.' },
            { title: 'Vector search option', priority: 'MED', desc: 'Add an optional adapter for Pinecone, Weaviate, or pgvector for semantic search — better results on natural-language questions that don\'t use exact doc terminology.' },
          ],
        },
        {
          category: 'Security',
          color: '#ef4444',
          items: [
            { title: 'API auth on /api/invite-agent', priority: 'MUST', desc: 'Currently open — anyone can call it. Add Authorization: Bearer <token> validation. See Deployment → Production checklist.' },
            { title: 'Rate limiting', priority: 'REC', desc: 'Add per-IP rate limiting on /api/invite-agent to prevent credit abuse. @upstash/ratelimit is a good fit (free tier, works on Vercel edge).' },
          ],
        },
        {
          category: 'Multi-tenant',
          color: BL,
          items: [
            { title: 'Config per-request', priority: 'MED', desc: 'Accept companyId from the widget and look up per-company config from a database. Enables running DocTalk as a shared service for multiple teams.' },
            { title: 'Multiple doc sources', priority: 'LOW', desc: 'Let different pages or embed instances point to different docs sources at runtime, rather than one fixed env variable per deployment.' },
          ],
        },
        {
          category: 'Voice Quality',
          color: '#4ade80',
          items: [
            { title: 'Interruption tuning', priority: 'MED', desc: 'Expose speech_threshold, interrupt_duration_ms, and silence_duration_ms as env variables. Different languages and speaking styles need different values.' },
            { title: 'Multi-language support', priority: 'MED', desc: 'Deepgram nova-3 supports 36 languages. Add a DOCS_LANGUAGE env var and pass it to the STT configuration for non-English docs teams.' },
          ],
        },
        {
          category: 'Analytics',
          color: '#fbbf24',
          items: [
            { title: 'Question logging', priority: 'MED', desc: 'Log each user question (anonymised) so docs teams can see what users ask most and improve coverage accordingly.' },
            { title: 'Unanswered question tracking', priority: 'LOW', desc: 'Detect when the agent says it doesn\'t have the answer and flag those questions for docs team review — a direct signal for docs gaps.' },
          ],
        },
      ].map(({ category, color, items }) => (
        <div key={category}>
          <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2" style={{ color: '#FFFFFF' }}>
            <span className="w-2 h-2 rounded-full" style={{ background: color }} />
            {category}
          </h3>
          <div className="space-y-3">
            {items.map(({ title, priority, desc }) => (
              <div key={title} className="rounded-xl p-4 flex gap-3" style={{ background: 'rgba(9,157,253,0.03)', border: '1px solid rgba(9,157,253,0.1)' }}>
                <span className="flex-shrink-0 text-xs font-mono font-bold px-1.5 py-0.5 rounded h-fit mt-0.5" style={
                  priority === 'MUST' ? { background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)' }
                  : priority === 'HIGH' ? { background: `rgba(9,157,253,0.12)`, color: B, border: `1px solid rgba(9,157,253,0.25)` }
                  : priority === 'MED' ? { background: 'rgba(251,191,36,0.1)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.2)' }
                  : { background: 'rgba(255,255,255,0.05)', color: '#555', border: '1px solid rgba(255,255,255,0.1)' }
                }>{priority}</span>
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#FFFFFF' }}>{title}</p>
                  <p className="text-xs leading-relaxed" style={{ color: '#888' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
}

// ── FAQ ───────────────────────────────────────────────────────────────────────

const faqs = [
  {
    q: 'Do I need to pay for DocTalk?',
    a: 'DocTalk is MIT licensed and completely free. You pay Agora directly for Conversational AI Engine usage at $0.10/minute. New Agora accounts get free credits to get started — no credit card required to sign up.',
  },
  {
    q: 'Is my documentation data safe?',
    a: 'Yes. DocTalk is self-hosted — your docs never leave your own servers. The Agora AI agent processes the conversation in real time and does not store your content. You own your infrastructure.',
  },
  {
    q: 'Can I use it with any docs platform?',
    a: 'DocTalk is just 2 lines of HTML — it works with any website: Docusaurus, MkDocs, Mintlify, GitBook, ReadTheDocs, or a plain static site. Any platform that lets you add a script tag.',
  },
  {
    q: 'What documentation formats are supported?',
    a: 'DocTalk reads .md and .mdx files from a local folder, fetches an llms.txt URL from your docs site, or accepts an inline string. The most production-friendly option is DOCS_LLM_URL pointing to your docs platform\'s llms.txt export.',
  },
  {
    q: 'How good is the answer quality?',
    a: 'Powered by GPT-4o-mini with your full documentation loaded as context. DocTalk uses MiniSearch (BM25) to pre-load the most relevant sections for the current page and user question. For very large docs, per-question retrieval (on the roadmap) improves quality further.',
  },
  {
    q: 'Do I need to create an Agora account?',
    a: 'Yes — DocTalk uses your own Agora credentials so all usage is billed directly to you with full transparency. Sign up free at console.agora.io, create a project, and paste your App ID and App Certificate into .env.local.',
  },
]

// ── helpers ───────────────────────────────────────────────────────────────────

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] origin-left h-[2px]"
      style={{ scaleX, background: `linear-gradient(90deg, ${B}, ${BL})` }}
    />
  )
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      className="glass-card overflow-hidden cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between gap-4 p-6">
        <span className="text-sm font-semibold leading-snug" style={{ color: '#FFFFFF' }}>{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
          <ChevronDown className="w-4 h-4" style={{ color: B }} />
        </motion.div>
      </div>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ overflow: 'hidden' }}
      >
        <p className="px-6 pb-6 text-sm leading-relaxed" style={{ color: '#888888' }}>{a}</p>
      </motion.div>
    </motion.div>
  )
}

// ── page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  const [activeTab, setActiveTab] = useState('How It Works')

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />

      {/* Aurora background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="dot-grid" />
        <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '600px', background: 'radial-gradient(ellipse, rgba(9,157,253,0.12) 0%, transparent 70%)', filter: 'blur(60px)', borderRadius: '50%' }} />
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="sticky top-0 z-50"
        style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', background: 'rgba(5,5,5,0.85)', borderBottom: '1px solid rgba(9,157,253,0.12)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-bold text-[15px] tracking-tight gradient-text">DocTalk SDK</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {[
              { label: 'Features', href: '#features' },
              { label: 'How It Works', href: '#howworks' },
              { label: 'Docs', href: '#docs' },
              { label: 'FAQ', href: '#faq' },
            ].map(link => (
              <a key={link.label} href={link.href} className="text-sm transition-colors" style={{ color: '#888888' }}
                onMouseEnter={e => ((e.target as HTMLElement).style.color = '#FFFFFF')}
                onMouseLeave={e => ((e.target as HTMLElement).style.color = '#888888')}
              >
                {link.label}
              </a>
            ))}
            <a href="https://github.com/anandwana001/doc-talk" target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2 text-sm font-display font-bold">
              ⭐ Star on GitHub
            </a>
          </div>
          <div className="md:hidden">
            <a href="https://github.com/anandwana001/doc-talk" target="_blank" rel="noopener noreferrer" className="btn-primary px-4 py-2 text-sm">
              ⭐ Star
            </a>
          </div>
        </div>
      </motion.nav>

      {/* ── HERO ── */}
      <section className="relative z-10 min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden pt-16 pb-0">
        <div className="max-w-5xl mx-auto text-center w-full">

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ border: `1px solid rgba(9,157,253,0.35)`, background: 'rgba(9,157,253,0.08)' }}
          >
            <span className="text-base leading-none">🎙️</span>
            <span className="section-label tracking-widest">Voice AI SDK for Documentation · Powered by Agora</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display font-bold leading-[0.92] tracking-[-0.04em] mb-4 text-balance"
            style={{ fontSize: 'clamp(52px, 8vw, 100px)', color: '#FFFFFF' }}
          >
            Your docs,<br />
            <span className="gradient-text">now interactive.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#888888' }}
          >
            Drop 2 lines of HTML into any documentation site to add a self-hosted voice assistant.
            Real-time conversations powered by Agora SD-RTN with sub-500ms latency.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 justify-center mb-16"
          >
            <a href="https://github.com/anandwana001/doc-talk" target="_blank" rel="noopener noreferrer" className="btn-primary px-8 py-4 text-base font-display font-bold">
              ⭐ Star on GitHub <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#docs" className="btn-ghost px-8 py-4 text-base font-display font-bold">
              Read the Docs
            </a>
          </motion.div>

          {/* Hero panel */}
          <div className="hero-panel max-w-xl mx-auto pb-0">
            <div className="shimmer-panel-wrapper">
              <div className="shimmer-panel-inner">
                <div className="flex items-center gap-2 px-4 py-3" style={{ background: '#030303', borderBottom: '1px solid rgba(9,157,253,0.1)' }}>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
                    <div className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
                    <div className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
                  </div>
                  <span className="mx-auto font-mono text-xs" style={{ color: '#555' }}>DocTalk · Voice Session Active</span>
                </div>
                <div className="p-6 text-left">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display font-bold text-sm gradient-text">DocTalk</span>
                    <div className="flex items-center gap-1.5 text-xs" style={{ color: '#4ade80' }}>
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4ade80' }} />
                      Live
                    </div>
                  </div>
                  <div className="space-y-4 mb-5">
                    <div>
                      <div className="text-xs font-mono mb-1" style={{ color: '#555555' }}>User</div>
                      <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.8)' }}>How do I add authentication to my API requests?</p>
                    </div>
                    <div>
                      <div className="text-xs font-mono mb-1" style={{ color: B }}>Assistant</div>
                      <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>For API authentication, you'll want to add an Authorization header with a Bearer token. First, generate a token from your account settings, then include it in every request header…</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['Authentication Guide', 'API Reference', 'Quick Start'].map((link) => (
                      <span key={link} className="px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1" style={{ background: 'rgba(9,157,253,0.08)', border: '1px solid rgba(9,157,253,0.2)', color: B }}>
                        <FileCode className="w-2.5 h-2.5" /> {link}
                      </span>
                    ))}
                  </div>
                  <div className="rounded-lg px-4 py-3 flex items-center gap-4" style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(9,157,253,0.1)' }}>
                    <Mic className="w-4 h-4 flex-shrink-0" style={{ color: B }} />
                    <div className="flex gap-1 flex-1">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="rounded-full flex-1" style={{ height: `${8 + Math.sin(i * 0.7) * 6}px`, background: `rgba(9,157,253,${0.3 + Math.abs(Math.sin(i * 0.5)) * 0.5})` }} />
                      ))}
                    </div>
                    <span className="text-xs flex-shrink-0" style={{ color: '#555' }}>Listening…</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="glass-card grid grid-cols-2 md:grid-cols-4 overflow-hidden">
            {metrics.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                viewport={{ once: true, margin: '-60px' }}
                className="metric-divider py-8 px-6 text-center"
              >
                <div className="font-display font-bold mb-1 gradient-text" style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}>
                  {m.value}
                </div>
                <div className="text-sm font-semibold mb-0.5" style={{ color: '#FFFFFF' }}>{m.label}</div>
                <div className="text-xs" style={{ color: '#888888' }}>{m.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT YOU GET ── */}
      <section className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-5">What you get</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Everything you need.<br />Nothing you don&apos;t.
            </h2>
            <p className="text-lg max-w-xl mx-auto mt-4" style={{ color: '#888888' }}>
              Two SDKs. Your infrastructure. No platform dependency.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {whatYouGet.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6, boxShadow: `0 20px 40px rgba(9,157,253,0.12)` }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  viewport={{ once: true, margin: '-60px' }}
                  className="glass-card p-8"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ background: 'rgba(9,157,253,0.1)', border: '1px solid rgba(9,157,253,0.2)' }}>
                    <Icon className="w-6 h-6" style={{ color: i === 1 ? BL : B }} />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#FFFFFF' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-5">The problem</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Docs are written for readers.<br />
              <span className="gradient-text">Your users aren&apos;t reading.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {problems.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                viewport={{ once: true, margin: '-60px' }}
                className="glass-card p-7"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2" style={{ background: '#ef4444' }} />
                  <h4 className="font-display font-bold text-lg" style={{ color: '#FFFFFF' }}>{p.title}</h4>
                </div>
                <p className="text-sm leading-relaxed pl-4" style={{ color: '#888888' }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="howworks" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="section-label mb-5">How it works</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Three steps to voice-enabled docs
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6, boxShadow: `0 20px 40px rgba(9,157,253,0.12)` }}
                  transition={{ duration: 0.65, delay: i * 0.12 }}
                  viewport={{ once: true, margin: '-60px' }}
                  className="glass-card p-8"
                >
                  <div className="font-mono text-xs font-semibold tracking-widest mb-6" style={{ color: 'rgba(9,157,253,0.4)' }}>{step.n}</div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(9,157,253,0.1)', border: '1px solid rgba(9,157,253,0.2)' }}>
                    <Icon className="w-5 h-5" style={{ color: B }} />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-4" style={{ color: '#FFFFFF' }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="section-label mb-5">Features</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Everything built in
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.65, delay: i * 0.07 }}
                  viewport={{ once: true, margin: '-60px' }}
                  className="glass-card p-6 flex flex-col"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(9,157,253,0.1)', border: '1px solid rgba(9,157,253,0.2)' }}>
                    <Icon className="w-5 h-5" style={{ color: i % 2 === 0 ? B : BL }} />
                  </div>
                  <h4 className="font-semibold mb-2" style={{ color: '#FFFFFF' }}>{f.title}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>{f.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── POWERED BY AGORA ── */}
      <section className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="section-label mb-5">Infrastructure</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Powered by Agora Conversational AI
            </h2>
            <p className="text-lg max-w-2xl mx-auto mt-4" style={{ color: '#888888' }}>
              DocTalk would not exist without Agora. Here is what Agora provides under the hood.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {agoraFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true, margin: '-60px' }}
                className="glass-card p-7"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2" style={{ background: i % 2 === 0 ? B : BL }} />
                  <h4 className="font-display font-bold text-lg" style={{ color: '#FFFFFF' }}>{f.title}</h4>
                </div>
                <p className="text-sm leading-relaxed pl-4" style={{ color: '#888888' }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK START ── */}
      <section id="quickstart" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-5">Quick start</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Live in 5 minutes
            </h2>
          </div>
          <div className="space-y-5">
            {[
              {
                title: 'Clone & install',
                code: (
                  <pre className="code-block p-4 text-xs mt-3"><code>
                    <span style={{ color: '#555' }}>$ </span><span style={{ color: BL }}>git clone</span><span style={{ color: '#888' }}> https://github.com/anandwana001/doc-talk.git{'\n'}</span>
                    <span style={{ color: '#555' }}>$ </span><span style={{ color: BL }}>cd</span><span style={{ color: '#888' }}> doc-talk{'\n'}</span>
                    <span style={{ color: '#555' }}>$ </span><span style={{ color: BL }}>pnpm install</span>
                  </code></pre>
                ),
              },
              {
                title: 'Configure environment',
                code: (
                  <pre className="code-block p-4 text-xs mt-3"><code>
                    <span style={{ color: '#555' }}>$ </span><span style={{ color: BL }}>cp</span><span style={{ color: '#888' }}> .env.local.example .env.local{'\n\n'}</span>
                    <span style={{ color: B }}>NEXT_PUBLIC_AGORA_APP_ID</span><span style={{ color: '#888' }}>=your-app-id{'\n'}</span>
                    <span style={{ color: B }}>NEXT_AGORA_APP_CERTIFICATE</span><span style={{ color: '#888' }}>=your-certificate{'\n'}</span>
                    <span style={{ color: B }}>DOCS_LLM_URL</span><span style={{ color: '#888' }}>=https://docs.yoursite.com/llms.txt{'\n'}</span>
                    <span style={{ color: B }}>COMPANY_NAME</span><span style={{ color: '#888' }}>=Your Company{'\n'}</span>
                    <span style={{ color: B }}>AGENT_NAME</span><span style={{ color: '#888' }}>=Assistant</span>
                  </code></pre>
                ),
              },
              {
                title: 'Run locally',
                code: (
                  <pre className="code-block p-4 text-xs mt-3"><code>
                    <span style={{ color: '#555' }}>$ </span><span style={{ color: BL }}>pnpm dev</span><span style={{ color: '#888' }}>{'\n\n'}</span>
                    <span style={{ color: '#555' }}>▲ Next.js ready on </span><span style={{ color: '#4ade80' }}>http://localhost:3000</span>
                  </code></pre>
                ),
              },
              {
                title: 'Embed on your docs site',
                code: (
                  <pre className="code-block p-4 text-xs mt-3"><code>
                    <span style={{ color: BL }}>{`<script `}</span><span style={{ color: B }}>src</span><span style={{ color: '#888' }}>={`"`}</span><span style={{ color: '#86efac' }}>https://your-doctalk.vercel.app/doctalk.js</span><span style={{ color: '#888' }}>{`"></`}</span><span style={{ color: BL }}>{`script>\n`}</span>
                    <span style={{ color: BL }}>{`<script>`}</span><span style={{ color: '#888' }}>{`\n  DocTalk.`}</span><span style={{ color: B }}>init</span><span style={{ color: '#888' }}>{'({ apiBase: '}</span><span style={{ color: '#86efac' }}>'https://your-doctalk.vercel.app'</span><span style={{ color: '#888' }}>{' });\n'}</span><span style={{ color: BL }}>{`</script>`}</span>
                  </code></pre>
                ),
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                viewport={{ once: true, margin: '-60px' }}
                className="glass-card p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="min-w-fit w-7 h-7 rounded-full flex items-center justify-center font-mono text-sm font-bold" style={{ background: 'rgba(9,157,253,0.12)', border: '1px solid rgba(9,157,253,0.25)', color: B }}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold" style={{ color: '#FFFFFF' }}>{item.title}</h3>
                    {item.code}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="https://console.agora.io" target="_blank" rel="noopener noreferrer" className="btn-primary px-8 py-3 text-sm inline-flex">
              Create Free Agora Account <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── DOCUMENTATION ── */}
      <section id="docs" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-5">Documentation</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Everything you need to know
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {docsTabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={activeTab === tab
                  ? { background: B, color: '#000', fontWeight: 700 }
                  : { background: 'rgba(9,157,253,0.06)', border: '1px solid rgba(9,157,253,0.15)', color: '#888888' }
                }
              >
                {tab}
              </button>
            ))}
          </div>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="glass-card p-8"
          >
            {docsContent[activeTab]}
          </motion.div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ── */}
      <section className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-5">Use cases</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Who it&apos;s for
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {useCases.map((u, i) => (
              <motion.div
                key={u.title}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true, margin: '-60px' }}
                className="glass-card p-7 text-center"
              >
                <div className="text-3xl mb-4">{u.emoji}</div>
                <h4 className="font-display font-bold text-lg mb-3" style={{ color: '#FFFFFF' }}>{u.title}</h4>
                <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>{u.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className="font-display font-bold mb-8 leading-none select-none" style={{ fontSize: '6rem', color: 'rgba(9,157,253,0.2)', lineHeight: 1 }}>"</div>
            <p className="font-display font-bold text-balance leading-tight mb-8" style={{ fontSize: 'clamp(24px, 4vw, 38px)', color: '#FFFFFF', letterSpacing: '-0.02em' }}>
              My users stopped filing &ldquo;where is X?&rdquo; support tickets. They just ask. DocTalk paid for itself in the first week.
            </p>
            <cite className="text-sm not-italic" style={{ color: '#888888' }}>
              — A developer using DocTalk on their docs site
            </cite>
          </motion.blockquote>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-5">Technology stack</p>
            <h2 className="font-display font-bold" style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Built on the right tools
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden"
          >
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(9,157,253,0.12)' }}>
                  <th className="text-left px-6 py-4 text-xs font-mono tracking-widest" style={{ color: '#555' }}>LAYER</th>
                  <th className="text-left px-6 py-4 text-xs font-mono tracking-widest" style={{ color: '#555' }}>TECHNOLOGY</th>
                </tr>
              </thead>
              <tbody>
                {techTable.map((row, i) => (
                  <tr key={row.layer} style={{ borderBottom: i < techTable.length - 1 ? '1px solid rgba(9,157,253,0.07)' : 'none' }}>
                    <td className="px-6 py-4 text-sm" style={{ color: '#888' }}>{row.layer}</td>
                    <td className="px-6 py-4 text-sm font-medium" style={{ color: i % 2 === 0 ? B : BL }}>{row.tech}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-5">FAQ</p>
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              Common questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.05 }} viewport={{ once: true }}>
                <FaqItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative z-10 py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div style={{ width: '900px', height: '500px', borderRadius: '50%', background: `radial-gradient(ellipse, rgba(9,157,253,0.15) 0%, transparent 70%)`, filter: 'blur(80px)' }} />
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true, margin: '-80px' }} className="space-y-8">
            <h2 className="font-display font-bold text-balance" style={{ fontSize: 'clamp(44px, 7vw, 80px)', color: '#FFFFFF', letterSpacing: '-0.04em', lineHeight: '0.95' }}>
              Give your docs a voice.
            </h2>
            <p className="text-lg" style={{ color: '#888888' }}>
              Open source. Self-hosted. Powered by Agora Conversational AI.
            </p>

            {/* Community cards */}
            <motion.div
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }} viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-4 pt-2"
            >
              <a href="https://discord.gg/QfgBCvuX4d" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-xl text-left transition-all"
                style={{ background: 'rgba(88,101,242,0.08)', border: '1px solid rgba(88,101,242,0.25)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(88,101,242,0.15)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(88,101,242,0.5)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(88,101,242,0.08)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(88,101,242,0.25)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(88,101,242,0.15)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#5865F2">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.012.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold mb-0.5" style={{ color: '#FFFFFF' }}>Join Discord</div>
                  <div className="text-xs" style={{ color: '#888888' }}>Get help and stay up to date</div>
                </div>
                <ArrowRight className="w-4 h-4 ml-auto flex-shrink-0" style={{ color: '#5865F2' }} />
              </a>
              <a href="https://x.com/AgoraIO" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-xl text-left transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold mb-0.5" style={{ color: '#FFFFFF' }}>Follow @AgoraIO on X</div>
                  <div className="text-xs" style={{ color: '#888888' }}>Release announcements & updates</div>
                </div>
                <ArrowRight className="w-4 h-4 ml-auto flex-shrink-0" style={{ color: '#888888' }} />
              </a>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <a href="https://github.com/anandwana001/doc-talk" target="_blank" rel="noopener noreferrer" className="btn-primary px-10 py-4 text-base font-display font-bold">
                ⭐ Star on GitHub <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://console.agora.io" target="_blank" rel="noopener noreferrer" className="btn-ghost px-10 py-4 text-base font-display font-bold">
                Get Free Agora Account
              </a>
            </div>
            <div className="flex items-center justify-center gap-5 pt-8 flex-wrap text-xs font-mono tracking-wide" style={{ color: '#555555' }}>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" />MIT License</span>
              <span>·</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" />Built with Agora RTC</span>
              <span>·</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" />Self-Hosted</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 py-12 px-4 sm:px-6 lg:px-8" style={{ borderTop: '1px solid rgba(9,157,253,0.1)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8 items-center">
            <div>
              <div className="font-display font-bold text-lg gradient-text mb-1">DocTalk SDK</div>
              <div className="text-xs" style={{ color: '#555555' }}>Voice AI for Documentation · Powered by Agora</div>
            </div>
            <div className="flex justify-start md:justify-center gap-6 text-sm flex-wrap">
              {[
                { label: 'GitHub', href: 'https://github.com/anandwana001/doc-talk' },
                { label: 'Issues', href: 'https://github.com/anandwana001/doc-talk/issues' },
                { label: 'MIT License', href: 'https://github.com/anandwana001/doc-talk/blob/main/LICENSE' },
                { label: 'Discord', href: 'https://discord.gg/QfgBCvuX4d' },
                { label: 'Agora Console', href: 'https://console.agora.io' },
              ].map(link => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="transition-colors" style={{ color: '#555555' }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.color = '#FFFFFF')}
                  onMouseLeave={e => ((e.target as HTMLElement).style.color = '#555555')}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="text-right text-xs" style={{ color: '#555555' }}>
              <p>MIT License</p>
              <p>Built by Akshay Nandwana</p>
            </div>
          </div>
          <div className="pt-8 text-center text-xs" style={{ borderTop: '1px solid rgba(9,157,253,0.08)', color: '#444444' }}>
            © 2026 DocTalk SDK. Open source. Not affiliated with Agora Inc.
          </div>
        </div>
      </footer>
    </div>
  )
}
