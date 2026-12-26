import { _isEmpty } from './_isEmpty.js'
import { _toMarkdown } from './_toMarkdown.js'
import { Markdown } from './markdown.js'

/**
 * Create inline code
 * @example
 * md.inlineCode('inline fixed-width code') // => Markdown with value '`inline fixed\\-width code`'
 */
export const inlineCode = (code: unknown): Markdown => {
  if (_isEmpty(code)) {
    return _toMarkdown()
  }

  return _toMarkdown(`\`${_toMarkdown(code)}\``, true)
}
