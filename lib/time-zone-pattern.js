import _Error from 'isotropic-error';
import _make from 'isotropic-make';
import _Pattern from './pattern.js';

export default _make('TimeZonePattern', _Pattern, {
    format ({
        deconstruction
    }) {
        return this._case(
            this._abbreviated ?
                this.constructor._getDateTimeFormat({
                    timeZoneId: deconstruction.timeZoneId
                }).formatToParts(deconstruction.epochMilliseconds).find(part => part.type === 'timeZoneName').value :
                deconstruction.timeZoneId
        );
    },
    parse ({
        state
    }) {
        state.skipSpaces();

        const match = this.constructor._timeZoneCharactersRegex.exec(state.string.slice(state.index));

        if (match) {
            let candidate = match[0].slice(0, this.constructor._maximumTimeZoneIdLength);

            while (candidate) {
                const timeZoneId = this._resolveTimeZoneId(candidate);

                if (timeZoneId) {
                    state.index += candidate.length;
                    state.parsed.timeZoneId = timeZoneId;

                    return;
                }

                candidate = candidate.slice(0, -1);
            }
        }

        throw _Error({
            message: 'Expected a time zone while parsing',
            name: 'ParseError'
        });
    },
    _init (...args) {
        const [
            config
        ] = args;

        if (!config.requiredCapabilitySet) {
            config.requiredCapabilitySet = this.constructor._zoneCapabilitySet;
        }

        Reflect.apply(_Pattern.prototype._init, this, args);

        this._abbreviated = config.abbreviated ?? false;
        this._casing = config.casing;

        return this;
    },
    _resolveTimeZoneAbbreviation (candidate) {
        return this.constructor._timeZoneIdByAbbreviation[candidate.toUpperCase()] ?? null;
    },
    _resolveTimeZoneId (candidate) {
        if (this._abbreviated) {
            return this._resolveTimeZoneAbbreviation(candidate) ?? this._resolveTimeZoneOffset(candidate) ?? this._resolveTimeZoneIdentifier(candidate);
        }

        return this._resolveTimeZoneIdentifier(candidate) ?? this._resolveTimeZoneOffset(candidate) ?? this._resolveTimeZoneAbbreviation(candidate);
    },
    _resolveTimeZoneIdentifier (candidate) {
        try {
            return new Temporal.ZonedDateTime(0n, candidate).timeZoneId;
        } catch {
            return null;
        }
    },
    _resolveTimeZoneOffset (candidate) {
        const match = this.constructor._offsetTimeZoneRegex.exec(candidate);

        if (match) {
            return `${match.groups.sign}${match.groups.hours.padStart(2, '0')}:${match.groups.minutes ?? '00'}`;
        }

        return null;
    }
}, {
    _dateTimeFormatByTimeZoneId: {},
    _getDateTimeFormat ({
        timeZoneId
    }) {
        let dateTimeFormat = this._dateTimeFormatByTimeZoneId[timeZoneId];

        if (!dateTimeFormat) {
            dateTimeFormat = new Intl.DateTimeFormat('en-US', {
                timeZone: timeZoneId,
                timeZoneName: 'short'
            });

            this._dateTimeFormatByTimeZoneId[timeZoneId] = dateTimeFormat;
        }

        return dateTimeFormat;
    },
    _maximumTimeZoneIdLength: 64,
    _offsetTimeZoneRegex: /^(?:gmt|ut|utc|z)?(?<sign>[+\-])(?<hours>\d{1,2})(?::(?<minutes>\d{2}))?$/iv,
    _timeZoneCharactersRegex: /^[\w+\-\/:]+/v,
    _timeZoneIdByAbbreviation: {
        ACDT: '+10:30',
        ACST: '+09:30',
        ADT: '-03:00',
        AEDT: '+11:00',
        AEST: '+10:00',
        AKDT: '-08:00',
        AKST: '-09:00',
        AST: '-04:00',
        AWST: '+08:00',
        BST: '+01:00',
        CAT: '+02:00',
        CDT: '-05:00',
        CEST: '+02:00',
        CET: '+01:00',
        CST: '-06:00',
        EAT: '+03:00',
        EDT: '-04:00',
        EEST: '+03:00',
        EET: '+02:00',
        EST: '-05:00',
        GMT: 'UTC',
        HADT: '-09:00',
        HAST: '-10:00',
        HKT: '+08:00',
        HST: '-10:00',
        ICT: '+07:00',
        JST: '+09:00',
        KST: '+09:00',
        MDT: '-06:00',
        MEST: '+02:00',
        MET: '+01:00',
        MSK: '+03:00',
        MST: '-07:00',
        NDT: '-02:30',
        NST: '-03:30',
        NZDT: '+13:00',
        NZST: '+12:00',
        PDT: '-07:00',
        PST: '-08:00',
        SAST: '+02:00',
        SGT: '+08:00',
        UT: 'UTC',
        UTC: 'UTC',
        WAT: '+01:00',
        WEST: '+01:00',
        WET: '+00:00',
        WIB: '+07:00',
        Z: 'UTC',
        ZULU: 'UTC'
    }
});
