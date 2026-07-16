import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.isoYearDisplay % 10;
    },
    lexemeSet: new Set([
        'I'
    ]),
    parseKey: 'isoYear',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 1
});
