import _TimeZonePattern from '../time-zone-pattern.js';

export default _TimeZonePattern({
    abbreviated: true,
    casing: 'upper',
    lexemeSet: new Set([
        'TZ'
    ])
});
