import _NamePattern from '../name-pattern.js';

export default _NamePattern({
    abbreviated: true,
    abbreviatedWidth: 3,
    getIndex: _NamePattern._dayGetIndex,
    items: _NamePattern._dayItems,
    lexemeSet: new Set([
        'Dy'
    ]),
    requiredCapabilitySet: _NamePattern._dateCapabilitySet,
    width: 9
});
