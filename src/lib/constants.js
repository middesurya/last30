export const SOURCES = [
  { name: 'Reddit', api: 'ScrapeCreators API', color: '#FF4500', gradient: 'from-[#FF4500] to-[#FF6B35]', description: 'Subreddit discovery, top posts, engagement scoring, and top comments.', icon: 'MessageCircle' },
  { name: 'X / Twitter', api: 'GraphQL + xAI', color: '#1DA1F2', gradient: 'from-[#1DA1F2] to-[#0A84FF]', description: 'Real-time posts, handle resolution, and conversation threads.', icon: 'Twitter' },
  { name: 'YouTube', api: 'yt-dlp', color: '#FF0000', gradient: 'from-[#FF0000] to-[#CC0000]', description: 'Trending videos, view counts, and auto-extracted transcripts.', icon: 'Play' },
  { name: 'TikTok', api: 'ScrapeCreators API', color: '#00F2EA', gradient: 'from-[#00F2EA] to-[#FF0050]', description: 'Viral content discovery and trending audio/hashtag tracking.', icon: 'Music' },
  { name: 'Instagram', api: 'ScrapeCreators API', color: '#E4405F', gradient: 'from-[#E4405F] to-[#FCAF45]', description: 'Trending reels, spoken-word transcripts, and hashtag analysis.', icon: 'Camera' },
  { name: 'Hacker News', api: 'Algolia API', color: '#FF6600', gradient: 'from-[#FF6600] to-[#FF8C00]', description: 'Top stories, Show HN, and deep tech community discussions.', icon: 'Code' },
  { name: 'Polymarket', api: 'Gamma API', color: '#0066FF', gradient: 'from-[#0066FF] to-[#0099FF]', description: 'Prediction markets, probability curves, and real-money signals.', icon: 'TrendingUp' },
  { name: 'Web Search', api: 'Brave / OpenRouter', color: '#30D158', gradient: 'from-[#30D158] to-[#34C759]', description: 'Broad web search for supplemental research and entity discovery.', icon: 'Globe' },
];

export const FINDINGS = [
  {
    title: 'Claude Dominates AI Model Race',
    category: 'AI Models',
    summary: 'Polymarket traders give Claude 98% odds of being best AI model by end of February, 61% for March. Google trails at 22%, OpenAI at 10%.',
    sources: ['Polymarket', 'X', 'HN'],
    engagement: 28000,
    color: '#BF5AF2',
    hot: true,
  },
  {
    title: 'DeepSeek R1 Splits the Community',
    category: 'AI Models',
    summary: 'Google DeepMind CEO calls it "best work from China" but "no new scientific advance." $0.55/M tokens vs $60 for o1-pro. Below 14B fails; 32B+ works.',
    sources: ['Reddit', 'X'],
    engagement: 6200,
    color: '#FF453A',
    hot: true,
  },
  {
    title: 'Anthropic Pentagon Standoff',
    category: 'AI Industry',
    summary: 'Defense Secretary gave Anthropic a Friday deadline to drop AI guardrails or face Defense Production Act blacklisting. Polymarket: only 22% odds of ban.',
    sources: ['Polymarket', 'X', 'HN'],
    engagement: 11000,
    color: '#FF9F0A',
    hot: true,
  },
  {
    title: 'Vibe Motion: AI Video with Reasoning',
    category: 'AI Tools',
    summary: 'First AI video tool generating animation CODE, not pixels. Text never breaks. 2 days old when researched. Community: "broke my brain." 5+ min renders.',
    sources: ['Reddit', 'X', 'Web'],
    engagement: 5400,
    color: '#64D2FF',
    hot: true,
  },
  {
    title: 'JSON Prompting Dominates Image Gen',
    category: 'AI Techniques',
    summary: 'JSON prompts achieve 92% precision vs 68% for natural language. ICS Framework and 5-element formula lead the shift away from keyword soup.',
    sources: ['Reddit', 'X'],
    engagement: 4855,
    color: '#30D158',
  },
  {
    title: 'Overnight Coding Agents Are Real',
    category: 'AI Tools',
    summary: 'Users run ClawdBot 12:30am-7am autonomously for coding tasks. Email/calendar automation most popular. Gotcha: $200+ overnight API bills.',
    sources: ['Reddit', 'X'],
    engagement: 2179,
    color: '#FF9F0A',
  },
  {
    title: 'Cursor Rules Revolution',
    category: 'Developer Tools',
    summary: 'Major shift: .cursor/rules/ with .mdc files replaces single .cursorrules. Reference gold standard files with @file syntax. Start simple, iterate.',
    sources: ['Reddit', 'X'],
    engagement: 5500,
    color: '#BF5AF2',
  },
  {
    title: 'Claude Code Skills Marketplace Explodes',
    category: 'Developer Tools',
    summary: 'SkillsMP hits 60-87K+ skills. Remotion skill leads (17.3K likes). Superpowers: 27.9K stars. Claude Command Suite: 148 commands, 54 agents.',
    sources: ['Reddit', 'X'],
    engagement: 28238,
    color: '#0A84FF',
  },
  {
    title: 'Dog-as-Human Goes Viral',
    category: 'Viral Trends',
    summary: '"What would my dog look like as a human?" — 600-900+ upvotes per thread. Variations: renaissance portraits, noir detectives, chibi characters.',
    sources: ['Reddit'],
    engagement: 800,
    color: '#30D158',
  },
  {
    title: 'Legal AI Hallucination Prevention',
    category: 'AI Techniques',
    summary: 'Lawyers fined for fabricated citations. Fix: role assignment, Deep Research mode, epistemic honesty clauses, scope to procedural questions only.',
    sources: ['Reddit', 'HN'],
    engagement: 500,
    color: '#FF453A',
  },
  {
    title: 'Codex + Claude Code Review Loop',
    category: 'Developer Tools',
    summary: 'Claude implements → Codex reviews → Claude fixes. MCP server integration for unified interface. Dominant developer workflow pattern.',
    sources: ['Reddit', 'X'],
    engagement: 4656,
    color: '#64D2FF',
  },
  {
    title: 'Photorealistic AI: Wet Skin Close-ups',
    category: 'AI Techniques',
    summary: 'Wet skin close-ups trending for maximum realism. Jan 2026 "nerf" reduced resolution — new chat helps. JSON with demographics/skin/lighting fields wins.',
    sources: ['Reddit', 'X'],
    engagement: 4855,
    color: '#BF5AF2',
  },
  {
    title: 'Anthropic IPO Odds Shift',
    category: 'AI Industry',
    summary: '64% to IPO before OpenAI. 87% odds of $500B+ valuation. IPO by June 2026? Only 5%. Odds "fell through the floor ~70% down to low teens."',
    sources: ['Polymarket', 'YouTube', 'X'],
    engagement: 11000,
    color: '#0A84FF',
  },
  {
    title: 'Suno AI: Conversational Music Prompting',
    category: 'AI Tools',
    summary: 'Conversational prompts > keyword soup. [Intro], [Verse], [Chorus] structure tags control pacing. 5 style tags max. Numbers in brackets cause bugs.',
    sources: ['Reddit'],
    engagement: 300,
    color: '#FF9F0A',
  },
  {
    title: 'Kendrick\'s GNX: 2.98B Streams',
    category: 'Culture',
    summary: 'Dominates 2025 streaming. Reddit calls it "weak year for mainstream hip hop" quality-wise. Fresh drops: A$AP Rocky, J. Cole, Chief Keef.',
    sources: ['Reddit', 'X'],
    engagement: 22566,
    color: '#FF453A',
  },
  {
    title: 'Remotion: Code > Pixels for Video',
    category: 'AI Tools',
    summary: 'Simple scene-by-scene prompts beat complex specs. Code generation approach means text never glitches. Back-and-forth refinement essential.',
    sources: ['Reddit', 'X'],
    engagement: 1567,
    color: '#30D158',
  },
];

