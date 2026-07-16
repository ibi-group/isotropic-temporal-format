import _TimeZonePattern from '../time-zone-pattern.js';

export default _TimeZonePattern({
    abbreviated: true,
    casing: 'lower',
    lexemeSet: new Set([
        'tz'
    ])
});
