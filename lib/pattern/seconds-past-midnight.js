import _NumberPattern from '../number-pattern.js';

export default _NumberPattern({
    getValue (deconstruction) {
        return deconstruction.hour * 3600 + deconstruction.minute * 60 + deconstruction.second;
    },
    lexemeSet: new Set([
        'SSSS',
        'SSSSS'
    ]),
    parseDigitsLength: 5,
    parseKey: 'secondsPastMidnight',
    requiredCapabilitySet: _NumberPattern._timeCapabilitySet,
    width: 1
});
