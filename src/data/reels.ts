export type Reel = {
  id: string;
  title: string;
  category: string;
  takeaway: string;
  instagramUrl: string;
  sourceUrl?: string;
  thumb: string;
  accent: string;
  published: boolean;
};

import { reelThumbs } from "./reel-thumbs";

const instagram = "https://www.instagram.com/ai.simple.reels";

export const reels: Reel[] = [
  { id: "001", title: "Why your AI eval is lying to you", category: "Agents", takeaway: "Same model, 42% to 95%, after fixing the test.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhcOSjMSc3s/", sourceUrl: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", thumb: reelThumbs["001"], accent: "var(--text-primary)", published: true },
  { id: "002", title: "There are no moats anymore", category: "Frontier", takeaway: "Taste, audience, speed, and deep workflow last.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/Dhdc5nBvsVt/", sourceUrl: "https://aijourn.com/who-owns-the-ai-moat/", thumb: reelThumbs["002"], accent: "var(--accent-pink)", published: true },
  { id: "003", title: "Your agent's tools are eating its budget", category: "Agents", takeaway: "150,000 tokens down to 2,000 by loading only what is needed.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhdeYEVPth6/", sourceUrl: "https://www.anthropic.com/engineering/code-execution-with-mcp", thumb: reelThumbs["003"], accent: "var(--accent-blue)", published: true },
  { id: "004", title: "AI sounds confident. That doesn't mean it's right.", category: "LLM Internals", takeaway: "Tokens in, attention connects them, next token out.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhdfBbGvZ3Q/", sourceUrl: "https://www.theregister.com/software/2024/02/15/air-canada-must-pay-after-chatbot-lies-to-grieving-passenger/834890", thumb: reelThumbs["004"], accent: "var(--accent-purple)", published: true },
  { id: "005", title: "Agent skills: a playbook your AI opens only when needed", category: "Agents", takeaway: "Skill = how, MCP = what, subagent = who.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhdtbG2vu3l/", sourceUrl: "https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills", thumb: reelThumbs["005"], accent: "var(--accent-orange)", published: true },
  { id: "006", title: "More context can make AI dumber", category: "Agents", takeaway: "Attention is a budget. Recall falls as the window fills.", instagramUrl: instagram, thumb: reelThumbs["006"], accent: "var(--text-primary)", published: false },
  { id: "042", title: "Attention: how AI knows what to focus on", category: "LLM Internals", takeaway: "Ask, score, borrow.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DheiqaZSxm-/", sourceUrl: "https://arxiv.org/abs/1706.03762v5", thumb: reelThumbs["042"], accent: "var(--accent-blue)", published: true },
];

export const publishedReels = reels.filter((reel) => reel.published);
