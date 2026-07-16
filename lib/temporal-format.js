import _Error from 'isotropic-error';
import _forIn from 'isotropic-for-in';
import _Lexer from 'isotropic-lexer';
import _make from 'isotropic-make';
import _patternCentury from './pattern/century.js';
import _patternClockHour from './pattern/clock-hour.js';
import _patternDayName from './pattern/day-name.js';
import _patternDayNameAbbreviated from './pattern/day-name-abbreviated.js';
import _patternDayNameAbbreviatedLowerCase from './pattern/day-name-abbreviated-lower-case.js';
import _patternDayNameAbbreviatedUpperCase from './pattern/day-name-abbreviated-upper-case.js';
import _patternDayNameLowerCase from './pattern/day-name-lower-case.js';
import _patternDayNameUpperCase from './pattern/day-name-upper-case.js';
import _patternDayOfIsoWeek from './pattern/day-of-iso-week.js';
import _patternDayOfIsoYear from './pattern/day-of-iso-year.js';
import _patternDayOfMonth from './pattern/day-of-month.js';
import _patternDayOfWeek from './pattern/day-of-week.js';
import _patternDayOfYear from './pattern/day-of-year.js';
import _patternDoubleQuote from './pattern/double-quote.js';
import _patternEraIndicatorLowerCaseWithoutPeriods from './pattern/era-indicator-lower-case-without-periods.js';
import _patternEraIndicatorLowerCaseWithPeriods from './pattern/era-indicator-lower-case-with-periods.js';
import _patternEraIndicatorUpperCaseWithoutPeriods from './pattern/era-indicator-upper-case-without-periods.js';
import _patternEraIndicatorUpperCaseWithPeriods from './pattern/era-indicator-upper-case-with-periods.js';
import _patternEscapedBackslash from './pattern/escaped-backslash.js';
import _patternEscapedDoubleQuote from './pattern/escaped-double-quote.js';
import _patternFillModeModifier from './pattern/fill-mode-modifier.js';
import _patternFixedFormatModifier from './pattern/fixed-format-modifier.js';
import _patternHourOfDay from './pattern/hour-of-day.js';
import _patternHundredthOfMicrosecond from './pattern/hundredth-of-microsecond.js';
import _patternHundredthOfMillisecond from './pattern/hundredth-of-millisecond.js';
import _patternHundredthOfSecond from './pattern/hundredth-of-second.js';
import _patternIsoYear from './pattern/iso-year.js';
import _patternIsoYearLastDigit from './pattern/iso-year-last-digit.js';
import _patternIsoYearLastThreeDigits from './pattern/iso-year-last-three-digits.js';
import _patternIsoYearLastTwoDigits from './pattern/iso-year-last-two-digits.js';
import _patternJulianDate from './pattern/julian-date.js';
import _patternMeridiemIndicatorLowerCaseWithoutPeriods from './pattern/meridiem-indicator-lower-case-without-periods.js';
import _patternMeridiemIndicatorLowerCaseWithPeriods from './pattern/meridiem-indicator-lower-case-with-periods.js';
import _patternMeridiemIndicatorUpperCaseWithoutPeriods from './pattern/meridiem-indicator-upper-case-without-periods.js';
import _patternMeridiemIndicatorUpperCaseWithPeriods from './pattern/meridiem-indicator-upper-case-with-periods.js';
import _patternMicrosecond from './pattern/microsecond.js';
import _patternMillisecond from './pattern/millisecond.js';
import _patternMinute from './pattern/minute.js';
import _patternMonthName from './pattern/month-name.js';
import _patternMonthNameAbbreviated from './pattern/month-name-abbreviated.js';
import _patternMonthNameAbbreviatedLowerCase from './pattern/month-name-abbreviated-lower-case.js';
import _patternMonthNameAbbreviatedUpperCase from './pattern/month-name-abbreviated-upper-case.js';
import _patternMonthNameLowerCase from './pattern/month-name-lower-case.js';
import _patternMonthNameUpperCase from './pattern/month-name-upper-case.js';
import _patternMonthNumber from './pattern/month-number.js';
import _patternMonthNumberRomanNumeralsLowerCase from './pattern/month-number-roman-numerals-lower-case.js';
import _patternMonthNumberRomanNumeralsUpperCase from './pattern/month-number-roman-numerals-upper-case.js';
import _patternNanosecond from './pattern/nanosecond.js';
import _patternOrdinalNumberModifierLowerCase from './pattern/ordinal-number-modifier-lower-case.js';
import _patternOrdinalNumberModifierUpperCase from './pattern/ordinal-number-modifier-upper-case.js';
import _patternQuarter from './pattern/quarter.js';
import _patternSecond from './pattern/second.js';
import _patternSecondsPastMidnight from './pattern/seconds-past-midnight.js';
import _patternSpellModeModifier from './pattern/spell-mode-modifier.js';
import _patternTenthOfMicrosecond from './pattern/tenth-of-microsecond.js';
import _patternTenthOfMillisecond from './pattern/tenth-of-millisecond.js';
import _patternTenthOfSecond from './pattern/tenth-of-second.js';
import _patternTimeZoneHour from './pattern/time-zone-hour.js';
import _patternTimeZoneMinute from './pattern/time-zone-minute.js';
import _patternTimeZoneName from './pattern/time-zone-name.js';
import _patternTimeZoneNameAbbreviatedLowerCase from './pattern/time-zone-name-abbreviated-lower-case.js';
import _patternTimeZoneNameAbbreviatedUpperCase from './pattern/time-zone-name-abbreviated-upper-case.js';
import _patternTimeZoneNameLowerCase from './pattern/time-zone-name-lower-case.js';
import _patternTimeZoneNameUpperCase from './pattern/time-zone-name-upper-case.js';
import _patternTimeZoneOffset from './pattern/time-zone-offset.js';
import _patternTranslationModeModifier from './pattern/translation-mode-modifier.js';
import _patternWeekOfIsoYear from './pattern/week-of-iso-year.js';
import _patternWeekOfMonth from './pattern/week-of-month.js';
import _patternWeekOfYear from './pattern/week-of-year.js';
import _patternYear from './pattern/year.js';
import _patternYearLastDigit from './pattern/year-last-digit.js';
import _patternYearLastThreeDigits from './pattern/year-last-three-digits.js';
import _patternYearLastTwoDigits from './pattern/year-last-two-digits.js';
import _patternYearWithComma from './pattern/year-with-comma.js';
import _PropertyChainer from 'isotropic-property-chainer';
import _typeDefinitionDuration from './type-definition/duration.js';
import _typeDefinitionInstant from './type-definition/instant.js';
import _typeDefinitionPlainDate from './type-definition/plain-date.js';
import _typeDefinitionPlainDateTime from './type-definition/plain-date-time.js';
import _typeDefinitionPlainMonthDay from './type-definition/plain-month-day.js';
import _typeDefinitionPlainTime from './type-definition/plain-time.js';
import _typeDefinitionPlainYearMonth from './type-definition/plain-year-month.js';
import _typeDefinitionZonedDateTime from './type-definition/zoned-date-time.js';

