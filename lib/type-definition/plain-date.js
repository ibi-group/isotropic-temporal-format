import _TypeDefinition from '../type-definition.js';

export default _TypeDefinition({
    capabilitySet: new Set([
        'calendarDay',
        'calendarMonth',
        'calendarYear',
        'date',
        'dayOfMonth',
        'month',
        'year'
    ]),
    construct ({
        day,
        dayOfYear,
        era,
        isoDay,
        isoDayOfYear,
        isoWeek,
        isoYear,
        julianDay,
        month,
        year,
        yearDigits
    } = {}) {
        if (typeof julianDay !== 'undefined') {
            const a = julianDay + 32044,
                b = Math.trunc((4 * a + 3) / 146097),
                c = a - Math.trunc(146097 * b / 4),
                d = Math.trunc((4 * c + 3) / 1461),
                e = c - Math.trunc(1461 * d / 4),
                m = Math.trunc((5 * e + 2) / 153);

            return this._typeConstructor.from({
                day: e - Math.trunc((153 * m + 2) / 5) + 1,
                month: m + 3 - 12 * Math.trunc(m / 10),
                year: 100 * b + d - 4800 + Math.trunc(m / 10)
            });
        }

        if (typeof isoYear !== 'undefined') {
            const january4th = this._typeConstructor.from({
                    day: 4,
                    month: 1,
                    year: era === 'bc' ?
                        1 - isoYear :
                        isoYear
                }),

                beginningOfIsoYear = january4th.subtract({
                    days: january4th.dayOfWeek - 1
                });

            if (typeof isoDayOfYear !== 'undefined') {
                return beginningOfIsoYear.add({
                    days: isoDayOfYear - 1
                });
            }

            return beginningOfIsoYear.add({
                days: ((isoWeek ?? 1) - 1) * 7 + ((isoDay ?? 1) - 1)
            });
        }

        year = this._normalizeYear({
            era,
            year,
            yearDigits
        });

        if (typeof dayOfYear !== 'undefined' && typeof day === 'undefined') {
            return this._typeConstructor.from({
                day: 1,
                month: 1,
                year
            }).add({
                days: dayOfYear - 1
            });
        }

        return this._typeConstructor.from({
            day: day ?? 1,
            month: month ?? 1,
            year
        });
    },
    deconstruct (value) {
        let displayYear = null,
            isBC = null,
            isoYearDisplay = null,
            julianDay = null;

        return {
            get dayOfMonth () {
                return value.day;
            },
            get dayOfWeek () {
                return value.dayOfWeek;
            },
            get dayOfYear () {
                return value.dayOfYear;
            },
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
            get isoYearDisplay () {
                if (isoYearDisplay === null) {
                    if (value.yearOfWeek <= 0) {
                        isoYearDisplay = 1 - value.yearOfWeek;
                    } else {
                        isoYearDisplay = value.yearOfWeek;
                    }
                }

                return isoYearDisplay;
            },
            get julianDay () {
                if (julianDay === null) {
                    const adjustment = Math.trunc((14 - value.month) / 12),
                        julianYear = value.year + 4800 - adjustment;

                    julianDay = value.day + Math.trunc((153 * (value.month + 12 * adjustment - 3) + 2) / 5) + 365 * julianYear + Math.trunc(julianYear / 4) - Math.trunc(julianYear / 100) + Math.trunc(julianYear / 400) - 32045;
                }

                return julianDay;
            },
            get month () {
                return value.month;
            },
            get weekOfYear () {
                return value.weekOfYear;
            }
        };
    },
    name: 'PlainDate',
    typeConstructor: Temporal.PlainDate
});
