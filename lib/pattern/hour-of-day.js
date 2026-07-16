import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.hour;
    },
    lexemeSet: new Set([
        'HH24'
    ]),
    parseKey: 'hour',
    requiredCapabilitySet: _NumberPattern._hourCapabilitySet,
    width: 2
});
