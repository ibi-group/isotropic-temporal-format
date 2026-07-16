import _ItemPattern from '../item-pattern.js';

export default _ItemPattern({
    getIndex: _ItemPattern._eraGetIndex,
    items: [
        'ad',
        'bc'
    ],
    lexemeSet: new Set([
        'ad',
        'bc'
    ]),
    parseKey: 'era',
    parseOptions: _ItemPattern._eraParseOptions,
    requiredCapabilitySet: _ItemPattern._calendarYearCapabilitySet
});
