import { expect, test } from 'vitest'
import { build } from './build.js'

test('should return formatted value', () => {
  expect(build('foo_bar')).toBe('foo\\_bar')
})

test('should escape backslashes', () => {
  expect(build('C:\\_new')).toBe('C:\\\\\\_new')
})
