import _Error from 'isotropic-error';
import _make from 'isotropic-make';
import _NumberPattern from './number-pattern.js';

export default _make('SubsecondPattern', _NumberPattern, {
    parse ({
        state
    }) {
        state.skipSpaces();

        const digits = state.readDigits({
            length: this._parseDigitsLength
        });

        if (!digits) {
            throw _Error({
                message: 'Expected fractional seconds while parsing',
                name: 'ParseError'
            });
        }

        state.parsed.subsecondNs = +digits.padEnd(9, '0');
    },
    _init (...args) {
        const [
            config
        ] = args;

        if (!config.getValue) {
            config.getValue = config.width > 6 ?
                deconstruction => Math.min(Math.round(deconstruction.subsecondNs / 10 ** (9 - config.width)), 10 ** config.width - 1) :
                deconstruction => Math.trunc(Math.min(Math.round(deconstruction.subsecondNs / 1000), 999999) / 10 ** (6 - config.width));
        }

        if (!config.requiredCapabilitySet) {
            config.requiredCapabilitySet = this.constructor._subsecondCapabilitySet;
        }

        return Reflect.apply(_NumberPattern.prototype._init, this, args);
    }
});
