import _ItemPattern from '../item-pattern.js';

export default _ItemPattern({
    getIndex: _ItemPattern._meridiemGetIndex,
    items: [
        'A.M.',
        'P.M.'
    ],
    lexemeSet: new Set([
        'A.M.',
        'P.M.'
    ]),
    parseKey: 'meridiem',
    parseOptions: _ItemPattern._meridiemParseOptions,
    requiredCapabilitySet: _ItemPattern._clockHourCapabilitySet
});
