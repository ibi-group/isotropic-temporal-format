import _CommaNumberPattern from '../comma-number-pattern.js';

export default _CommaNumberPattern({
    getValue (deconstruction) {
        return deconstruction.displayYear;
    },
    lexemeSet: new Set([
        'Y,YYY'
    ]),
    parseKey: 'year',
    requiredCapabilitySet: _CommaNumberPattern._yearCapabilitySet,
    width: 4
});
