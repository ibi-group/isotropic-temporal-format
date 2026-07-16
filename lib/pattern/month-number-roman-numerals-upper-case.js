import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    casing: 'upper',
    getIndex: _NamePattern._monthGetIndex,
    items: _NamePattern._monthRomanNumeralItems,
    lexemeSet: new Set([
        'RM'
    ]),
    parseKey: 'month',
    parseOptions: _NamePattern._monthRomanNumeralParseOptions,
    requiredCapabilitySet: _NamePattern._calendarMonthCapabilitySet,
    width: 4
});
