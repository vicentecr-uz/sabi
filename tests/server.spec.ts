import { expect, test } from '@playwright/test';

// Runs in Node, like a server renderer (Next.js, Astro, Remix) importing the package.
test('importing on the server does not throw', async ({ browserName }) => {
  test.skip(browserName !== 'chromium', 'No browser involved; run once.');
  const sabi = await import('sabi-input');
  expect(typeof sabi.define).toBe('function');
  expect(() => sabi.define()).not.toThrow();
});

test('the React component renders on the server', async ({ browserName }) => {
  test.skip(browserName !== 'chromium', 'No browser involved; run once.');
  const { createElement } = await import('react');
  const { renderToString } = await import('react-dom/server');
  const { Sabi } = await import('sabi-input/react');
  expect(renderToString(createElement(Sabi, null, createElement('input')))).toBe('<sabi-input><input/></sabi-input>');
});

test('React preserves the native input and submits only the requested affixes', async ({ browserName }) => {
  test.skip(browserName !== 'chromium', 'No browser involved; run once.');
  const { createElement: h } = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { Sabi } = await import('sabi-input/react');
  for (const submitPrefix of [false, true]) {
    for (const submitSuffix of [false, true]) {
      const html = renderToStaticMarkup(h(Sabi, { submitPrefix, submitSuffix },
        h('span', null, 'www.'), h('input', { name: 'domain', 'aria-label': 'Site' }), h('span', null, '.com')));
      const wrapper = html.slice(0, html.indexOf('>'));
      expect(wrapper.includes(' submit-prefix=')).toBe(submitPrefix);
      expect(wrapper.includes(' submit-suffix=')).toBe(submitSuffix);
      expect(html).toMatch(/^<sabi-input[^>]*><span>www\.<\/span><input [^>]*><span>\.com<\/span><\/sabi-input>$/);
      expect(html).toContain('name="domain"');
      expect(html).toContain('aria-label="Site"');
    }
  }
});
