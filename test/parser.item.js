/* eslint-disable mocha/max-top-level-suites */

import { applyRedirects, extractTimeFromNextSiblingText } from '../src/parser/item';

const assert = require( 'assert' );

describe( 'extractTimeFromNextSiblingText()', function () {
	it( 'should extract time range in parentheses', function () {
		assert.strictEqual( extractTimeFromNextSiblingText( ' (1973—1976)' ), '1973—1976' );
	} );
	it( 'should extract time range followed by comma or semicolon', function () {
		assert.strictEqual( extractTimeFromNextSiblingText( ' (1973—1976), ' ), '1973—1976' );
		assert.strictEqual( extractTimeFromNextSiblingText( ' (1973—1976); ' ), '1973—1976' );
		assert.strictEqual( extractTimeFromNextSiblingText( ' (1967).' ), '1967' );
	} );
	it( 'should ignore trailing non-separator text after parentheses', function () {
		assert.strictEqual( extractTimeFromNextSiblingText( ' (1973) extra' ), '' );
		assert.strictEqual( extractTimeFromNextSiblingText( ' (1973) (note)' ), '' );
	} );
} );

describe( 'applyRedirects()', function () {
	it( 'should preserve qualifiers and language/project on resolved redirect target', function () {
		const qualifiers = {
			P580: [ { snaktype: 'value', property: 'P580' } ]
		};
		const titles = [
			{
				label: 'Old redirect',
				language: 'be',
				project: 'bewiki',
				qualifiers: qualifiers
			}
		];
		applyRedirects( titles, [ { from: 'Old redirect', to: 'Target page' } ] );
		assert.strictEqual( titles.length, 2 );
		assert.strictEqual( titles[ 0 ].redirect, 'Target page' );
		assert.deepStrictEqual( titles[ 1 ], {
			label: 'Target page',
			language: 'be',
			project: 'bewiki',
			qualifiers: qualifiers
		} );
	} );
} );
