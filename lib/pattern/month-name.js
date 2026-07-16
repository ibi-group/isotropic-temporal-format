import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    getIndex: _NamePattern._monthGetIndex,
    items: _NamePattern._monthItems,
    lexemeSet: new Set([
        'Month'
    ]),
    parseKey: 'month',
    requiredCapabilitySet: _NamePattern._calendarMonthCapabilitySet,
    width: 9
});
