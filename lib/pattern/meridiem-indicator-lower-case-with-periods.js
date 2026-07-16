import _ItemPattern from '../item-pattern.js';

export default _ItemPattern({
    getIndex: _ItemPattern._meridiemGetIndex,
    items: [
        'a.m.',
        'p.m.'
    ],
    lexemeSet: new Set([
        'a.m.',
        'p.m.'
    ]),
    parseKey: 'meridiem',
    parseOptions: _ItemPattern._meridiemParseOptions,
    requiredCapabilitySet: _ItemPattern._clockHourCapabilitySet
});
