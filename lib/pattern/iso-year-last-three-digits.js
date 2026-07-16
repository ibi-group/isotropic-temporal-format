import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.isoYearDisplay % 1000;
    },
    lexemeSet: new Set([
        'IYY'
    ]),
    parseKey: 'isoYear',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 3
});
