import _Error from 'isotropic-error';
import _make from 'isotropic-make';
import _NumberPattern from './number-pattern.js';

export default _make('CommaNumberPattern', _NumberPattern, {
    format ({
        deconstruction,
        fillMode,
        ordinalMode
    }) {
        const value = this._getValue(deconstruction),

            digits = fillMode ?
                `${value}` :
                this._padStart(value, 4);

        let cursor = digits.length,
            text = this._getOrdinalSuffix({
                ordinalMode,
                value
            });

        while (cursor > 3) {
            text = `,${digits.slice(cursor - 3, cursor)}${text}`;
            cursor -= 3;
        }

        return `${digits.slice(0, cursor)}${text}`;
    },
    parse ({
        state
    }) {
        state.skipSpaces();

        let digits = '';

        while (state.index < state.string.length && digits.length < 4) {
            const character = state.string[state.index];

            if (character >= '0' && character <= '9') {
                digits += character;
            } else if (character !== ',') {
                break;
            }

            state.index += 1;
        }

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
    }
});
