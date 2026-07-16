import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.second;
    },
    lexemeSet: new Set([
        'SS'
    ]),
    parseKey: 'second',
    requiredCapabilitySet: _NumberPattern._secondCapabilitySet,
    width: 2
});
