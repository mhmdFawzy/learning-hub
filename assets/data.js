// Hub data. Plain JS (not JSON) so index.html works when opened by double-click.
// Each step: must = max 3 links you need now; more = everything else (collapsed).
// Fill "must" one step at a time, when you reach that step. Leave [] until then.
const ROADMAP = 'https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap';

const STEPS = [
  { n: 0, phase: 'Discover', title: 'Must know', anchor: 'step-0-must-know',
    must: [{ t: 'AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization (video)', u: 'https://www.youtube.com/watch?v=lnfWvX66FUk' }], more: [] },
  { n: 1, phase: 'Learn the toolbox', title: 'AI and ML essentials', anchor: 'step-1-ai-and-machine-learning-essentials',
    must: [{ t: 'What is Machine Learning?', u: 'https://outcomeschool.com/blog/machine-learning' }], more: [] },
  { n: 2, phase: 'Learn the toolbox', title: 'How LLMs work', anchor: 'step-2-how-llms-work',
    must: [{ t: 'How does an LLM work?', u: 'https://outcomeschool.com/blog/large-language-model-llm' },
           { t: 'Tokenization in LLMs', u: 'https://outcomeschool.com/blog/tokenization-in-llms' }],
    more: [{ t: 'Hugging Face LLM course (free)', u: 'https://huggingface.co/learn/llm-course' },
           { t: 'Karpathy: Neural Networks, Zero to Hero (advanced)', u: 'https://karpathy.ai/zero-to-hero.html' }] },
  { n: 3, phase: 'Learn the toolbox', title: 'Choosing the right model', anchor: 'step-3-choosing-the-right-model-for-the-customer', must: [], more: [] },
  { n: 4, phase: 'Prototype', title: 'Prompt and context engineering', anchor: 'step-4-prompt-engineering-and-context-engineering',
    must: [], // pick when you reach the roadmap blogs for this step
    notes: [{ t: 'DataCamp OpenAI API, ch 1 notes (paused at ex 4)', u: 'courses/datacamp-openai-api/ch1-intro-to-openai-api.html' }],
    more: [{ t: 'Anthropic Academy: Building with the Claude API (free)', u: 'https://anthropic.skilljar.com/' },
           { t: 'DeepLearning.AI: ChatGPT Prompt Engineering for Developers (free, verify)', u: 'https://www.deeplearning.ai/short-courses/' },
           { t: 'DataCamp: Working with the OpenAI API (paid after ch 1)', u: 'https://www.datacamp.com/courses/working-with-the-openai-api' }] },
  { n: 5, phase: 'Prototype', title: 'RAG on customer data', anchor: 'step-5-rag-on-customer-data', must: [], more: [] },
  { n: 6, phase: 'Prototype', title: 'AI agents and tool integration', anchor: 'step-6-ai-agents-and-tool-integration', must: [], more: [] },
  { n: 7, phase: 'Prototype', title: 'Agentic engineering, coding agents', anchor: 'step-7-agentic-engineering-and-building-fast-with-coding-agents', must: [], more: [] },
  { n: 8, phase: 'Prove value', title: 'Evaluation and observability', anchor: 'step-8-evaluation-and-observability-proving-value-to-the-customer', must: [], more: [] },
  { n: 9, phase: 'Harden', title: 'AI safety, security, trust', anchor: 'step-9-ai-safety-security-and-trust', must: [], more: [] },
  { n: 10, phase: 'Harden', title: 'Latency and cost', anchor: 'step-10-latency-and-cost-in-production', must: [], more: [] },
  { n: 11, phase: 'Harden', title: 'Fine-tuning', anchor: 'step-11-fine-tuning-and-customizing-models', must: [], more: [] },
  { n: 12, phase: 'Deploy', title: 'AI system design', anchor: 'step-12-ai-system-design-and-infrastructure', must: [], more: [] },
  { n: 13, phase: 'Ship', title: 'Use case: real-time voice agent', anchor: 'step-13-customer-use-case-real-time-voice-ai-agent', must: [], more: [] },
  { n: 14, phase: 'Ship', title: 'FDE interview prep', anchor: 'step-14-prepare-for-forward-deployed-engineer-interviews', must: [], more: [] },
];
