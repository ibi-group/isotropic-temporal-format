import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    casing: 'lower',
    getIndex: _NamePattern._monthGetIndex,
    items: _NamePattern._monthItems,
    lexemeSet: new Set([
        'month'
    ]),
    parseKey: 'month',
    requiredCapabilitySet: _NamePattern._calendarMonthCapabilitySet,
    width: 9
});
