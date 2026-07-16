import _ItemPattern from '../item-pattern.js';

export default _ItemPattern({
    getIndex: _ItemPattern._eraGetIndex,
    items: [
        'AD',
        'BC'
    ],
    lexemeSet: new Set([
        'AD',
        'BC'
    ]),
    parseKey: 'era',
    parseOptions: _ItemPattern._eraParseOptions,
    requiredCapabilitySet: _ItemPattern._calendarYearCapabilitySet
});
