import _Error from 'isotropic-error';
import _make from 'isotropic-make';
import _Pattern from './pattern.js';

export default _make('OffsetPattern', _Pattern, {
    format ({
        deconstruction,
        fillMode
    }) {
        const offsetMinutes = deconstruction.offsetMinutes,

            absoluteMinutes = Math.abs(offsetMinutes),
            hourValue = Math.trunc(absoluteMinutes / 60);

        let text = `${
            offsetMinutes < 0 ?
                '-' :
                '+'
        }${
            fillMode ?
                hourValue :
                this._padStart(hourValue, 2)
        }`;

        if (this._includeMinutes) {
            const minutes = absoluteMinutes % 60;

            if (minutes) {
                text = `${text}:${this._padStart(minutes, 2)}`;
            }
        }

        return text;
    },
    parse ({
        state
    }) {
        state.skipSpaces();

        let sign = 1;

        switch (state.string[state.index]) {
            case '+':
                state.index += 1;
                break;
            case '-':
                sign = -1;
                state.index += 1;
                break;
        }

        const digits = state.readDigits({
            length: 2
        });

        if (!digits) {
            throw _Error({
                message: 'Expected a time zone offset while parsing',
                name: 'ParseError'
            });
        }

        state.parsed.offsetHours = sign * +digits;
        state.parsed.offsetSign = sign;

        if (this._includeMinutes && state.string[state.index] === ':') {
            state.index += 1;

            state.skipSpaces();

            const minuteDigits = state.readDigits({
                length: 2
            });

            if (!minuteDigits) {
                throw _Error({
                    message: 'Expected a time zone offset minute while parsing',
                    name: 'ParseError'
                });
            }

            state.parsed.offsetMinutesPart = +minuteDigits;
        }
    },
    _init (...args) {
        const [
            config
        ] = args;

        if (!config.requiredCapabilitySet) {
            config.requiredCapabilitySet = this.constructor._offsetCapabilitySet;
        }

        Reflect.apply(_Pattern.prototype._init, this, args);

        this._includeMinutes = config.includeMinutes ?? false;

        return this;
    }
});
