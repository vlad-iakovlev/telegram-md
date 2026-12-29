import { _isEmpty } from './_isEmpty.js'
import { _toMarkdown } from './_toMarkdown.js'
import { Markdown } from './markdown.js'

/**
 * Creates link
 * @example
 * md.link('inline URL', 'http://www.example.com/')
 * // => Markdown with value '[inline URL](http://www\\.example\\.com/)'
 *
 * md.link('inline mention of a user', 'tg://user?id=123456789')
 * // => Markdown with value '[inline mention of a user](tg://user?id\\=123456789)'
 */
export const link = (name: unknown, url: unknown): Markdown => {
  if (_isEmpty(name) && _isEmpty(url)) {
    return _toMarkdown()
  }

  if (_isEmpty(name)) {
    return _toMarkdown(url)
  }

  if (_isEmpty(url)) {
    return _toMarkdown(name)
  }

  return _toMarkdown(`[${_toMarkdown(name)}](${_toMarkdown(url)})`, true)
}
