import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return Math.trunc((deconstruction.displayYear - 1) / 100) + 1;
    },
    lexemeSet: new Set([
        'CC'
    ]),
    requiredCapabilitySet: _NumberPattern._calendarYearCapabilitySet,
    width: 2
});
