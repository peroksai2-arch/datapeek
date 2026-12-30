import { describe, expect, it } from 'vitest'
import { serializeCsv } from './csv'
import { parseDelimited } from './parse'
import type { Column } from './types'

describe('serializeCsv', () => {
  const columns: Column[] = [
    { name: 'note, "raw"', type: 'string' },
    { name: 'value', type: 'number' },
    { name: 'active', type: 'boolean' },
  ]

  it('round-trips the supplied row and column order without display formatting', () => {
    const rows = [
      { active: false, value: 3.14159265, 'note, "raw"': 'café, "hello"\nworld' },
      { active: true, value: 0, 'note, "raw"': 'a\rb' },
      { active: null, value: null, 'note, "raw"': 'last' },
    ]
    expect(parseDelimited(serializeCsv(columns, rows), ',')).toEqual([
      ['note, "raw"', 'value', 'active'],
      ['café, "hello"\nworld', '3.14159265', 'false'],
      ['a\rb', '0', 'true'],
      ['last', '', ''],
    ])
  })

  it('writes just the escaped header for an empty selection', () => {
    expect(serializeCsv(columns, [])).toBe('"note, ""raw""",value,active\r\n')
  })
})
