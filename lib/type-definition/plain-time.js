import _TypeDefinition from '../type-definition.js';

export default _TypeDefinition({
    capabilitySet: new Set([
        'clockHour',
        'hour',
        'minute',
        'second',
        'subsecond'
    ]),
    construct ({
        hour,
        meridiem,
        minute,
        second,
        secondsPastMidnight,
        subsecondNs = 0
    } = {}) {
        if (typeof secondsPastMidnight !== 'undefined') {
            hour ??= Math.trunc(secondsPastMidnight / 3600);
            minute ??= Math.trunc(secondsPastMidnight / 60) % 60;
            second ??= secondsPastMidnight % 60;
        }

        hour ??= 0;
        minute ??= 0;
        second ??= 0;

        if (meridiem === 'pm' && hour < 12) {
            hour += 12;
        } else if (meridiem === 'am' && hour === 12) {
            hour = 0;
        }

        return this._typeConstructor.from({
            hour,
            microsecond: Math.trunc(subsecondNs / 1000) % 1000,
            millisecond: Math.trunc(subsecondNs / 1000000),
            minute,
            nanosecond: subsecondNs % 1000,
            second
        });
    },
    deconstruct (value) {
        let subsecondNs = null;

        return {
            get hour () {
                return value.hour;
            },
            get minute () {
                return value.minute;
            },
            get second () {
                return value.second;
            },
            get subsecondNs () {
                if (subsecondNs === null) {
                    subsecondNs = value.millisecond * 1000000 + value.microsecond * 1000 + value.nanosecond;
                }

                return subsecondNs;
            }
        };
    },
    name: 'PlainTime',
    typeConstructor: Temporal.PlainTime
});
