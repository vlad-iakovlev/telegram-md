import { expect, test } from 'vitest'
import { blockquote } from './blockquote.js'
import { bold } from './bold.js'
import { codeBlock } from './codeBlock.js'
import { md } from './index.js'
import { inlineCode } from './inlineCode.js'
import { link } from './link.js'

test('should return empty string', () => {
  expect(blockquote('').value).toBe('')
})

test('should return formatted value', () => {
  expect(blockquote('foo_bar').value).toBe('>foo\\_bar')
})

test('should quote every line', () => {
  expect(blockquote('foo\nbar').value).toBe('>foo\n>bar')
  expect(blockquote('foo\n\nbar').value).toBe('>foo\n>\n>bar')
  expect(blockquote('foo\r\nbar').value).toBe('>foo\r\n>bar')
  expect(blockquote('foo\n> bar').value).toBe('>foo\n>\\> bar')
  expect(blockquote('foo`\nbar`').value).toBe('>foo\\`\n>bar\\`')
})

test('should not extend the quote after a trailing line break', () => {
  expect(md`${blockquote('foo\n')}bar`.value).toBe('>foo\nbar')
})

test('should quote every line of nested formatting', () => {
  expect(blockquote(bold('foo\nbar')).value).toBe('>*foo\n>bar*')
})

test('should keep line breaks inside code as is', () => {
  expect(blockquote(md`foo\n${codeBlock('a`\nb')}\nbar`).value).toBe(
    '>foo\n>```\na\\`\nb\n```\n>bar',
  )
  expect(blockquote(md`${inlineCode('a\nb')}\nbar`).value).toBe('>`a\nb`\n>bar')
})

test('should keep line breaks inside link url as is', () => {
  expect(blockquote(md`${link('a\nb', 'x(\n)\n')}\nbar`).value).toBe(
    '>[a\n>b](x\\(\n\\)\n)\n>bar',
  )
})
