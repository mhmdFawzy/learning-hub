// Hub data. Plain JS (not JSON) so index.html works when opened by double-click.
// STEPS: roadmap order. must = max 3 links to read now, [] until you reach that step.
// A must item can carry its own notes: { t, u, notes: ['one point', 'another'] }.
// COURSES: each sits under one roadmap step. notes = what I learned, written here in code.
//   Backticks in a note render as <code>. Add notes by editing the course's notes array.
const ROADMAP = 'https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap';

const STEPS = [
  { n: 0, phase: 'Discover', title: 'Must know', anchor: 'step-0-must-know',
    must: [{ t: 'AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization (video)', u: 'https://www.youtube.com/watch?v=lnfWvX66FUk',
           notes: [] /* add what the video taught you, one string per point */ }] },
  { n: 1, phase: 'Learn the toolbox', title: 'AI and ML essentials', anchor: 'step-1-ai-and-machine-learning-essentials',
    must: [{ t: 'What is Machine Learning?', u: 'https://outcomeschool.com/blog/machine-learning' }] },
  { n: 2, phase: 'Learn the toolbox', title: 'How LLMs work', anchor: 'step-2-how-llms-work',
    must: [{ t: 'How does an LLM work?', u: 'https://outcomeschool.com/blog/large-language-model-llm' },
           { t: 'Tokenization in LLMs', u: 'https://outcomeschool.com/blog/tokenization-in-llms' }] },
  { n: 3, phase: 'Learn the toolbox', title: 'Choosing the right model', anchor: 'step-3-choosing-the-right-model-for-the-customer', must: [] },
  { n: 4, phase: 'Prototype', title: 'Prompt and context engineering', anchor: 'step-4-prompt-engineering-and-context-engineering', must: [] },
  { n: 5, phase: 'Prototype', title: 'RAG on customer data', anchor: 'step-5-rag-on-customer-data', must: [] },
  { n: 6, phase: 'Prototype', title: 'AI agents and tool integration', anchor: 'step-6-ai-agents-and-tool-integration', must: [] },
  { n: 7, phase: 'Prototype', title: 'Agentic engineering, coding agents', anchor: 'step-7-agentic-engineering-and-building-fast-with-coding-agents', must: [] },
  { n: 8, phase: 'Prove value', title: 'Evaluation and observability', anchor: 'step-8-evaluation-and-observability-proving-value-to-the-customer', must: [] },
  { n: 9, phase: 'Harden', title: 'AI safety, security, trust', anchor: 'step-9-ai-safety-security-and-trust', must: [] },
  { n: 10, phase: 'Harden', title: 'Latency and cost', anchor: 'step-10-latency-and-cost-in-production', must: [] },
  { n: 11, phase: 'Harden', title: 'Fine-tuning', anchor: 'step-11-fine-tuning-and-customizing-models', must: [] },
  { n: 12, phase: 'Deploy', title: 'AI system design', anchor: 'step-12-ai-system-design-and-infrastructure', must: [] },
  { n: 13, phase: 'Ship', title: 'Use case: real-time voice agent', anchor: 'step-13-customer-use-case-real-time-voice-ai-agent', must: [] },
  { n: 14, phase: 'Ship', title: 'FDE interview prep', anchor: 'step-14-prepare-for-forward-deployed-engineer-interviews', must: [] },
];

const COURSES = [
  { step: 4, title: 'Working with the OpenAI API', provider: 'DataCamp', cost: 'paid',
    url: 'https://www.datacamp.com/courses/working-with-the-openai-api', page: 'courses/datacamp-openai-api/ch1-intro-to-openai-api.html',
    status: 'Learning. Paused after the video on making requests (chapter 1).',
    notes: [
      'An endpoint is the address of one service. Text chat is one endpoint.',
      'The API key says who is calling and who pays. Keep it in an environment variable.',
      'Cost depends on the model and on how much text goes in and out.',
      'Send a chat request with `client.chat.completions.create(model=..., messages=[...])`.',
      '`messages` is a list of dicts with `role` and `content`. My prompt uses the role `user`.',
      'Reply text: `response.choices[0].message.content`. `choices` is a list, so take index 0.',
      'Next: build a request, choose a model, read more of the response.',
    ] },
  { step: 4, title: 'Claude Platform 101', provider: 'Claude Academy (Anthropic)', cost: 'free',
    url: 'https://academy.claude.com/courses/claude-platform-101',
    status: 'Learning. Lesson 1 of 13 read. Next: Your first API call. Readable without an account.',
    notes: [
      'The platform is how code talks to Claude: a REST API, SDKs, command line tools, and a Console for keys, usage and prompt tests.',
      'Three layers: primitives (what I call), infrastructure (what scales it), controls (what runs it in production).',
      'Core call: `client.messages.create(model=..., max_tokens=..., system=..., messages=[...])`.',
      '`max_tokens` caps reply length. `system` sets role and tone. `messages` carries the user input.',
      'Difference from the OpenAI call: the system prompt is its own parameter, not an item in the messages list.',
      'The reply is a list of blocks in `response.content`. Join the blocks whose type is `text`. No `choices[0]`.',
      'A small model such as Haiku fits a simple job like drafting a help desk reply.',
    ] },
  { step: 4, title: 'ChatGPT Prompt Engineering for Developers', provider: 'DeepLearning.AI', cost: 'free (verify)',
    url: 'https://www.deeplearning.ai/short-courses/', status: 'Not started.', notes: [] },
  { step: 2, title: 'LLM Course', provider: 'Hugging Face', cost: 'free',
    url: 'https://huggingface.co/learn/llm-course', status: 'Not started.', notes: [] },
  { step: 2, title: 'Neural Networks: Zero to Hero', provider: 'Andrej Karpathy, YouTube', cost: 'free',
    url: 'https://karpathy.ai/zero-to-hero.html', status: 'Not started. Advanced, theory.', notes: [] },
];
