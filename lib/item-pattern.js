import _Error from 'isotropic-error';
import _make from 'isotropic-make';
import _Pattern from './pattern.js';

export default _make('ItemPattern', _Pattern, {
    format ({
        deconstruction
    }) {
        return this._items[this._getIndex(deconstruction)];
    },
    parse ({
        state
    }) {
        state.skipSpaces();

        const remaining = state.string.slice(state.index).toLowerCase(),

            option = this._parseOptions.find(candidate => remaining.startsWith(candidate.text));

        if (!option) {
            throw _Error({
                message: 'Expected a keyword while parsing',
                name: 'ParseError'
            });
        }

        if (this._parseKey) {
            state.parsed[this._parseKey] = option.value;
        }

        state.index += option.text.length;
    },
    _init (...args) {
        Reflect.apply(_Pattern.prototype._init, this, args);

        const [{
            getIndex,
            items,
            parseKey,
            parseOptions
        }] = args;

        this._getIndex = getIndex;
        this._items = items;
        this._parseKey = parseKey;
        this._parseOptions = parseOptions;

        return this;
    }
}, {
    _dayGetIndex (deconstruction) {
        return deconstruction.dayOfWeek - 1;
    },
    _dayItems: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
    ],
    _eraGetIndex (deconstruction) {
        if (deconstruction.isBC) {
            return 1;
        }

        return 0;
    },
    _eraParseOptions: [{
        text: 'a.d.',
        value: 'ad'
    }, {
        text: 'b.c.',
        value: 'bc'
    }, {
        text: 'ad',
        value: 'ad'
    }, {
        text: 'bc',
        value: 'bc'
    }],
    _meridiemGetIndex (deconstruction) {
        if (deconstruction.hour < 12) {
            return 0;
        }

        return 1;
    },
    _meridiemParseOptions: [{
        text: 'a.m.',
        value: 'am'
    }, {
        text: 'p.m.',
        value: 'pm'
    }, {
        text: 'am',
        value: 'am'
    }, {
        text: 'pm',
        value: 'pm'
    }],
    _monthGetIndex (deconstruction) {
        return deconstruction.month - 1;
    },
    _monthItems: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
    ],
    _monthRomanNumeralItems: [
        'I',
        'II',
        'III',
        'IV',
        'V',
        'VI',
        'VII',
        'VIII',
        'IX',
        'X',
        'XI',
        'XII'
    ],
    _monthRomanNumeralParseOptions: [{
        text: 'iii',
        value: 3
    }, {
        text: 'ii',
        value: 2
    }, {
        text: 'iv',
        value: 4
    }, {
        text: 'ix',
        value: 9
    }, {
        text: 'i',
        value: 1
    }, {
        text: 'v',
        value: 5
    }, {
        text: 'viii',
        value: 8
    }, {
        text: 'vii',
        value: 7
    }, {
        text: 'vi',
        value: 6
    }, {
        text: 'xii',
        value: 12
    }, {
        text: 'xi',
        value: 11
    }, {
        text: 'x',
        value: 10
    }]
});
