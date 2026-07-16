import _chai from 'isotropic-dev-dependencies/lib/chai.js';
import _Error from 'isotropic-error';
import _make from 'isotropic-make';
import _NumberPattern from '../lib/number-pattern.js';
import _TemporalFormat from '../lib/temporal-format.js';
import _test from 'node:test';

const _expectError = (fn, name) => {
    let error;

    try {
        fn();
    } catch (caught) {
        error = caught;
    }

    _chai.expect(error).to.be.an.instanceof(_Error);
    _chai.expect(error).to.have.property('name', name);
};

_test.describe('isotropic-temporal-format', () => {
    _test.it('should construct temporal format instances', () => {
        _chai.expect(_TemporalFormat).to.be.a('function');
        _chai.expect(_TemporalFormat).to.have.property('name').that.equals('TemporalFormat');

        const temporalFormat = new _TemporalFormat();

        _chai.expect(temporalFormat).to.be.a('TemporalFormat');
        _chai.expect(temporalFormat).to.be.an.instanceOf(_TemporalFormat);
    });

    _test.it('should be a temporal format object factory', () => {
        _chai.expect(_TemporalFormat()).to.be.an.instanceOf(_TemporalFormat);
    });

    _test.describe('toString number and name patterns', () => {
        _test.it('should format year and century patterns', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45.123456789');

            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY',
                value
            })).to.equal('2024');
            _chai.expect(_TemporalFormat.toString({
                format: 'YYY',
                value
            })).to.equal('024');
            _chai.expect(_TemporalFormat.toString({
                format: 'YY',
                value
            })).to.equal('24');
            _chai.expect(_TemporalFormat.toString({
                format: 'Y',
                value
            })).to.equal('4');
            _chai.expect(_TemporalFormat.toString({
                format: 'Y,YYY',
                value
            })).to.equal('2,024');
            _chai.expect(_TemporalFormat.toString({
                format: 'CC',
                value
            })).to.equal('21');
        });

        _test.it('should format ISO year, week, day and Julian patterns', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: 'IYYY',
                value
            })).to.equal('2024');
            _chai.expect(_TemporalFormat.toString({
                format: 'IYY',
                value
            })).to.equal('024');
            _chai.expect(_TemporalFormat.toString({
                format: 'IY',
                value
            })).to.equal('24');
            _chai.expect(_TemporalFormat.toString({
                format: 'I',
                value
            })).to.equal('4');
            _chai.expect(_TemporalFormat.toString({
                format: 'IW',
                value
            })).to.equal('01');
            _chai.expect(_TemporalFormat.toString({
                format: 'ID',
                value
            })).to.equal('5');
            _chai.expect(_TemporalFormat.toString({
                format: 'IDDD',
                value
            })).to.equal('005');
            _chai.expect(_TemporalFormat.toString({
                format: 'J',
                value
            })).to.equal('2460315');
        });

        _test.it('should format month patterns', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: 'MM',
                value
            })).to.equal('01');
            _chai.expect(_TemporalFormat.toString({
                format: 'MONTH',
                value
            })).to.equal('JANUARY  ');
            _chai.expect(_TemporalFormat.toString({
                format: 'Month',
                value
            })).to.equal('January  ');
            _chai.expect(_TemporalFormat.toString({
                format: 'month',
                value
            })).to.equal('january  ');
            _chai.expect(_TemporalFormat.toString({
                format: 'MON',
                value
            })).to.equal('JAN');
            _chai.expect(_TemporalFormat.toString({
                format: 'Mon',
                value
            })).to.equal('Jan');
            _chai.expect(_TemporalFormat.toString({
                format: 'mon',
                value
            })).to.equal('jan');
            _chai.expect(_TemporalFormat.toString({
                format: 'RM',
                value
            })).to.equal('I   ');
            _chai.expect(_TemporalFormat.toString({
                format: 'rm',
                value
            })).to.equal('i   ');
            _chai.expect(_TemporalFormat.toString({
                format: 'Q',
                value
            })).to.equal('1');
        });

        _test.it('should format day patterns', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: 'DD',
                value
            })).to.equal('05');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDD',
                value
            })).to.equal('005');
            _chai.expect(_TemporalFormat.toString({
                format: 'D',
                value
            })).to.equal('6');
            _chai.expect(_TemporalFormat.toString({
                format: 'DAY',
                value
            })).to.equal('FRIDAY   ');
            _chai.expect(_TemporalFormat.toString({
                format: 'Day',
                value
            })).to.equal('Friday   ');
            _chai.expect(_TemporalFormat.toString({
                format: 'day',
                value
            })).to.equal('friday   ');
            _chai.expect(_TemporalFormat.toString({
                format: 'DY',
                value
            })).to.equal('FRI');
            _chai.expect(_TemporalFormat.toString({
                format: 'Dy',
                value
            })).to.equal('Fri');
            _chai.expect(_TemporalFormat.toString({
                format: 'dy',
                value
            })).to.equal('fri');
            _chai.expect(_TemporalFormat.toString({
                format: 'W',
                value
            })).to.equal('1');
            _chai.expect(_TemporalFormat.toString({
                format: 'WW',
                value
            })).to.equal('01');
        });

        _test.it('should format time patterns', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45.123456789');

            _chai.expect(_TemporalFormat.toString({
                format: 'HH24',
                value
            })).to.equal('14');
            _chai.expect(_TemporalFormat.toString({
                format: 'HH12',
                value
            })).to.equal('02');
            _chai.expect(_TemporalFormat.toString({
                format: 'HH',
                value
            })).to.equal('02');
            _chai.expect(_TemporalFormat.toString({
                format: 'MI',
                value
            })).to.equal('30');
            _chai.expect(_TemporalFormat.toString({
                format: 'SS',
                value
            })).to.equal('45');
            _chai.expect(_TemporalFormat.toString({
                format: 'SSSS',
                value
            })).to.equal('52245');
            _chai.expect(_TemporalFormat.toString({
                format: 'SSSSS',
                value
            })).to.equal('52245');
            _chai.expect(_TemporalFormat.toString({
                format: 'MS',
                value
            })).to.equal('123');
            _chai.expect(_TemporalFormat.toString({
                format: 'US',
                value
            })).to.equal('123457');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF1',
                value
            })).to.equal('1');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF2',
                value
            })).to.equal('12');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF3',
                value
            })).to.equal('123');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF4',
                value
            })).to.equal('1234');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF5',
                value
            })).to.equal('12345');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF6',
                value
            })).to.equal('123457');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF7',
                value
            })).to.equal('1234568');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF8',
                value
            })).to.equal('12345679');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF9',
                value
            })).to.equal('123456789');
            _chai.expect(_TemporalFormat.toString({
                format: 'NS',
                value
            })).to.equal('123456789');
        });

        _test.it('should clamp subsecond rounding instead of carrying into seconds', () => {
            const value = Temporal.PlainTime.from('00:00:00.999999999');

            _chai.expect(_TemporalFormat.toString({
                format: 'FF6',
                value
            })).to.equal('999999');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF7',
                value
            })).to.equal('9999999');
            _chai.expect(_TemporalFormat.toString({
                format: 'SS.US',
                value
            })).to.equal('00.999999');
        });

        _test.it('should format the midnight twelve-hour clock as twelve', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T00:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: 'HH12',
                value
            })).to.equal('12');
            _chai.expect(_TemporalFormat.toString({
                format: 'HH',
                value
            })).to.equal('12');
        });
    });

    _test.describe('toString era and meridiem patterns', () => {
        _test.it('should format era patterns for both eras', () => {
            const ad = Temporal.PlainDate.from({
                    day: 1,
                    month: 1,
                    year: 1
                }),
                bc = Temporal.PlainDate.from({
                    day: 1,
                    month: 1,
                    year: 0
                });

            _chai.expect(_TemporalFormat.toString({
                format: 'AD',
                value: ad
            })).to.equal('AD');
            _chai.expect(_TemporalFormat.toString({
                format: 'ad',
                value: ad
            })).to.equal('ad');
            _chai.expect(_TemporalFormat.toString({
                format: 'A.D.',
                value: ad
            })).to.equal('A.D.');
            _chai.expect(_TemporalFormat.toString({
                format: 'a.d.',
                value: ad
            })).to.equal('a.d.');

            _chai.expect(_TemporalFormat.toString({
                format: 'BC',
                value: ad
            })).to.equal('AD');
            _chai.expect(_TemporalFormat.toString({
                format: 'bc',
                value: ad
            })).to.equal('ad');
            _chai.expect(_TemporalFormat.toString({
                format: 'B.C.',
                value: ad
            })).to.equal('A.D.');
            _chai.expect(_TemporalFormat.toString({
                format: 'b.c.',
                value: ad
            })).to.equal('a.d.');

            _chai.expect(_TemporalFormat.toString({
                format: 'AD',
                value: bc
            })).to.equal('BC');
            _chai.expect(_TemporalFormat.toString({
                format: 'ad',
                value: bc
            })).to.equal('bc');
            _chai.expect(_TemporalFormat.toString({
                format: 'A.D.',
                value: bc
            })).to.equal('B.C.');
            _chai.expect(_TemporalFormat.toString({
                format: 'a.d.',
                value: bc
            })).to.equal('b.c.');

            _chai.expect(_TemporalFormat.toString({
                format: 'BC',
                value: bc
            })).to.equal('BC');
            _chai.expect(_TemporalFormat.toString({
                format: 'bc',
                value: bc
            })).to.equal('bc');
            _chai.expect(_TemporalFormat.toString({
                format: 'B.C.',
                value: bc
            })).to.equal('B.C.');
            _chai.expect(_TemporalFormat.toString({
                format: 'b.c.',
                value: bc
            })).to.equal('b.c.');
        });

        _test.it('should format meridiem patterns for both halves of the day', () => {
            const afternoon = Temporal.PlainDateTime.from('2024-01-05T14:30:00'),
                morning = Temporal.PlainDateTime.from('2024-01-05T09:30:00');

            _chai.expect(_TemporalFormat.toString({
                format: 'AM',
                value: morning
            })).to.equal('AM');
            _chai.expect(_TemporalFormat.toString({
                format: 'am',
                value: morning
            })).to.equal('am');
            _chai.expect(_TemporalFormat.toString({
                format: 'A.M.',
                value: morning
            })).to.equal('A.M.');
            _chai.expect(_TemporalFormat.toString({
                format: 'a.m.',
                value: morning
            })).to.equal('a.m.');

            _chai.expect(_TemporalFormat.toString({
                format: 'PM',
                value: morning
            })).to.equal('AM');
            _chai.expect(_TemporalFormat.toString({
                format: 'pm',
                value: morning
            })).to.equal('am');
            _chai.expect(_TemporalFormat.toString({
                format: 'P.M.',
                value: morning
            })).to.equal('A.M.');
            _chai.expect(_TemporalFormat.toString({
                format: 'p.m.',
                value: morning
            })).to.equal('a.m.');

            _chai.expect(_TemporalFormat.toString({
                format: 'AM',
                value: afternoon
            })).to.equal('PM');
            _chai.expect(_TemporalFormat.toString({
                format: 'am',
                value: afternoon
            })).to.equal('pm');
            _chai.expect(_TemporalFormat.toString({
                format: 'A.M.',
                value: afternoon
            })).to.equal('P.M.');
            _chai.expect(_TemporalFormat.toString({
                format: 'a.m.',
                value: afternoon
            })).to.equal('p.m.');

            _chai.expect(_TemporalFormat.toString({
                format: 'PM',
                value: afternoon
            })).to.equal('PM');
            _chai.expect(_TemporalFormat.toString({
                format: 'pm',
                value: afternoon
            })).to.equal('pm');
            _chai.expect(_TemporalFormat.toString({
                format: 'P.M.',
                value: afternoon
            })).to.equal('P.M.');
            _chai.expect(_TemporalFormat.toString({
                format: 'p.m.',
                value: afternoon
            })).to.equal('p.m.');
        });
    });

    _test.describe('toString zone and offset patterns', () => {
        _test.it('should format negative whole-hour offsets and named zones', () => {
            const value = Temporal.ZonedDateTime.from('2024-01-05T14:30:45-05:00[America/New_York]');

            _chai.expect(_TemporalFormat.toString({
                format: 'TZH',
                value
            })).to.equal('-05');
            _chai.expect(_TemporalFormat.toString({
                format: 'TZM',
                value
            })).to.equal('00');
            _chai.expect(_TemporalFormat.toString({
                format: 'OF',
                value
            })).to.equal('-05');
            _chai.expect(_TemporalFormat.toString({
                format: 'TZ',
                value
            })).to.equal('EST');
            _chai.expect(_TemporalFormat.toString({
                format: 'tz',
                value
            })).to.equal('est');
            _chai.expect(_TemporalFormat.toString({
                format: 'TimeZone',
                value
            })).to.equal('America/New_York');
            _chai.expect(_TemporalFormat.toString({
                format: 'TIMEZONE',
                value
            })).to.equal('AMERICA/NEW_YORK');
            _chai.expect(_TemporalFormat.toString({
                format: 'timezone',
                value
            })).to.equal('america/new_york');
        });

        _test.it('should format positive offsets that include minutes', () => {
            const value = Temporal.ZonedDateTime.from('2024-01-05T14:30:45+05:30[Asia/Kolkata]');

            _chai.expect(_TemporalFormat.toString({
                format: 'TZH',
                value
            })).to.equal('+05');
            _chai.expect(_TemporalFormat.toString({
                format: 'TZM',
                value
            })).to.equal('30');
            _chai.expect(_TemporalFormat.toString({
                format: 'OF',
                value
            })).to.equal('+05:30');
        });

        _test.it('should format the UTC zone', () => {
            const value = Temporal.ZonedDateTime.from('2024-07-01T12:00:00+00:00[UTC]');

            _chai.expect(_TemporalFormat.toString({
                format: 'OF',
                value
            })).to.equal('+00');
            _chai.expect(_TemporalFormat.toString({
                format: 'TZ',
                value
            })).to.equal('UTC');
        });
    });

    _test.describe('toString modifiers', () => {
        _test.it('should suppress padding with the fill mode prefix', () => {
            const value = Temporal.PlainDateTime.from('2024-03-05T09:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: 'FMMM',
                value
            })).to.equal('3');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMMONTH',
                value
            })).to.equal('MARCH');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMHH24',
                value
            })).to.equal('9');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMDD',
                value
            })).to.equal('5');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMRM',
                value
            })).to.equal('III');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMY,YYY',
                value
            })).to.equal('2,024');
        });

        _test.it('should suppress padding on fill-mode offsets', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'FMTZH',
                value: Temporal.ZonedDateTime.from('2024-01-05T14:30:45-05:00[America/New_York]')
            })).to.equal('-5');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMTZM',
                value: Temporal.ZonedDateTime.from('2024-01-05T14:30:45-05:00[America/New_York]')
            })).to.equal('0');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMOF',
                value: Temporal.ZonedDateTime.from('2024-01-05T14:30:45+05:30[Asia/Kolkata]')
            })).to.equal('+5:30');
        });

        _test.it('should treat the translation-mode prefix as a no-op', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'TMYYYY',
                value: Temporal.PlainDateTime.from('2024-01-05T14:30:45')
            })).to.equal('2024');
        });

        _test.it('should treat spell-mode suffix as a no-op', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'DDSP',
                value: Temporal.PlainDateTime.from('2024-01-05T14:30:45')
            })).to.equal('05');
        });

        _test.it('should append ordinal suffixes', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-01')
            })).to.equal('01ST');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-02')
            })).to.equal('02ND');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-03')
            })).to.equal('03RD');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-04')
            })).to.equal('04TH');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-11')
            })).to.equal('11TH');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-12')
            })).to.equal('12TH');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-13')
            })).to.equal('13TH');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-21')
            })).to.equal('21ST');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-22')
            })).to.equal('22ND');
            _chai.expect(_TemporalFormat.toString({
                format: 'DDTH',
                value: Temporal.PlainDate.from('2024-01-23')
            })).to.equal('23RD');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMDDth',
                value: Temporal.PlainDate.from('2024-01-01')
            })).to.equal('1st');
            _chai.expect(_TemporalFormat.toString({
                format: 'Y,YYYTH',
                value: Temporal.PlainDate.from('2024-01-01')
            })).to.equal('2,024TH');
        });
    });

    _test.describe('toString literals, escapes and fixed format', () => {
        _test.it('should emit quoted literals verbatim', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY"Q"MM',
                value: Temporal.PlainDateTime.from('2024-01-05T14:30:45')
            })).to.equal('2024Q01');
        });

        _test.it('should escape backslash and quote characters within quotes', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: '"escaped \\\\ backslash"',
                value
            })).to.equal('escaped \\ backslash');
            _chai.expect(_TemporalFormat.toString({
                format: '"escaped \\" quote"',
                value
            })).to.equal('escaped " quote');
        });

        _test.it('should not escape anything other than quote characters outside of quotes', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY\\"Q\\"MM',
                value
            })).to.equal('2024"1"01');
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY\\Q\\MM',
                value
            })).to.equal('2024\\1\\01');
        });

        _test.it('should emit unterminated quoted literals as if the closing quote was at the end', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY"YYYY',
                value: Temporal.PlainDateTime.from('2024-01-05T14:30:45')
            })).to.equal('2024YYYY');
        });

        _test.it('should ignore the fixed-format prefix when formatting', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'FXYYYY-MM-DD',
                value: Temporal.PlainDateTime.from('2024-01-05T14:30:45')
            })).to.equal('2024-01-05');
        });

        _test.it('should ignore orphan prefix modifiers', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: 'FM',
                value
            })).to.equal('');
            _chai.expect(_TemporalFormat.toString({
                format: 'FM-',
                value
            })).to.equal('-');
            _chai.expect(_TemporalFormat.toString({
                format: 'FMx',
                value
            })).to.equal('x');
            _chai.expect(_TemporalFormat.toString({
                format: 'TM',
                value
            })).to.equal('');
            _chai.expect(_TemporalFormat.toString({
                format: 'TM-',
                value
            })).to.equal('-');
            _chai.expect(_TemporalFormat.toString({
                format: 'TMx',
                value
            })).to.equal('x');
        });

        _test.it('should treat orphan suffix modifiers as literal text', () => {
            const value = Temporal.PlainDateTime.from('2024-01-05T14:30:45');

            _chai.expect(_TemporalFormat.toString({
                format: 'SP',
                value
            })).to.equal('SP');
            _chai.expect(_TemporalFormat.toString({
                format: 'TH',
                value
            })).to.equal('TH');
            _chai.expect(_TemporalFormat.toString({
                format: 'xTH',
                value
            })).to.equal('xTH');
        });

        _test.it('should merge adjacent unquoted separators', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY - MM',
                value: Temporal.PlainDateTime.from('2024-01-05T14:30:45')
            })).to.equal('2024 - 01');
        });
    });

    _test.describe('toString across Temporal types', () => {
        _test.it('should format a ZonedDateTime', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY-MM-DD HH24:MI:SS TZH:TZM',
                value: Temporal.ZonedDateTime.from('2024-01-05T14:30:45.123456789-05:00[America/New_York]')
            })).to.equal('2024-01-05 14:30:45 -05:00');
        });

        _test.it('should format an Instant in UTC', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY-MM-DD"T"HH24:MI:SS',
                value: Temporal.Instant.from('2024-07-01T19:30:45Z')
            })).to.equal('2024-07-01T19:30:45');
        });

        _test.it('should format a PlainDateTime', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY-MM-DD HH24:MI:SS',
                value: Temporal.PlainDateTime.from('2024-01-05T14:30:45')
            })).to.equal('2024-01-05 14:30:45');
        });

        _test.it('should format a PlainDate', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'DD/MM/YYYY',
                value: Temporal.PlainDate.from('2024-03-09')
            })).to.equal('09/03/2024');
        });

        _test.it('should format a PlainTime', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'HH24:MI:SS.FF3',
                value: Temporal.PlainTime.from('09:05:03.250')
            })).to.equal('09:05:03.250');
        });

        _test.it('should format a PlainYearMonth', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'MONTH YYYY',
                value: Temporal.PlainYearMonth.from('2024-03')
            })).to.equal('MARCH     2024');
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY BC',
                value: Temporal.PlainYearMonth.from({
                    month: 3,
                    year: 0
                })
            })).to.equal('0001 BC');
        });

        _test.it('should format a PlainMonthDay', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'MM-DD',
                value: Temporal.PlainMonthDay.from('03-15')
            })).to.equal('03-15');
        });

        _test.it('should format a Duration, unfolding units and using magnitudes', () => {
            _chai.expect(_TemporalFormat.toString({
                format: 'HH24:MI:SS',
                value: Temporal.Duration.from({
                    hours: 50,
                    minutes: 5,
                    seconds: 9
                })
            })).to.equal('50:05:09');
            _chai.expect(_TemporalFormat.toString({
                format: 'HH24',
                value: Temporal.Duration.from({
                    hours: -5
                })
            })).to.equal('05');
            _chai.expect(_TemporalFormat.toString({
                format: 'FF3',
                value: Temporal.Duration.from({
                    milliseconds: 123
                })
            })).to.equal('123');
            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY-MM-DD',
                value: Temporal.Duration.from({
                    days: 3,
                    months: 2,
                    years: 1
                })
            })).to.equal('0001-02-03');
        });

        _test.it('should format BC years using astronomical numbering', () => {
            const value = Temporal.PlainDateTime.from({
                day: 1,
                hour: 0,
                month: 1,
                year: 0
            });

            _chai.expect(_TemporalFormat.toString({
                format: 'YYYY BC',
                value
            })).to.equal('0001 BC');
            _chai.expect(_TemporalFormat.toString({
                format: 'IYYY',
                value
            })).to.equal('0002');
        });
    });

    _test.describe('toString errors', () => {
        _test.it('should throw an ArgumentError for a non-string format', () => {
            _expectError(() => _TemporalFormat.toString({
                format: 2026,
                value: Temporal.PlainDate.from('2024-01-05')
            }), 'ArgumentError');
        });

        _test.it('should throw a FormatError when a pattern is invalid for the type', () => {
            _expectError(() => _TemporalFormat.toString({
                format: 'YYYY',
                value: Temporal.PlainTime.from('09:00')
            }), 'FormatError');
            _expectError(() => _TemporalFormat.toString({
                format: 'HH24',
                value: Temporal.PlainDate.from('2024-01-05')
            }), 'FormatError');
            _expectError(() => _TemporalFormat.toString({
                format: 'DD',
                value: Temporal.PlainYearMonth.from('2024-03')
            }), 'FormatError');
            _expectError(() => _TemporalFormat.toString({
                format: 'YYYY',
                value: Temporal.PlainMonthDay.from('03-15')
            }), 'FormatError');
            _expectError(() => _TemporalFormat.toString({
                format: 'TZH',
                value: Temporal.PlainDateTime.from('2024-01-05T14:30:45')
            }), 'FormatError');
            _expectError(() => _TemporalFormat.toString({
                format: 'AM',
                value: Temporal.Duration.from({
                    hours: 5
                })
            }), 'FormatError');
            _expectError(() => _TemporalFormat.toString({
                format: 'CC',
                value: Temporal.Duration.from({
                    hours: 5
                })
            }), 'FormatError');
        });

        _test.it('should throw a CalendarError for non-ISO calendars', () => {
            _expectError(() => _TemporalFormat.toString({
                format: 'YYYY',
                value: Temporal.PlainDate.from('2024-03-09').withCalendar('hebrew')
            }), 'CalendarError');
        });

        _test.it('should throw an ArgumentError for non-Temporal values', () => {
            _expectError(() => _TemporalFormat.toString({
                format: 'YYYY',
                value: 42
            }), 'ArgumentError');
            _expectError(() => _TemporalFormat.toString({
                format: 'YYYY',
                value: null
            }), 'ArgumentError');
        });
    });

    _test.describe('fromString across Temporal types', () => {
        _test.it('should parse an Instant by default', () => {
            const instant = _TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS',
                string: '2024-07-01 19:30:45'
            });

            _chai.expect(instant).to.be.an.instanceOf(Temporal.Instant);
            _chai.expect(instant.toString()).to.equal('2024-07-01T19:30:45Z');
        });

        _test.it('should parse an Instant with an offset', () => {
            const instant = _TemporalFormat.fromString({
                format: 'YYYY-MM-DD"T"HH24:MI:SSTZH',
                string: '2024-07-01T12:00:00-05',
                typeName: 'Instant'
            });

            _chai.expect(instant).to.be.an.instanceOf(Temporal.Instant);
            _chai.expect(instant.toString()).to.equal('2024-07-01T17:00:00Z');
        });

        _test.it('should parse a ZonedDateTime with an offset', () => {
            const zonedDateTime = _TemporalFormat.fromString({
                format: 'YYYY-MM-DD"T"HH24:MI:SSOF',
                string: '2024-07-01T12:00:00+05:30',
                typeName: 'ZonedDateTime'
            });

            _chai.expect(zonedDateTime).to.be.an.instanceOf(Temporal.ZonedDateTime);
            _chai.expect(zonedDateTime.toString()).to.equal('2024-07-01T12:00:00+05:30[+05:30]');
        });

        _test.it('should parse a PlainDate', () => {
            const plainDate = _TemporalFormat.fromString({
                format: 'YYYY-MM-DD',
                string: '2024-03-15',
                typeName: 'PlainDate'
            });

            _chai.expect(plainDate).to.be.an.instanceOf(Temporal.PlainDate);
            _chai.expect(plainDate.toString()).to.equal('2024-03-15');
        });

        _test.it('should parse a PlainDateTime', () => {
            const plainDateTime = _TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS',
                string: '2024-03-15 08:09:10',
                typeName: 'PlainDateTime'
            });

            _chai.expect(plainDateTime).to.be.an.instanceOf(Temporal.PlainDateTime);
            _chai.expect(plainDateTime.toString()).to.equal('2024-03-15T08:09:10');
        });

        _test.it('should parse a PlainTime', () => {
            const plainTime = _TemporalFormat.fromString({
                format: 'HH24:MI:SS',
                string: '08:09:10',
                typeName: 'PlainTime'
            });

            _chai.expect(plainTime).to.be.an.instanceOf(Temporal.PlainTime);
            _chai.expect(plainTime.toString()).to.equal('08:09:10');
        });

        _test.it('should parse a PlainYearMonth', () => {
            {
                const plainYearMonth = _TemporalFormat.fromString({
                    format: 'YYYY-MM',
                    string: '2024-03',
                    typeName: 'PlainYearMonth'
                });

                _chai.expect(plainYearMonth).to.be.an.instanceOf(Temporal.PlainYearMonth);
                _chai.expect(plainYearMonth.toString()).to.equal('2024-03');
            }

            {
                const plainYearMonth = _TemporalFormat.fromString({
                    format: 'YYYY',
                    string: '2024',
                    typeName: 'PlainYearMonth'
                });

                _chai.expect(plainYearMonth).to.be.an.instanceOf(Temporal.PlainYearMonth);
                _chai.expect(plainYearMonth.toString()).to.equal('2024-01');
            }
        });

        _test.it('should parse a PlainMonthDay', () => {
            {
                const plainMonthDay = _TemporalFormat.fromString({
                    format: 'MM-DD',
                    string: '03-15',
                    typeName: 'PlainMonthDay'
                });

                _chai.expect(plainMonthDay).to.be.an.instanceOf(Temporal.PlainMonthDay);
                _chai.expect(plainMonthDay.toString()).to.equal('03-15');
            }

            {
                const plainMonthDay = _TemporalFormat.fromString({
                    format: 'MM',
                    string: '03',
                    typeName: 'PlainMonthDay'
                });

                _chai.expect(plainMonthDay).to.be.an.instanceOf(Temporal.PlainMonthDay);
                _chai.expect(plainMonthDay.toString()).to.equal('03-01');
            }

            {
                const plainMonthDay = _TemporalFormat.fromString({
                    format: 'DD',
                    string: '15',
                    typeName: 'PlainMonthDay'
                });

                _chai.expect(plainMonthDay).to.be.an.instanceOf(Temporal.PlainMonthDay);
                _chai.expect(plainMonthDay.toString()).to.equal('01-15');
            }
        });

        _test.it('should parse a Duration, reading wide numeric fields', () => {
            {
                const duration = _TemporalFormat.fromString({
                    format: 'YYYY-MM-DD HH24:MI:SS',
                    string: '0001-02-03 04:05:06',
                    typeName: 'Duration'
                });

                _chai.expect(duration).to.be.an.instanceOf(Temporal.Duration);
                _chai.expect(duration.toString()).to.equal('P1Y2M3DT4H5M6S');
            }

            {
                const duration = _TemporalFormat.fromString({
                    format: 'HH24',
                    string: '05',
                    typeName: 'Duration'
                });

                _chai.expect(duration).to.be.an.instanceOf(Temporal.Duration);
                _chai.expect(duration.toString()).to.equal('PT5H');
            }

            {
                const duration = _TemporalFormat.fromString({
                    format: 'YYYY',
                    string: '0005',
                    typeName: 'Duration'
                });

                _chai.expect(duration).to.be.an.instanceOf(Temporal.Duration);
                _chai.expect(duration.toString()).to.equal('P5Y');
            }
        });
    });

    _test.describe('fromString year handling', () => {
        _test.it('should expand two-digit years to the nearest century', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YY-MM-DD',
                string: '24-03-15',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-03-15');
        });

        _test.it('should apply the AD and BC eras', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD AD',
                string: '2024-03-15 AD',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-03-15');
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD BC',
                string: '0044-03-15 BC',
                typeName: 'PlainDate'
            }).year).to.equal(-43);
        });

        _test.it('should default a missing year to zero', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'MM-DD',
                string: '03-15',
                typeName: 'PlainDate'
            }).toString()).to.equal('0000-03-15');
        });
    });

    _test.describe('fromString meridiem handling', () => {
        _test.it('should add twelve hours for afternoon meridiems', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'HH12:MI AM',
                string: '02:30 PM',
                typeName: 'PlainTime'
            }).toString()).to.equal('14:30:00');
        });

        _test.it('should zero the midnight hour for morning meridiems', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'HH12:MI AM',
                string: '12:30 AM',
                typeName: 'PlainTime'
            }).toString()).to.equal('00:30:00');
        });

        _test.it('should leave other meridiem hours unchanged', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'HH12:MI AM',
                string: '09:30 AM',
                typeName: 'PlainTime'
            }).toString()).to.equal('09:30:00');
        });
    });

    _test.describe('fromString ISO week and ordinal dates', () => {
        _test.it('should parse an ISO year with an ISO ordinal day', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'IYYY-IDDD',
                string: '2024-005',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-01-05');
        });

        _test.it('should parse an ISO year, week and weekday', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'IYYY-IW-ID',
                string: '2024-01-5',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-01-05');
        });

        _test.it('should parse an ISO year on its own', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'IYYY',
                string: '2024',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-01-01');
        });

        _test.it('should parse a year with an ordinal day of year', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-DDD',
                string: '2024-100',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-04-09');
        });

        _test.it('should apply the BC era to ISO year parsing', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'IYYY BC',
                string: '0044 BC',
                typeName: 'PlainDate'
            }).yearOfWeek).to.equal(-43);
        });
    });

    _test.describe('fromString offset handling', () => {
        _test.it('should parse a negative offset', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD"T"HH24:MI:SSTZH',
                string: '2024-01-01T12:00:00-05',
                typeName: 'Instant'
            }).toString()).to.equal('2024-01-01T17:00:00Z');
        });

        _test.it('should parse a positive offset', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD"T"HH24:MI:SSTZH',
                string: '2024-01-01T12:00:00+05',
                typeName: 'Instant'
            }).toString()).to.equal('2024-01-01T07:00:00Z');
        });

        _test.it('should parse an unsigned offset as positive', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD"T"HH24:MI:SSTZH',
                string: '2024-01-01T12:00:0005',
                typeName: 'Instant'
            }).toString()).to.equal('2024-01-01T07:00:00Z');
        });

        _test.it('should parse an offset with minutes', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD"T"HH24:MI:SS OF',
                string: '2024-01-01T12:00:00 +05:30',
                typeName: 'Instant'
            }).toString()).to.equal('2024-01-01T06:30:00Z');
        });
    });

    _test.describe('fromString name, roman and keyword handling', () => {
        _test.it('should parse a full month name', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'MONTH-DD-YYYY',
                string: 'JANUARY-05-2024',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-01-05');
        });

        _test.it('should parse an abbreviated month name', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'MON-DD-YYYY',
                string: 'JAN-05-2024',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-01-05');
        });

        _test.it('should consume incorrect day names without affecting the date', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'DAY YYYY-MM-DD',
                string: 'Monday 2024-01-05',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-01-05');
        });

        _test.it('should parse a roman numeral month', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'RM-DD-YYYY',
                string: 'IV-05-2024',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-04-05');
        });

        _test.it('should parse time zone names', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TimeZone',
                string: '2026-07-14 12:00:00 UTC',
                typeName: 'Instant'
            }).toString()).to.equal('2026-07-14T12:00:00Z');

            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TimeZone',
                string: '2026-07-14 12:00:00 America/Los_Angeles',
                typeName: 'Instant'
            }).toString()).to.equal('2026-07-14T19:00:00Z');

            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TimeZone',
                string: '2026-07-14 12:00:00 America/New_York',
                typeName: 'ZonedDateTime'
            }).toString()).to.equal('2026-07-14T12:00:00-04:00[America/New_York]');
        });

        _test.it('should parse time zone names case insensitively and canonicalize them', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS timezone',
                string: '2026-07-14 12:00:00 america/los_angeles',
                typeName: 'ZonedDateTime'
            }).timeZoneId).to.equal('America/Los_Angeles');

            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TIMEZONE',
                string: '2026-07-14 12:00:00 AMERICA/NEW_YORK',
                typeName: 'ZonedDateTime'
            }).timeZoneId).to.equal('America/New_York');
        });

        _test.it('should parse offset style time zone identifiers', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS"T"TimeZone',
                string: '2026-07-14 12:00:00T+05:30',
                typeName: 'ZonedDateTime'
            }).toString()).to.equal('2026-07-14T12:00:00+05:30[+05:30]');
        });

        _test.it('should parse time zone abbreviations to fixed offsets', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TZ',
                string: '2026-07-14 12:00:00 PDT',
                typeName: 'ZonedDateTime'
            }).toString()).to.equal('2026-07-14T12:00:00-07:00[-07:00]');

            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS tz',
                string: '2026-07-14 12:00:00 est',
                typeName: 'ZonedDateTime'
            }).toString()).to.equal('2026-07-14T12:00:00-05:00[-05:00]');

            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TZ',
                string: '2026-07-14 12:00:00 Z',
                typeName: 'Instant'
            }).toString()).to.equal('2026-07-14T12:00:00Z');
        });

        _test.it('should parse GMT and UTC relative offsets', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TZ',
                string: '2026-07-14 12:00:00 GMT+5:30',
                typeName: 'ZonedDateTime'
            }).toString()).to.equal('2026-07-14T12:00:00+05:30[+05:30]');

            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TZ',
                string: '2026-07-14 12:00:00 UTC-8',
                typeName: 'ZonedDateTime'
            }).toString()).to.equal('2026-07-14T12:00:00-08:00[-08:00]');
        });

        _test.it('should prefer abbreviation semantics for abbreviated patterns and identifier semantics for name patterns', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI TZ',
                string: '2026-07-14 12:00 CET',
                typeName: 'ZonedDateTime'
            }).timeZoneId).to.equal('+01:00');

            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI TimeZone',
                string: '2026-07-14 12:00 CET',
                typeName: 'ZonedDateTime'
            }).timeZoneId).to.equal('CET');
        });

        _test.it('should consume only the matching time zone name prefix', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'TimeZone"X"YYYY',
                string: 'UTCX2026',
                typeName: 'ZonedDateTime'
            }).year).to.equal(2026);
        });

        _test.it('should throw a ParseError when a time zone is expected but not found', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TimeZone',
                string: '2026-07-14 12:00:00 !!!',
                typeName: 'ZonedDateTime'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY-MM-DD HH24:MI:SS TZ',
                string: '2026-07-14 12:00:00 XQXQ',
                typeName: 'ZonedDateTime'
            }), 'ParseError');
        });
    });

    _test.describe('fromString subsecond and comma-number handling', () => {
        _test.it('should parse subsecond fractions', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'HH24:MI:SS.MS',
                string: '08:09:10.250',
                typeName: 'PlainTime'
            }).toString()).to.equal('08:09:10.25');
            _chai.expect(_TemporalFormat.fromString({
                format: 'HH24:MI:SS.US',
                string: '08:09:10.250000',
                typeName: 'PlainTime'
            }).toString()).to.equal('08:09:10.25');
        });

        _test.it('should parse comma-grouped years', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'Y,YYY-MM-DD',
                string: '2,024-03-15',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-03-15');
        });

        _test.it('should stop comma-number parsing at a non-numeric separator', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'Y,YYY MM',
                string: '20 03',
                typeName: 'PlainYearMonth'
            }).toString()).to.equal('2020-03');
        });

        _test.it('should ignore numeric patterns that carry no parse target', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY CC',
                string: '2024 21',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-01-01');
        });
    });

    _test.describe('fromString fixed format and literals', () => {
        _test.it('should consume literals exactly in fixed-format mode', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'FXYYYY-MM-DD',
                string: '2024-03-15',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-03-15');

            _chai.expect(_TemporalFormat.fromString({
                format: 'FXYYYY"lll"MM/DD123HH24:..:...4MI SS AM',
                string: '2026 ^^  07   14  09  # 7 @n 30.45 PM',
                typeName: 'PlainDateTime'
            }).toString()).to.equal('2026-07-14T21:30:45');
        });

        _test.it('should consume quoted literals exactly', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY"Y"MM"Y"DD',
                string: '2024Y03Y15',
                typeName: 'PlainDate'
            }).toString()).to.equal('2024-03-15');
        });

        _test.it('should tolerate arbitrary separators when not in fixed-format mode', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY/MM/DD',
                string: '2026 . 07 . 14',
                typeName: 'PlainDate'
            }).toString()).to.equal('2026-07-14');

            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY"lll"MM/DD123HH24:..:...4MI SS AM',
                string: '2026 ^^  07   14  09  # ~ @n 30.45 PM',
                typeName: 'PlainDateTime'
            }).toString()).to.equal('2026-07-14T21:30:45');
        });

        _test.it('should ignore the FX modifier when not in global prefix position', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: ' FXYYYY"lll"MM/DD123HH24:..:...4MI SS AM',
                string: '2026 ^^  07   14  09  # 7 @n 30.45 PM',
                typeName: 'PlainDateTime'
            }), 'ParseError');
        });
    });

    _test.describe('fromString errors', () => {
        _test.it('should throw a FormatError when a pattern is invalid for the type', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: 'HH24',
                string: '12',
                typeName: 'PlainDate'
            }), 'FormatError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY',
                string: '2026',
                typeName: 'PlainTime'
            }), 'FormatError');
        });

        _test.it('should throw a ParseError when input does not match', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY',
                string: 'abc',
                typeName: 'PlainDate'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'MONTH',
                string: 'nope',
                typeName: 'PlainDate'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'AM',
                string: 'xy',
                typeName: 'PlainTime'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'AD',
                string: 'xy',
                typeName: 'PlainDate'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'RM',
                string: 'zz',
                typeName: 'PlainDate'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'TZH',
                string: 'xy',
                typeName: 'Instant'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY-MM-DD"T"HH24:MI:SSOF',
                string: '2024-01-01T12:00:00+05:xx',
                typeName: 'Instant'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'FF3',
                string: 'xyz',
                typeName: 'PlainTime'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'Y,YYY',
                string: 'xyz',
                typeName: 'PlainDate'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY"lll"MM/DD123HH24:..:...4MI SS AM',
                string: '2026 ^^  07   14  09  # 7 @n 30.45 PM',
                typeName: 'PlainDateTime'
            }), 'ParseError');
            _expectError(() => _TemporalFormat.fromString({
                format: 'FXYYYY/MM/DD',
                string: '2024 . 03 . 15',
                typeName: 'PlainDate'
            }), 'ParseError');
        });

        _test.it('should throw an ArgumentError for a non-string format', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: 2026,
                string: '2026',
                typeName: 'PlainDate'
            }), 'ArgumentError');
        });

        _test.it('should throw an ArgumentError for a non-string input', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY',
                string: 2026,
                typeName: 'PlainDate'
            }), 'ArgumentError');
        });

        _test.it('should throw an ArgumentError for an unknown type', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY',
                string: '2026',
                typeName: 'Nonsense'
            }), 'ArgumentError');
        });
    });

    _test.describe('fromString strict mode', () => {
        _test.it('should parse when literals match exactly', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY-MM-DD',
                strict: true,
                string: '2026-07-14',
                typeName: 'PlainDate'
            }).toString()).to.equal('2026-07-14');
        });

        _test.it('should throw a ParseError when a literal does not match exactly', () => {
            let error;

            try {
                _TemporalFormat.fromString({
                    format: 'YYYY-MM-DD',
                    strict: true,
                    string: '2026x07x14',
                    typeName: 'PlainDate'
                });
            } catch (caught) {
                error = caught;
            }

            _chai.expect(error).to.be.an.instanceof(_Error);
            _chai.expect(error).to.have.property('name', 'ParseError');
            _chai.expect(error.details).to.have.property('text', '-');
        });

        _test.it('should require exact quoted literals', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'YYYY" year of "MM" month"',
                strict: true,
                string: '2026 year of 07 month',
                typeName: 'PlainDate'
            }).toString()).to.equal('2026-07-01');

            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY" year of "MM',
                strict: true,
                string: '2026 YEAR OF 07',
                typeName: 'PlainDate'
            }), 'ParseError');
        });

        _test.it('should take precedence over fixed-format mode', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'FXYYYY-MM-DD',
                strict: true,
                string: '2026-07-14',
                typeName: 'PlainDate'
            }).toString()).to.equal('2026-07-14');
        });

        _test.it('should throw a ParseError when a literal extends past the end of the input', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY-MM-DD-',
                strict: true,
                string: '2026-07-14',
                typeName: 'PlainDate'
            }), 'ParseError');
        });

        _test.it('should throw a ParseError when the string includes a remainder beyond the pattern', () => {
            _expectError(() => _TemporalFormat.fromString({
                format: 'YYYY-MM-DD',
                strict: true,
                string: '2026-07-14 ',
                typeName: 'PlainDate'
            }), 'ParseError');
        });
    });

    _test.describe('extended subsecond parsing', () => {
        _test.it('should parse extended subsecond fractions', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'SS.FF7',
                string: '45.1234567',
                typeName: 'PlainTime'
            }).toString()).to.equal('00:00:45.1234567');

            _chai.expect(_TemporalFormat.fromString({
                format: 'SS.FF8',
                string: '45.12345678',
                typeName: 'PlainTime'
            }).toString()).to.equal('00:00:45.12345678');

            _chai.expect(_TemporalFormat.fromString({
                format: 'SS.FF9',
                string: '45.123456789',
                typeName: 'PlainTime'
            }).toString()).to.equal('00:00:45.123456789');

            _chai.expect(_TemporalFormat.fromString({
                format: 'SS.NS',
                string: '45.000000001',
                typeName: 'PlainTime'
            }).toString()).to.equal('00:00:45.000000001');
        });
    });

    _test.describe('julian date parsing', () => {
        _test.it('should parse julian day numbers', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'J',
                string: '2451187',
                typeName: 'PlainDate'
            }).toString()).to.equal('1999-01-08');
        });

        _test.it('should round-trip julian day numbers', () => {
            const value = Temporal.PlainDate.from('2026-07-14');

            _chai.expect(_TemporalFormat.fromString({
                format: 'J',
                string: _TemporalFormat.toString({
                    format: 'J',
                    value
                }),
                typeName: 'PlainDate'
            }).equals(value)).to.equal(true);
        });
    });

    _test.describe('seconds past midnight parsing', () => {
        _test.it('should parse seconds past midnight into a plain time', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'SSSS',
                string: '52245',
                typeName: 'PlainTime'
            }).toString()).to.equal('14:30:45');
        });

        _test.it('should not override explicitly parsed time components', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'HH24:MI:SS SSSS',
                string: '09:15:30 52245',
                typeName: 'PlainTime'
            }).toString()).to.equal('09:15:30');
        });

        _test.it('should parse seconds past midnight into a duration', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'SSSS',
                string: '52245',
                typeName: 'Duration'
            }).toString()).to.equal('PT14H30M45S');
        });

        _test.it('should not override explicitly parsed duration components', () => {
            _chai.expect(_TemporalFormat.fromString({
                format: 'HH24:MI:SS SSSS',
                string: '09:15:30 52245',
                typeName: 'Duration'
            }).toString()).to.equal('PT9H15M30S');
        });
    });

    _test.describe('custom patterns', () => {
        _test.it('should support custom patterns in subclasses without affecting the parent class', () => {
            const value = Temporal.PlainDate.from('2024-03-05'),

                CustomTemporalFormat = _make('CustomTemporalFormat', _TemporalFormat, {}, {
                    _patternSet: new Set([
                        _NumberPattern({
                            getValue (deconstruction) {
                                return deconstruction.displayYear;
                            },
                            lexemeSet: new Set([
                                'KYEAR'
                            ]),
                            parseKey: 'year',
                            requiredCapabilitySet: _NumberPattern._dateCapabilitySet,
                            width: 5
                        })
                    ])
                });

            _chai.expect(CustomTemporalFormat.toString({
                format: 'KYEAR',
                value
            })).to.equal('02024');

            _chai.expect(CustomTemporalFormat.toString({
                format: 'KYEAR-MM-DD',
                value
            })).to.equal('02024-03-05');

            _chai.expect(CustomTemporalFormat.fromString({
                format: 'KYEAR-MM-DD',
                string: '02024-03-05',
                typeName: 'PlainDate'
            }).equals(value)).to.equal(true);

            _chai.expect(_TemporalFormat.toString({
                format: 'KYEAR',
                value
            })).to.equal('K4EAR');
        });
    });

    _test.describe('format cache', () => {
        _test.it('should reuse cached parsed formats', () => {
            const CacheTemporalFormat = _make('CacheTemporalFormat', _TemporalFormat, {}, {}),
                value = Temporal.PlainDate.from('2024-03-05');

            _chai.expect(CacheTemporalFormat.toString({
                format: 'YYYY-MM-DD',
                value
            })).to.equal('2024-03-05');
            _chai.expect(CacheTemporalFormat._nodesByFormat).to.have.property('YYYY-MM-DD').that.is.an('array');
            _chai.expect(CacheTemporalFormat.toString({
                format: 'YYYY-MM-DD',
                value
            })).to.equal('2024-03-05');
        });

        _test.it('should evict the oldest cached format when the cache is full', () => {
            const CacheTemporalFormat = _make('CacheTemporalFormat', _TemporalFormat, {}, {}),
                randomSuffix = Math.random(),
                value = Temporal.PlainDate.from('2024-03-05');

            for (let index = 0; index <= CacheTemporalFormat._formatCacheMaximumSize; index += 1) {
                CacheTemporalFormat.toString({
                    format: `YYYY "${index}" "${randomSuffix}"`,
                    value
                });
            }

            _chai.expect(Object.keys(CacheTemporalFormat._nodesByFormat).length).to.equal(CacheTemporalFormat._formatCacheMaximumSize);
            _chai.expect(CacheTemporalFormat._nodesByFormat).not.to.have.property(`YYYY "0" "${randomSuffix}"`);
            _chai.expect(CacheTemporalFormat._nodesByFormat).to.have.property(`YYYY "${CacheTemporalFormat._formatCacheMaximumSize}" "${randomSuffix}"`).that.is.an('array');
            _chai.expect(_TemporalFormat._nodesByFormat).not.to.have.property(`YYYY "${CacheTemporalFormat._formatCacheMaximumSize}" "${randomSuffix}"`);
        });
    });
});