export const PREDICTIONS = [
  { label: 'Claude best model (Feb)', odds: 98, color: '#30D158' },
  { label: 'Anthropic $500B+ valuation', odds: 87, color: '#0A84FF' },
  { label: 'Anthropic IPO before OpenAI', odds: 64, color: '#BF5AF2' },
  { label: 'Claude best model (March)', odds: 61, color: '#64D2FF' },
  { label: 'FrontierMath 50% by June', odds: 48, color: '#FF9F0A' },
  { label: 'Pentagon AI guardrail ban', odds: 22, color: '#FF453A' },
  { label: 'Anthropic IPO by June 2026', odds: 5, color: '#86868B' },
];

export const PERFORMANCE = [
  { topic: 'Claude Code', time: 77.1, threads: 99, color: '#0A84FF' },
  { topic: 'Kanye', time: 71.7, threads: 84, color: '#BF5AF2' },
  { topic: 'Anthropic', time: 68.0, threads: 65, color: '#30D158' },
];

export const QUALITY = [
  { version: 'v1.0', score: 3.73, color: '#FF9F0A' },
  { version: 'v2.0', score: 4.10, color: '#0A84FF' },
  { version: 'v2.5', score: 4.38, color: '#30D158' },
];

export const SCORING_FACTORS = [
  { name: 'Relevance', weight: 30, color: '#0A84FF', description: 'How closely the content matches the research topic' },
  { name: 'Recency', weight: 30, color: '#30D158', description: 'How recent the content is (within last 30 days)' },
  { name: 'Engagement', weight: 15, color: '#FF9F0A', description: 'Upvotes, likes, comments, and shares' },
  { name: 'Source Quality', weight: 15, color: '#BF5AF2', description: 'Authority and reliability of the source' },
  { name: 'Uniqueness', weight: 10, color: '#FF453A', description: 'Novel information not found in other sources' },
];

export const CATEGORIES = ['All', 'AI Models', 'AI Industry', 'AI Techniques', 'AI Tools', 'Developer Tools', 'Viral Trends', 'Culture'];

export const CLI_FLAGS = [
  { flag: '--topic', alias: '-t', description: 'Research topic (required)' },
  { flag: '--days', alias: '-d', description: 'Number of days to look back (default: 30)' },
  { flag: '--sources', alias: '-s', description: 'Comma-separated source list' },
  { flag: '--output', alias: '-o', description: 'Output format: markdown, json, html' },
  { flag: '--deep', alias: null, description: 'Enable supplemental deep-dive phase' },
  { flag: '--threads', alias: '-T', description: 'Max concurrent threads (default: auto)' },
];

export const FALLBACK_DATA = {
  meta: { version: 'v2.9', description: '', stars: 0, forks: 0 },
  sources: SOURCES,
  findings: FINDINGS,
  predictions: PREDICTIONS,
  performance: PERFORMANCE,
  quality: QUALITY,
  scoring: SCORING_FACTORS,
  flags: CLI_FLAGS,
};
