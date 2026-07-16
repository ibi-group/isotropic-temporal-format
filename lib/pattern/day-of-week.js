import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.dayOfWeek % 7 + 1;
    },
    lexemeSet: new Set([
        'D'
    ]),
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 1
});
