import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.weekOfYear;
    },
    lexemeSet: new Set([
        'IW'
    ]),
    parseKey: 'isoWeek',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 2
});
