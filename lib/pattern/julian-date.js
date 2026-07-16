import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.julianDay;
    },
    lexemeSet: new Set([
        'J'
    ]),
    parseDigitsLength: 7,
    parseKey: 'julianDay',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 1
});
