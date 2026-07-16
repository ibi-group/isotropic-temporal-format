import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    abbreviated: true,
    abbreviatedWidth: 3,
    casing: 'upper',
    getIndex: _NamePattern._dayGetIndex,
    items: _NamePattern._dayItems,
    lexemeSet: new Set([
        'DY'
    ]),
    requiredCapabilitySet: _NamePattern._dateCapabilitySet,
    width: 9
});
