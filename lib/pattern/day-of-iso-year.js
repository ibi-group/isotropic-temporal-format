import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return (deconstruction.weekOfYear - 1) * 7 + deconstruction.dayOfWeek;
    },
    lexemeSet: new Set([
        'IDDD'
    ]),
    parseKey: 'isoDayOfYear',
    requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
    width: 3
});
