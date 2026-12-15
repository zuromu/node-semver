'use strict'

const { test } = require('tap')
const { compareIdentifiers, rcompareIdentifiers } = require('../../internal/identifiers')

test('rcompareIdentifiers and compareIdentifiers', (t) => {
  const set = [
    ['1', '2'],
    ['alpha', 'beta'],
    ['0', 'beta'],
    [1, 2],
  ]
  set.forEach((ab) => {
    const a = ab[0]
    const b = ab[1]
    t.equal(compareIdentifiers(a, b), -1)
    t.equal(rcompareIdentifiers(a, b), 1)
  })
  t.equal(compareIdentifiers('0', '0'), 0)
  t.equal(rcompareIdentifiers('0', '0'), 0)
  t.equal(compareIdentifiers(1, 1), 0)
  t.equal(rcompareIdentifiers(1, 1), 0)
  t.end()
})

test('numeric identifiers above MAX_SAFE_INTEGER keep their order', (t) => {
  t.equal(compareIdentifiers('9007199254740992', '9007199254740993'), -1)
  t.equal(compareIdentifiers('9007199254740993', '9007199254740992'), 1)
  t.equal(rcompareIdentifiers('9007199254740992', '9007199254740993'), 1)
  t.equal(compareIdentifiers('9007199254740992', '9007199254740992'), 0)
  t.equal(compareIdentifiers('9007199254740993', '9007199254740993'), 0)
  // a number and a digit string compare by value, not by string length
  t.equal(compareIdentifiers(9007199254740991, '9007199254740993'), -1)
  t.equal(compareIdentifiers('9007199254740993', 9007199254740991), 1)
  // more digits always means a bigger number
  t.equal(compareIdentifiers('99999999999999999999', '100000000000000000000'), -1)
  // leading zeroes are still ignored
  t.equal(compareIdentifiers('007', '7'), 0)
  t.equal(compareIdentifiers('000', '0'), 0)
  t.end()
})
