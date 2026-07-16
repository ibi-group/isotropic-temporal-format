import _ItemPattern from '../item-pattern.js';

export default _ItemPattern({
    getIndex: _ItemPattern._meridiemGetIndex,
    items: [
        'AM',
        'PM'
    ],
    lexemeSet: new Set([
        'AM',
        'PM'
    ]),
    parseKey: 'meridiem',
    parseOptions: _ItemPattern._meridiemParseOptions,
    requiredCapabilitySet: _ItemPattern._clockHourCapabilitySet
});
