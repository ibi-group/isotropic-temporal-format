import _make from 'isotropic-make';

export default _make('Pattern', {
    get lexemeSet () {
        return this._lexemeSet;
    },
    get requiredCapabilitySet () {
        return this._requiredCapabilitySet;
    },
    get type () {
        return this._type;
    },
    _case (name, casing = this._casing) {
        switch (casing) {
            case 'lower':
                return name.toLowerCase();
            case 'upper':
                return name.toUpperCase();
        }

        return name;
    },
    _init ({
        lexemeSet,
        requiredCapabilitySet = new Set(),
        type = 'pattern'
    }) {
        this._lexemeSet = lexemeSet;
        this._requiredCapabilitySet = requiredCapabilitySet;
        this._type = type;

        return this;
    },
    _padEnd (text, width) {
        return text.padEnd(width, ' ');
    },
    _padStart (value, width) {
        return `${value}`.padStart(width, '0');
    }
}, {
    _calendarDayCapabilitySet: new Set([
        'calendarDay'
    ]),
    _calendarMonthCapabilitySet: new Set([
        'calendarMonth'
    ]),
    _calendarYearCapabilitySet: new Set([
        'calendarYear'
    ]),
    _clockHourCapabilitySet: new Set([
        'clockHour'
    ]),
    _dateCapabilitySet: new Set([
        'date'
    ]),
    _dayOfMonthCapabilitySet: new Set([
        'dayOfMonth'
    ]),
    _hourCapabilitySet: new Set([
        'hour'
    ]),
    _minuteCapabilitySet: new Set([
        'minute'
    ]),
    _monthCapabilitySet: new Set([
        'month'
    ]),
    _offsetCapabilitySet: new Set([
        'offset'
    ]),
    _secondCapabilitySet: new Set([
        'second'
    ]),
    _subsecondCapabilitySet: new Set([
        'subsecond'
    ]),
    _timeCapabilitySet: new Set([
        'hour',
        'minute',
        'second'
    ]),
    _yearCapabilitySet: new Set([
        'year'
    ]),
    _zoneCapabilitySet: new Set([
        'zone'
    ])
});
