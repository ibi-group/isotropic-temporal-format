import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    casing: 'lower',
    getIndex: _NamePattern._monthGetIndex,
    items: _NamePattern._monthRomanNumeralItems,
    lexemeSet: new Set([
        'rm'
    ]),
    parseKey: 'month',
    parseOptions: _NamePattern._monthRomanNumeralParseOptions,
    requiredCapabilitySet: _NamePattern._calendarMonthCapabilitySet,
    width: 4
});
