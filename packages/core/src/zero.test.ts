import { expect, test } from 'vitest'
import { md } from './index.js'

test('should keep 0 in formatters', () => {
  expect(md.blockquote(0).value).toBe('>0')
  expect(md.bold(0).value).toBe('*0*')
  expect(md.codeBlock(0).value).toBe('```\n0\n```')
  expect(md.inlineCode(0).value).toBe('`0`')
  expect(md.italic(0).value).toBe('_0_')
  expect(md.spoiler(0).value).toBe('||0||')
  expect(md.strikethrough(0).value).toBe('~0~')
  expect(md.underline(0).value).toBe('__0__')
})

test('should keep 0 in link', () => {
  expect(md.link(0, '').value).toBe('0')
  expect(md.link('', 0).value).toBe('0')
  expect(md.link(0, 'https://test.com').value).toBe('[0](https://test\\.com)')
  expect(md.link('foo', 0).value).toBe('[foo](0)')
})
