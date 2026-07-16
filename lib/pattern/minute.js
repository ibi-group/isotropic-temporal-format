import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.minute;
    },
    lexemeSet: new Set([
        'MI'
    ]),
    parseKey: 'minute',
    requiredCapabilitySet: _NumberPattern._minuteCapabilitySet,
    width: 2
});
