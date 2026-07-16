import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.dayOfWeek;
    },
    lexemeSet: new Set([
        'ID'
    ]),
    parseKey: 'isoDay',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 1
});
