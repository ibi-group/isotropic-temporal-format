import _ItemPattern from '../item-pattern.js';

export default _ItemPattern({
    getIndex: _ItemPattern._eraGetIndex,
    items: [
        'A.D.',
        'B.C.'
    ],
    lexemeSet: new Set([
        'A.D.',
        'B.C.'
    ]),
    parseKey: 'era',
    parseOptions: _ItemPattern._eraParseOptions,
    requiredCapabilitySet: _ItemPattern._calendarYearCapabilitySet
});
