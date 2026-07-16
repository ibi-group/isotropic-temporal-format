import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return Math.trunc((deconstruction.dayOfYear - 1) / 7) + 1;
    },
    lexemeSet: new Set([
        'WW'
    ]),
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 2
});
