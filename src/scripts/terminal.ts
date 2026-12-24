type Token =
  { kind: 'prompt'; text: string } | { kind: 'output'; text: string; color: 'lilac' | 'peach' };

const SEQUENCE: Token[] = [
  { kind: 'prompt', text: 'whoami' },
  { kind: 'output', text: 'rianala — développeur full-stack', color: 'lilac' },
  { kind: 'prompt', text: 'cat mission.txt' },
  { kind: 'output', text: 'des outils web fiables, clairs et bien faits', color: 'peach' },
  { kind: 'prompt', text: '' },
];

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function createCursor(): HTMLSpanElement {
  const cursor = document.createElement('span');
  cursor.className = 't-cursor';
  cursor.dataset.active = 'true';
  return cursor;
}

async function typePrompt(
  line: HTMLSpanElement,
  text: string,
  cursor: HTMLSpanElement,
): Promise<void> {
  const prompt = document.createElement('span');
  prompt.className = 't-prompt';
  prompt.textContent = '$';
  line.append(prompt, document.createTextNode(' '), cursor);

  for (const character of text) {
    line.insertBefore(document.createTextNode(character), cursor);
    await wait(28 + Math.random() * 14);
  }
}

async function play(pre: HTMLPreElement): Promise<void> {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompactViewport = window.matchMedia('(max-width: 479px)').matches;

  if (prefersReducedMotion || isCompactViewport) {
    pre.dataset.ready = 'true';
    return;
  }

  const fontReady: Promise<unknown> =
    'fonts' in document ? document.fonts.ready : Promise.resolve();
  await Promise.race([fontReady, wait(700)]);

  pre.replaceChildren();
  pre.dataset.ready = 'true';

  const cursor = createCursor();

  for (const token of SEQUENCE) {
    const line = document.createElement('span');
    line.className = 't-line';
    pre.append(line);

    if (token.kind === 'prompt') {
      await typePrompt(line, token.text, cursor);
      if (token.text === '') {
        break;
      }
      cursor.remove();
      await wait(120);
    } else {
      line.classList.add('t-out', `t-out--${token.color}`);
      await wait(140);
      line.textContent = token.text;
      await wait(300);
    }
  }
}

const terminal = document.querySelector<HTMLPreElement>('[data-terminal-full]');

if (terminal) {
  void play(terminal);
}
