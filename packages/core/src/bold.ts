import { _isEmpty } from './_isEmpty.js'
import { _toMarkdown } from './_toMarkdown.js'
import { Markdown } from './markdown.js'

/**
 * Make text bold
 * @example
 * md.bold('bold *text') // => Markdown with value '*bold \*text*'
 */
export const bold = (text: unknown): Markdown => {
  if (_isEmpty(text)) {
    return _toMarkdown()
  }

  return _toMarkdown(`*${_toMarkdown(text)}*`, true)
}
