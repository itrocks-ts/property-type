const assert   = require('node:assert/strict')
const { join } = require('node:path')
const { test } = require('node:test')

const { isCanonical, propertyTypesFromFile, UnionType } = require('../cjs/property-type.js')

const fixtureFile = join(__dirname, 'accessor.fixture.js')

test('keeps declaration order between classes with matching accessor names', () =>
{
	const types = propertyTypesFromFile(fixtureFile)

	assert.ok(isCanonical(types.amount, String))
})

test('prefers the getter type in either accessor declaration order', () =>
{
	for (const className of ['GetterFirst', 'SetterFirst']) {
		const types = propertyTypesFromFile(fixtureFile, className)

		assert.ok(isCanonical(types.amount, Number), className)
		assert.equal(types.amount.optional, false)
	}
})

test('reads getter-only and setter-only properties', () =>
{
	const types = propertyTypesFromFile(fixtureFile, 'SingleAccessors')

	assert.ok(isCanonical(types.readable, Number))
	assert.ok(types.writable instanceof UnionType)
	assert.deepEqual(types.writable.types.map(type => type.lead), [Number, String])
})
