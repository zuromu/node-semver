'use strict'

const numeric = /^[0-9]+$/

// Compare numeric identifiers as arbitrary precision integers. Coercing them
// to Number loses precision above MAX_SAFE_INTEGER, which made distinct
// identifiers compare equal (e.g. 9007199254740992 and 9007199254740993).
const compareNumeric = (a, b) => {
  a = `${a}`.replace(/^0+/, '')
  b = `${b}`.replace(/^0+/, '')
  if (a.length !== b.length) {
    return a.length < b.length ? -1 : 1
  }
  return a === b ? 0 : a < b ? -1 : 1
}

const compareIdentifiers = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') {
    return a === b ? 0 : a < b ? -1 : 1
  }

  const anum = numeric.test(a)
  const bnum = numeric.test(b)

  if (anum && bnum) {
    return compareNumeric(a, b)
  }

  return a === b ? 0
    : (anum && !bnum) ? -1
    : (bnum && !anum) ? 1
    : a < b ? -1
    : 1
}

const rcompareIdentifiers = (a, b) => compareIdentifiers(b, a)

module.exports = {
  compareIdentifiers,
  rcompareIdentifiers,
}
