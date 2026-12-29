import { _isEmpty } from './_isEmpty.js'
import { _toMarkdown } from './_toMarkdown.js'
import { Markdown } from './markdown.js'

/**
 * Strikethrough text
 * @example
 * md.strikethrough('strikethrough') // => Markdown with value '~strikethrough~'
 */
export const strikethrough = (text: unknown): Markdown => {
  if (_isEmpty(text)) {
    return _toMarkdown()
  }

  return _toMarkdown(`~${_toMarkdown(text)}~`, true)
}
