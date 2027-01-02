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
  { id: "008", title: "RAG that actually works", category: "Agents", takeaway: "Search first, answer second, cite always.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhgbQ2ROdZw/", sourceUrl: "https://arxiv.org/abs/2005.11401", thumb: reelThumbs["008"], accent: "var(--accent-blue)", published: true },
  { id: "N01", title: "Tech is not dying. The easy money is.", category: "Tech News", takeaway: "Fewer lottery tickets. More real engineering.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhgjQOVOMAO/", sourceUrl: "https://www.noahpinion.blog/p/some-thoughts-on-the-future-of-the", thumb: reelThumbs["N01"], accent: "var(--accent-pink)", published: true },
  { id: "N02", title: "Typing code is dying. Engineering is not.", category: "Tech News", takeaway: "Do not compete on typing. Compete on judgment.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhgqeqhORaL/", sourceUrl: "https://www.marketwatch.com/story/software-engineers-are-having-an-identity-crisis-no-one-here-is-writing-code-anymore-023ed473", thumb: reelThumbs["N02"], accent: "var(--accent-orange)", published: true },
  { id: "N03", title: "Can an AI hide its thinking from us?", category: "Tech News", takeaway: "Reading thinking helps, not proof. Audit action.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/Dhg3YegvHss/", sourceUrl: "https://alignment.anthropic.com/reports/", thumb: reelThumbs["N03"], accent: "var(--accent-purple)", published: true },
  { id: "N04", title: "AI agents show us how to prepare for the next era", category: "Tech News", takeaway: "Goal fixed. Method flexible. Downside affordable.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhiuRXNvuMy/", sourceUrl: "https://x.com/BookNoteApp/status/2137900787225296939", thumb: reelThumbs["N04"], accent: "var(--accent-blue)", published: true },
  { id: "012", title: "An agent that never asks is not autonomous", category: "Agents", takeaway: "Human in the loop is not a button. It is risk design.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/Dhl9IXuPLuT/", sourceUrl: "https://openai.github.io/openai-agents-python/beta/human_in_the_loop/", thumb: reelThumbs["012"], accent: "var(--accent-pink)", published: true },
  { id: "019", title: "A reliable agent is a system, not a prompt", category: "Agents", takeaway: "Reliability is built around the model. Escalation is a feature.", instagramUrl: "https://www.instagram.com/ai.simple.reels/reel/DhrpmD0PiNs/", sourceUrl: "https://bardak.ai/posts/klarna-ai-customer-service", thumb: reelThumbs["019"], accent: "var(--accent-blue)", published: true },
];

export const publishedReels = reels.filter((reel) => reel.published);
