import _ItemPattern from '../item-pattern.js';

export default _ItemPattern({
    getIndex: _ItemPattern._eraGetIndex,
    items: [
        'a.d.',
        'b.c.'
    ],
    lexemeSet: new Set([
        'a.d.',
        'b.c.'
    ]),
    parseKey: 'era',
    parseOptions: _ItemPattern._eraParseOptions,
    requiredCapabilitySet: _ItemPattern._calendarYearCapabilitySet
});
