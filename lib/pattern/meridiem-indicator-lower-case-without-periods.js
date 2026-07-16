import _ItemPattern from '../item-pattern.js';

export default _ItemPattern({
    getIndex: _ItemPattern._meridiemGetIndex,
    items: [
        'am',
        'pm'
    ],
    lexemeSet: new Set([
        'am',
        'pm'
    ]),
    parseKey: 'meridiem',
    parseOptions: _ItemPattern._meridiemParseOptions,
    requiredCapabilitySet: _ItemPattern._clockHourCapabilitySet
});
