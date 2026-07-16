import _make from 'isotropic-make';

export default _make('TypeDefinition', {
    get capabilitySet () {
        return this._capabilitySet;
    },
    construct (...args) {
        return this._construct(...args);
    },
    deconstruct (...args) {
        return this._deconstruct(...args);
    },
    get name () {
        return this._name;
    },
    get typeConstructor () {
        return this._typeConstructor;
    },
    _init ({
        capabilitySet,
        construct,
        deconstruct,
        name,
        typeConstructor
    }) {
        this._capabilitySet = capabilitySet;
        this._construct = construct;
        this._deconstruct = deconstruct;
        this._name = name;
        this._typeConstructor = typeConstructor;

        return this;
    },
    _normalizeYear ({
        era,
        year = 0,
        yearDigits
    }) {
        if (typeof yearDigits !== 'undefined' && yearDigits < 4) {
            year += Math.round((2020 - year) / 100) * 100;
        }

        if (era === 'bc') {
            return 1 - year;
        }

        return year;
    }
});
