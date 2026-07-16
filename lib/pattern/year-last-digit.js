import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.displayYear % 10;
    },
    lexemeSet: new Set([
        'Y'
    ]),
    parseKey: 'year',
    requiredCapabilitySet: _NumberPattern._yearCapabilitySet,
    width: 1
});
