import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.displayYear;
    },
    lexemeSet: new Set([
        'YYYY'
    ]),
    parseKey: 'year',
    requiredCapabilitySet: _NumberPattern._yearCapabilitySet,
    width: 4
});
