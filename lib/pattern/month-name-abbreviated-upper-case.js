import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    abbreviated: true,
    abbreviatedWidth: 3,
    casing: 'upper',
    getIndex: _NamePattern._monthGetIndex,
    items: _NamePattern._monthItems,
    lexemeSet: new Set([
        'MON'
    ]),
    parseKey: 'month',
    requiredCapabilitySet: _NamePattern._calendarMonthCapabilitySet,
    width: 9
});
