import _TypeDefinition from '../type-definition.js';

export default _TypeDefinition({
    capabilitySet: new Set([
        'calendarDay',
        'calendarMonth',
        'dayOfMonth',
        'month'
    ]),
    construct ({
        day = 1,
        month = 1
    } = {}) {
        return this._typeConstructor.from({
            day,
            month
        });
    },
    deconstruct (value) {
        let month = null;

        return {
            get dayOfMonth () {
                return value.day;
            },
            get month () {
                if (month === null) {
                    month = +value.monthCode.slice(1);
                }

                return month;
            }
        };
    },
    name: 'PlainMonthDay',
    typeConstructor: Temporal.PlainMonthDay
});
