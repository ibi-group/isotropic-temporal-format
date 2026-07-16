import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.hour % 12 || 12;
    },
    lexemeSet: new Set([
        'HH',
        'HH12'
    ]),
    parseDigitsLength: 2,
    parseKey: 'hour',
    requiredCapabilitySet: _NumberPattern._clockHourCapabilitySet,
    width: 2
});
