import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    casing: 'upper',
    getIndex: _NamePattern._dayGetIndex,
    items: _NamePattern._dayItems,
    lexemeSet: new Set([
        'DAY'
    ]),
    requiredCapabilitySet: _NamePattern._dateCapabilitySet,
    width: 9
});
