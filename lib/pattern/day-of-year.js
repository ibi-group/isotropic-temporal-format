import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.dayOfYear;
    },
    lexemeSet: new Set([
        'DDD'
    ]),
    parseKey: 'dayOfYear',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 3
});
