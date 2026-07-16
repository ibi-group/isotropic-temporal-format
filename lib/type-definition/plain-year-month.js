import _TypeDefinition from '../type-definition.js';

export default _TypeDefinition({
    capabilitySet: new Set([
        'calendarMonth',
        'calendarYear',
        'month',
        'year'
    ]),
    construct ({
        era,
        month = 1,
        year,
        yearDigits
    } = {}) {
        return this._typeConstructor.from({
            month,
            year: this._normalizeYear({
                era,
                year,
                yearDigits
            })
        });
    },
    deconstruct (value) {
        let displayYear = null,
            isBC = null;

        return {
            get displayYear () {
                if (displayYear === null) {
                    if (this.isBC) {
                        displayYear = 1 - value.year;
                    } else {
                        displayYear = value.year;
                    }
                }

                return displayYear;
            },
            get isBC () {
                if (isBC === null) {
                    isBC = value.year <= 0;
                }

                return isBC;
            },
            get month () {
                return value.month;
            }
        };
    },
    name: 'PlainYearMonth',
    typeConstructor: Temporal.PlainYearMonth
});
