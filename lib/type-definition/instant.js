import _TypeDefinition from '../type-definition.js';
import _zonedDateTime from './zoned-date-time.js';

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
        return _zonedDateTime.construct(config).toInstant();
    },
    deconstruct (value) {
        return _zonedDateTime.deconstruct(value.toZonedDateTimeISO('UTC'));
    },
    name: 'Instant',
    typeConstructor: Temporal.Instant
});
