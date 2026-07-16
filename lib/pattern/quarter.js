import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return Math.trunc((deconstruction.month - 1) / 3) + 1;
    },
    lexemeSet: new Set([
        'Q'
    ]),
    requiredCapabilitySet: _NumberPattern._calendarMonthCapabilitySet,
    width: 1
});
