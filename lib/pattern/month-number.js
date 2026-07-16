import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.month;
    },
    lexemeSet: new Set([
        'MM'
    ]),
    parseKey: 'month',
    requiredCapabilitySet: _NumberPattern._monthCapabilitySet,
    width: 2
});
