import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return Math.trunc((deconstruction.dayOfMonth - 1) / 7) + 1;
    },
    lexemeSet: new Set([
        'W'
    ]),
    requiredCapabilitySet: _NumberPattern._calendarDayCapabilitySet,
    width: 1
});
