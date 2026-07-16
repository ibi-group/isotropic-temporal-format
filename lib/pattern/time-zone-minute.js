import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return Math.abs(deconstruction.offsetMinutes) % 60;
    },
    lexemeSet: new Set([
        'TZM'
    ]),
    parseKey: 'offsetMinutesPart',
    requiredCapabilitySet: _NumberPattern._offsetCapabilitySet,
    width: 2
});
