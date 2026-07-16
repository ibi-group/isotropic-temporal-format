import _mixin from 'isotropic-mixin';
import _plainDateTime from './plain-date-time.js';
import _TypeDefinition from '../type-definition.js';

export default _TypeDefinition({
    capabilitySet: new Set([
        'calendarDay',
        'calendarMonth',
        'calendarYear',
        'clockHour',
        'date',
        'dayOfMonth',
        'hour',
        'minute',
        'month',
        'offset',
        'second',
        'subsecond',
        'year',
        'zone'
    ]),
    construct (config) {
        let timeZone;

        if (typeof config.timeZoneId !== 'undefined') {
            timeZone = config.timeZoneId;
        } else if (typeof config.offsetHours === 'undefined') {
            timeZone = 'UTC';
        } else {
            const offsetMinutes = config.offsetHours * 60 + config.offsetSign * (config.offsetMinutesPart ?? 0),

                absolute = Math.abs(offsetMinutes),
                hours = `${Math.trunc(absolute / 60)}`.padStart(2, '0'),
                minutes = `${absolute % 60}`.padStart(2, '0');

            if (offsetMinutes < 0) {
                timeZone = `-${hours}:${minutes}`;
            } else {
                timeZone = `+${hours}:${minutes}`;
            }
        }

        return _plainDateTime.construct(config).toZonedDateTime(timeZone);
    },
    deconstruct (value) {
        let offsetMinutes = null;

        const result = {
            get epochMilliseconds () {
                return value.epochMilliseconds;
            },
            get offsetMinutes () {
                if (offsetMinutes === null) {
                    offsetMinutes = value.offsetNanoseconds / 60000000000;
                }

                return offsetMinutes;
            },
            get timeZoneId () {
                return value.timeZoneId;
            }
        };

        _mixin(_plainDateTime.deconstruct(value), result);

        return result;
    },
    name: 'ZonedDateTime',
    typeConstructor: Temporal.ZonedDateTime
});
