import _mixin from 'isotropic-mixin';
import _plainDate from './plain-date.js';
import _plainTime from './plain-time.js';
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
        'second',
        'subsecond',
        'year'
    ]),
    construct (config) {
        return _plainDate.construct(config).toPlainDateTime(_plainTime.construct(config));
    },
    deconstruct (value) {
        const result = _plainDate.deconstruct(value);

        _mixin(_plainTime.deconstruct(value), result);

        return result;
    },
    name: 'PlainDateTime',
    typeConstructor: Temporal.PlainDateTime
});
