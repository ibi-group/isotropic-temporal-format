import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    casing: 'lower',
    getIndex: _NamePattern._dayGetIndex,
    items: _NamePattern._dayItems,
    lexemeSet: new Set([
        'day'
    ]),
    requiredCapabilitySet: _NamePattern._dateCapabilitySet,
    width: 9
});
