import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.isoYearDisplay % 100;
    },
    lexemeSet: new Set([
        'IY'
    ]),
    parseKey: 'isoYear',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 2
});
