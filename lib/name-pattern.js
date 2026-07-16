import _Error from 'isotropic-error';
import _ItemPattern from './item-pattern.js';
import _make from 'isotropic-make';

export default _make('NamePattern', _ItemPattern, {
    format ({
        deconstruction,
        fillMode
    }) {
        const fullName = this._items[this._getIndex(deconstruction)],
            name = this._case(
                this._abbreviated ?
                    fullName.slice(0, this._abbreviatedWidth) :
                    fullName
            );

        return this._abbreviated || fillMode ?
            name :
            this._padEnd(name, this._width);
    },
    parse ({
        state
    }) {
        if (this._parseOptions) {
            return Reflect.apply(_ItemPattern.prototype.parse, this, [{
                state
            }]);
        }

        state.skipSpaces();

        const remaining = state.string.slice(state.index).toLowerCase();

        let matchedIndex = -1;

        this._items.forEach((name, index) => {
            if (matchedIndex === -1) {
                if (remaining.startsWith(name.toLowerCase())) {
                    matchedIndex = index;
                    state.index += name.length;
                } else if (remaining.startsWith(name.slice(0, this._abbreviatedWidth).toLowerCase())) {
                    matchedIndex = index;
                    state.index += this._abbreviatedWidth;
                }
            }
        });

        if (matchedIndex === -1) {
            throw _Error({
                message: 'Expected a name while parsing',
                name: 'ParseError'
            });
        }

        if (this._parseKey) {
            state.parsed[this._parseKey] = matchedIndex + 1;
        }
    },
    _init (...args) {
        Reflect.apply(_ItemPattern.prototype._init, this, args);

        const [{
            abbreviated = false,
            abbreviatedWidth,
            casing,
            width
        }] = args;

        this._abbreviated = abbreviated;
        this._abbreviatedWidth = abbreviatedWidth;
        this._casing = casing;
        this._width = width;

        return this;
    }
});
