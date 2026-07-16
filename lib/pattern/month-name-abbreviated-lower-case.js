import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    abbreviated: true,
    abbreviatedWidth: 3,
    casing: 'lower',
    getIndex: _NamePattern._monthGetIndex,
    items: _NamePattern._monthItems,
    lexemeSet: new Set([
        'mon'
    ]),
    parseKey: 'month',
    requiredCapabilitySet: _NamePattern._calendarMonthCapabilitySet,
    width: 9
});
