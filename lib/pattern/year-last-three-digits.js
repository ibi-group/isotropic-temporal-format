import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.displayYear % 1000;
    },
    lexemeSet: new Set([
        'YYY'
    ]),
    parseKey: 'year',
    requiredCapabilitySet: _NumberPattern._yearCapabilitySet,
    width: 3
});
