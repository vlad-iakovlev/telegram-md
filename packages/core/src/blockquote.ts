import { _toMarkdown } from './_toMarkdown.js'
import { Markdown } from './markdown.js'

/**
 * Matches line breaks to be quoted. Escaped characters, code and link URLs are
 * matched first to skip them: there `>` would become part of the code or URL.
 */
const LINE_BREAK_REGEXP =
  /\\[^]|```(?:\\[^]|[^\\])*?```|`(?:\\[^]|[^\\`])*`|\]\((?:\\[^]|[^\\)])*\)?|\n(?!$)/g

/**
 * Make text with blockquote
 * @example
 * md.blockquote('text') // => Markdown with value '>text'
 *
 * md.blockquote('first line\nsecond line')
 * // => Markdown with value '>first line\n>second line'
 */
export const blockquote = (text: unknown): Markdown => {
  if (!text) {
    return _toMarkdown()
  }

  const value = _toMarkdown(text).value.replace(LINE_BREAK_REGEXP, (match) =>
    match === '\n' ? '\n>' : match,
  )

  return _toMarkdown(`>${value}`, true)
}