export default _make('TemporalFormat', _PropertyChainer, {}, {
    fromString ({
        format,
        strict = false,
        string,
        typeName = 'Instant'
    }) {
        if (typeof format !== 'string') {
            throw _Error({
                details: {
                    format
                },
                message: 'The format must be a string',
                name: 'ArgumentError'
            });
        }

        if (typeof string !== 'string') {
            throw _Error({
                details: {
                    string
                },
                message: 'The string to parse must be a string',
                name: 'ArgumentError'
            });
        }

        if (!this._typeNameSet.has(typeName)) {
            throw _Error({
                details: {
                    typeName
                },
                message: 'Unsupported typeName',
                name: 'ArgumentError'
            });
        }

        const state = {
                fixedFormat: false,
                index: 0,
                parsed: {},
                readDigits ({
                    length
                }) {
                    const digits = [];

                    while (this.index < this.string.length && digits.length < length) {
                        const character = this.string[this.index];

                        if (character >= '0' && character <= '9') {
                            digits.push(character);
                            this.index += 1;
                        } else {
                            break;
                        }
                    }

                    return digits.join('');
                },
                skipSpaces () {
                    while (this.index < this.string.length && /\s/v.test(this.string[this.index])) {
                        this.index += 1;
                    }
                },
                strict,
                string,
                typeName
            },
            typeDefinition = this._typeDefinitionByName[typeName];

        for (const node of this._getNodes({
            format
        })) {
            switch (node.type) {
                case 'globalModifier':
                    switch (node.modifier) {
                        case 'FX':
                            state.fixedFormat = true;
                            break;
                    }

                    break;
                case 'literal':
                    if (state.strict) {
                        if (state.string.slice(state.index, state.index + node.text.length) === node.text) {
                            state.index += node.text.length;
                        } else {
                            throw _Error({
                                details: {
                                    format,
                                    index: state.index,
                                    string: state.string,
                                    text: node.text,
                                    typeName
                                },
                                message: 'Expected a strict literal while parsing',
                                name: 'ParseError'
                            });
                        }
                    } else if (state.fixedFormat) {
                        state.index += node.text.length;
                    } else {
                        let characterIndex = 0;

                        while (characterIndex < node.text.length && state.index < state.string.length) {
                            if (/^[\da-z]$/iv.test(node.text[characterIndex])) {
                                state.index += 1;
                            } else {
                                state.skipSpaces();

                                if (/^[^\da-z]$/iv.test(state.string[state.index])) {
                                    state.index += 1;
                                }
                            }

                            characterIndex += 1;
                        }
                    }

                    break;
                case 'pattern':
                    for (const capability of node.pattern.requiredCapabilitySet) {
                        if (!typeDefinition.capabilitySet.has(capability)) {
                            throw _Error({
                                details: {
                                    capability,
                                    format,
                                    lexeme: node.lexeme,
                                    string,
                                    typeName
                                },
                                message: 'Format pattern is not valid for this type',
                                name: 'FormatError'
                            });
                        }
                    }

                    try {
                        node.pattern.parse({
                            fixedFormat: node.modifierSet.has('FX'),
                            state
                        });
                    } catch (error) {
                        throw _Error({
                            details: {
                                format,
                                index: state.index,
                                lexeme: node.lexeme,
                                string: state.string,
                                typeName
                            },
                            error,
                            message: 'Error while parsing pattern',
                            name: 'ParseError'
                        });
                    }

                    break;
            }
        }

        if (strict && state.index !== string.length) {
            throw _Error({
                details: {
                    format,
                    index: state.index,
                    string: state.string
                },
                message: 'Expected string to match strict format',
                name: 'ParseError'
            });
        }

        return typeDefinition.construct(state.parsed);
    },
    toString ({
        format,
        value
    }) {
        if (typeof format !== 'string') {
            throw _Error({
                details: {
                    format
                },
                message: 'The format must be a string',
                name: 'ArgumentError'
            });
        }

        const typeDefinition = this._getTypeDefinition({
            value
        });

        if (!typeDefinition) {
            throw _Error({
                details: {
                    value
                },
                message: 'Unsupported value; expected a Temporal instance',
                name: 'ArgumentError'
            });
        }

        if (typeof value.calendarId === 'string' && value.calendarId !== 'iso8601') {
            throw _Error({
                details: {
                    calendarId: value.calendarId
                },
                message: 'Unsupported calendar; only the ISO 8601 calendar is supported',
                name: 'CalendarError'
            });
        }

        {
            const deconstruction = typeDefinition.deconstruct(value),
                strings = [];

            for (const node of this._getNodes({
                format
            })) {
                switch (node.type) {
                    case 'literal':
                        strings.push(node.text);
                        break;
                    case 'pattern':
                        for (const capability of node.pattern.requiredCapabilitySet) {
                            if (!typeDefinition.capabilitySet.has(capability)) {
                                throw _Error({
                                    details: {
                                        capability,
                                        format,
                                        lexeme: node.lexeme,
                                        typeName: typeDefinition.name,
                                        value
                                    },
                                    message: 'Format pattern is not valid for this type',
                                    name: 'FormatError'
                                });
                            }
                        }

                        strings.push(node.pattern.format({
                            deconstruction,
                            fillMode: node.modifierSet.has('FM'),
                            ordinalMode: node.modifierSet.has('TH') ?
                                'upper' :
                                node.modifierSet.has('th') ?
                                    'lower' :
                                    false,
                            spellMode: node.modifierSet.has('SP'),
                            translationMode: node.modifierSet.has('TM')
                        }));

                        break;
                }
            }

            return strings.join('');
        }
    },
    _formatCacheMaximumSize: 128,
    _getNodes ({
        format
    }) {
        let nodes = this._nodesByFormat[format];

        if (!nodes) {
            nodes = Array.from(this._parseFormat({
                format
            }));

            const formats = Object.keys(this._nodesByFormat);

            if (formats.length >= this._formatCacheMaximumSize) {
                delete this._nodesByFormat[formats[0]];
            }

            this._nodesByFormat[format] = nodes;
        }

        return nodes;
    },
    _getTypeDefinition ({
        value
    }) {
        for (const typeDefinition of this._typeDefinitionSet) {
            if (value instanceof typeDefinition.typeConstructor) {
                return typeDefinition;
            }
        }

        return null;
    },
    _init (...args) {
        this._lexemeSet = new Set();
        this._nodesByFormat = {};
        this._patternByLexeme = Object.create(null);
        this._typeDefinitionByName = Object.create(null);
        this._typeNameSet = new Set();

        Reflect.apply(_PropertyChainer._init, this, args);

        if (Object.hasOwn(this, '_patternSet')) {
            for (const pattern of this._patternSet) {
                for (const lexeme of pattern.lexemeSet) {
                    this._patternByLexeme[lexeme] = pattern;
                }
            }
        }

        if (Object.hasOwn(this, '_typeDefinitionSet')) {
            for (const typeDefinition of this._typeDefinitionSet) {
                this._typeDefinitionByName[typeDefinition.name] = typeDefinition;
            }
        }

        _forIn(this._patternByLexeme, (pattern, lexeme) => {
            this._lexemeSet.add(lexeme);
            this._patternSet.add(pattern);
        });

        _forIn(this._typeDefinitionByName, (typeDefinition, name) => {
            this._typeDefinitionSet.add(typeDefinition);
            this._typeNameSet.add(name);
        });

        this._lexer = _Lexer({
            lexicon: Array.from(this._lexemeSet),
            lineEnding: ''
        });

        return this;
    },
    * _parseFormat ({
        format
    }) {
        const buffer = [],
            iterator = this._lexer.lex({
                text: format
            }),
            next = () => {
                if (buffer.length) {
                    return buffer.shift();
                }

                return iterator.next();
            };

        let literals = [],
            nonGlobalPrefixModifierEncountered = false,
            prefixModifierSet = new Set();

        while (true) {
            const iteration = next();

            if (iteration.done) {
                break;
            }

            {
                const lexeme = iteration.value.lexeme,
                    pattern = this._patternByLexeme[lexeme];

                if (pattern) {
                    switch (pattern.type) {
                        case 'escapedDoubleQuote':
                            literals.push('"');
                            nonGlobalPrefixModifierEncountered = true;
                            continue;
                        case 'globalPrefixModifier':
                            if (nonGlobalPrefixModifierEncountered) {
                                break;
                            }

                            yield {
                                modifier: lexeme,
                                type: 'globalModifier'
                            };
                            continue;
                        case 'pattern':
                            if (literals.length) {
                                yield {
                                    text: literals.join(''),
                                    type: 'literal'
                                };

                                literals = [];
                            }

                            {
                                const suffixModifierSet = new Set();

                                while (true) {
                                    const iteration = next();

                                    if (iteration.done) {
                                        break;
                                    }

                                    {
                                        const lexeme = iteration.value.lexeme;

                                        if (this._patternByLexeme[lexeme]?.type === 'suffixModifier') {
                                            suffixModifierSet.add(lexeme);
                                        } else {
                                            buffer.push(iteration);
                                            break;
                                        }
                                    }
                                }

                                yield {
                                    lexeme,
                                    modifierSet: new Set([
                                        ...prefixModifierSet,
                                        ...suffixModifierSet
                                    ]),
                                    pattern,
                                    type: 'pattern'
                                };

                                prefixModifierSet = new Set();
                            }

                            nonGlobalPrefixModifierEncountered = true;
                            continue;
                        case 'prefixModifier':
                            prefixModifierSet.add(lexeme);
                            nonGlobalPrefixModifierEncountered = true;
                            continue;
                        case 'quote': {
                            let unterminated = true;

                            while (unterminated) {
                                const quotedIteration = next();

                                if (quotedIteration.done) {
                                    break;
                                }

                                switch (this._patternByLexeme[quotedIteration.value.lexeme]?.type) {
                                    case 'escapedBackslash':
                                        literals.push('\\');
                                        break;
                                    case 'escapedDoubleQuote':
                                        literals.push('"');
                                        break;
                                    case 'quote':
                                        unterminated = false;
                                        break;
                                    default:
                                        literals.push(quotedIteration.value.lexeme);
                                        break;
                                }
                            }

                            nonGlobalPrefixModifierEncountered = true;
                            continue;
                        }
                    }
                }

                literals.push(lexeme);
                nonGlobalPrefixModifierEncountered = true;
            }
        }

        if (literals.length) {
            yield {
                text: literals.join(''),
                type: 'literal'
            };
        }
    },
    _patternSet: new Set([
        _patternCentury,
        _patternClockHour,
        _patternDayName,
        _patternDayNameAbbreviated,
        _patternDayNameAbbreviatedLowerCase,
        _patternDayNameAbbreviatedUpperCase,
        _patternDayNameLowerCase,
        _patternDayNameUpperCase,
        _patternDayOfIsoWeek,
        _patternDayOfIsoYear,
        _patternDayOfMonth,
        _patternDayOfWeek,
        _patternDayOfYear,
        _patternDoubleQuote,
        _patternEraIndicatorLowerCaseWithoutPeriods,
        _patternEraIndicatorLowerCaseWithPeriods,
        _patternEraIndicatorUpperCaseWithoutPeriods,
        _patternEraIndicatorUpperCaseWithPeriods,
        _patternEscapedBackslash,
        _patternEscapedDoubleQuote,
        _patternFillModeModifier,
        _patternFixedFormatModifier,
        _patternHourOfDay,
        _patternHundredthOfMicrosecond,
        _patternHundredthOfMillisecond,
        _patternHundredthOfSecond,
        _patternIsoYear,
        _patternIsoYearLastDigit,
        _patternIsoYearLastThreeDigits,
        _patternIsoYearLastTwoDigits,
        _patternJulianDate,
        _patternMeridiemIndicatorLowerCaseWithoutPeriods,
        _patternMeridiemIndicatorLowerCaseWithPeriods,
        _patternMeridiemIndicatorUpperCaseWithoutPeriods,
        _patternMeridiemIndicatorUpperCaseWithPeriods,
        _patternMicrosecond,
        _patternMillisecond,
        _patternMinute,
        _patternMonthName,
        _patternMonthNameAbbreviated,
        _patternMonthNameAbbreviatedLowerCase,
        _patternMonthNameAbbreviatedUpperCase,
        _patternMonthNameLowerCase,
        _patternMonthNameUpperCase,
        _patternMonthNumber,
        _patternMonthNumberRomanNumeralsLowerCase,
        _patternMonthNumberRomanNumeralsUpperCase,
        _patternNanosecond,
        _patternOrdinalNumberModifierLowerCase,
        _patternOrdinalNumberModifierUpperCase,
        _patternQuarter,
        _patternSecond,
        _patternSecondsPastMidnight,
        _patternSpellModeModifier,
        _patternTenthOfMicrosecond,
        _patternTenthOfMillisecond,
        _patternTenthOfSecond,
        _patternTimeZoneHour,
        _patternTimeZoneMinute,
        _patternTimeZoneName,
        _patternTimeZoneNameAbbreviatedLowerCase,
        _patternTimeZoneNameAbbreviatedUpperCase,
        _patternTimeZoneNameLowerCase,
        _patternTimeZoneNameUpperCase,
        _patternTimeZoneOffset,
        _patternTranslationModeModifier,
        _patternWeekOfIsoYear,
        _patternWeekOfMonth,
        _patternWeekOfYear,
        _patternYear,
        _patternYearLastDigit,
        _patternYearLastThreeDigits,
        _patternYearLastTwoDigits,
        _patternYearWithComma
    ]),
    _propertyChains: [
        '_patternByLexeme',
        '_typeDefinitionByName'
    ],
    _typeDefinitionSet: new Set([
        _typeDefinitionDuration,
        _typeDefinitionInstant,
        _typeDefinitionPlainDate,
        _typeDefinitionPlainDateTime,
        _typeDefinitionPlainMonthDay,
        _typeDefinitionPlainTime,
        _typeDefinitionPlainYearMonth,
        _typeDefinitionZonedDateTime
    ])
});
