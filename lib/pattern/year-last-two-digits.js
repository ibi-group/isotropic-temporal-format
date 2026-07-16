import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.displayYear % 100;
    },
    lexemeSet: new Set([
        'YY'
    ]),
    parseKey: 'year',
    requiredCapabilitySet: _NumberPattern._yearCapabilitySet,
    width: 2
});
