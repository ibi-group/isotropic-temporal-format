import _Error from 'isotropic-error';
import _make from 'isotropic-make';
import _Pattern from './pattern.js';

export default _make('NumberPattern', _Pattern, {
    format ({
        deconstruction,
        fillMode,
        ordinalMode
    }) {
        const value = this._getValue(deconstruction);

        return `${
            fillMode ?
                value :
                this._padStart(value, this._width)
        }${this._getOrdinalSuffix({
            ordinalMode,
            value
        })}`;
    },
    parse ({
        state
    }) {
        state.skipSpaces();

        const digits = state.readDigits({
            length: state.typeName === 'Duration' ?
                9 :
                this._parseDigitsLength
        });

        if (!digits) {
            throw _Error({
                message: 'Expected a number while parsing',
                name: 'ParseError'
            });
        }

        if (this._parseKey) {
            if (this._parseKey === 'year') {
                state.parsed.yearDigits = digits.length;
            }

            state.parsed[this._parseKey] = +digits;
        }
    },
    _getOrdinalSuffix ({
        ordinalMode,
        value
    }) {
        if (!ordinalMode) {
            return '';
        }

        const remainder10 = value % 10,
            remainder100 = value % 100;

        let suffix = 'TH';

        if (remainder100 < 11 || remainder100 > 13) {
            if (remainder10 === 1) {
                suffix = 'ST';
            } else if (remainder10 === 2) {
                suffix = 'ND';
            } else if (remainder10 === 3) {
                suffix = 'RD';
            }
        }

        if (ordinalMode === 'lower') {
            return suffix.toLowerCase();
        }

        return suffix;
    },
    _init (...args) {
        Reflect.apply(_Pattern.prototype._init, this, args);

        const [{
            getValue,
            parseDigitsLength,
            parseKey = null,
            width
        }] = args;

        this._getValue = getValue;
        this._parseDigitsLength = parseDigitsLength ?? width;
        this._parseKey = parseKey;
        this._width = width;

        return this;
    }
});
