// Deck: DataCamp "Working with the OpenAI API", ch 1 (through exercise 4).
// Card: q = question, hint = nudge (shown first), a = answer (hidden until you try).
DECKS['datacamp-openai-api'] = {
  title: 'OpenAI API ch 1', step: 4,
  cards: [
    { q: 'What is an API endpoint?', hint: 'Hospital doors: one per department.', a: 'A URL where one kind of service lives. Different models and services use different endpoints.' },
    { q: 'How do you prove who you are to the API?', hint: 'A long secret string.', a: 'An API key. Load it from an environment variable, never commit it.' },
    { q: 'What decides the cost of a request?', hint: 'Two things: which and how big.', a: 'The model you choose, and the size of the input and output.' },
    { q: 'Write the import for the client class.', hint: 'Same name as the company.', a: 'from openai import OpenAI' },
    { q: 'Create the client.', hint: 'Call the class, pass the key.', a: 'client = OpenAI(api_key="...")' },
    { q: 'Which method sends a chat request?', hint: '"chat completions endpoint", then a verb.', a: 'client.chat.completions.create(...)' },
    { q: 'What type is the messages argument?', hint: 'Many messages, each with two keys.', a: 'A list of dictionaries with "role" and "content".' },
    { q: 'Which role carries your own prompt?', hint: 'You are the person asking.', a: '"user"' },
    { q: 'Path from response to the answer text?', hint: 'Four steps. One is a list index.', a: 'response.choices[0].message.content' },
    { q: 'Why is choices a list?', hint: 'More than one answer is possible.', a: 'The API can return several alternative answers. By default there is one, so you use [0].' },
  ],
};
