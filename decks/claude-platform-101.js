// Deck: Claude Platform 101 (my own wording). Grows as lessons are finished.
DECKS['claude-platform-101'] = {
  title: 'Claude Platform 101', step: 4,
  cards: [
    { q: 'Name the three layers of the Claude Platform.', hint: 'Build, scale, run.', a: 'Primitives (API building blocks), infrastructure (scaling), controls (dashboards, evals).' },
    { q: 'Which call sends a request to Claude?', hint: 'Object is messages, verb is create.', a: 'client.messages.create(...)' },
    { q: 'Which parameter caps the reply length?', hint: 'Counts tokens.', a: 'max_tokens' },
    { q: 'Where does the system prompt go?', hint: 'Not inside the messages list.', a: 'The separate system= parameter.' },
    { q: 'How do you get the reply text?', hint: 'A list of blocks, not choices.', a: 'Join block.text for each block in response.content whose type is "text".' },
  ],
};
