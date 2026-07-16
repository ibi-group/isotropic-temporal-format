import _TypeDefinition from '../type-definition.js';

export default _TypeDefinition({
    capabilitySet: new Set([
        'dayOfMonth',
        'hour',
        'minute',
        'month',
        'second',
        'subsecond',
        'year'
    ]),
    construct ({
        day = 0,
        hour,
        minute,
        month = 0,
        second,
        secondsPastMidnight,
        subsecondNs = 0,
        year = 0
    } = {}) {
        if (typeof secondsPastMidnight !== 'undefined') {
            hour ??= Math.trunc(secondsPastMidnight / 3600);
            minute ??= Math.trunc(secondsPastMidnight / 60) % 60;
            second ??= secondsPastMidnight % 60;
        }

        return this._typeConstructor.from({
            days: day,
            hours: hour ?? 0,
            microseconds: Math.trunc(subsecondNs / 1000) % 1000,
            milliseconds: Math.trunc(subsecondNs / 1000000),
            minutes: minute ?? 0,
            months: month,
            nanoseconds: subsecondNs % 1000,
            seconds: second ?? 0,
            years: year
        });
    },
    deconstruct (value) {
        let dayOfMonth = null,
            displayYear = null,
            duration = null,
            hour = null,
            minute = null,
            month = null,
            second = null,
            subsecondNs = null,
            totalMonths = null,
            totalSubsecondNs = null;

        return {
            get dayOfMonth () {
                if (dayOfMonth === null) {
                    const duration = this._duration;

                    dayOfMonth = duration.weeks * 7 + duration.days;
                }

                return dayOfMonth;
            },
            get displayYear () {
                if (displayYear === null) {
                    displayYear = Math.trunc(this._totalMonths / 12);
                }

                return displayYear;
            },
            get hour () {
                if (hour === null) {
                    hour = Number(this._totalSubsecondNs / 3600000000000n);
                }

                return hour;
            },
            get minute () {
                if (minute === null) {
                    minute = Number(this._totalSubsecondNs / 60000000000n % 60n);
                }

                return minute;
            },
            get month () {
                if (month === null) {
                    month = this._totalMonths % 12;
                }

                return month;
            },
            get second () {
                if (second === null) {
                    second = Number(this._totalSubsecondNs / 1000000000n % 60n);
                }

                return second;
            },
            get subsecondNs () {
                if (subsecondNs === null) {
                    subsecondNs = Number(this._totalSubsecondNs % 1000000000n);
                }

                return subsecondNs;
            },
            get _duration () {
                if (duration === null) {
                    duration = value.abs();
                }

                return duration;
            },
            get _totalMonths () {
                if (totalMonths === null) {
                    const duration = this._duration;

                    totalMonths = duration.years * 12 + duration.months;
                }

                return totalMonths;
            },
            get _totalSubsecondNs () {
                if (totalSubsecondNs === null) {
                    const duration = this._duration;

                    totalSubsecondNs = ((BigInt(duration.hours) * 60n + BigInt(duration.minutes)) * 60n + BigInt(duration.seconds)) * 1000000000n + BigInt(duration.milliseconds) * 1000000n + BigInt(duration.microseconds) * 1000n + BigInt(duration.nanoseconds);
                }

                return totalSubsecondNs;
            }
        };
    },
    name: 'Duration',
    typeConstructor: Temporal.Duration
});
