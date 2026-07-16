import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.isoYearDisplay;
    },
    lexemeSet: new Set([
        'IYYY'
    ]),
    parseKey: 'isoYear',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 4
});
