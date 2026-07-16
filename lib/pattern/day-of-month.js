import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.dayOfMonth;
    },
    lexemeSet: new Set([
        'DD'
    ]),
    parseKey: 'day',
    requiredCapabilitySet: _NumberPattern._dayOfMonthCapabilitySet,
    width: 2
});
