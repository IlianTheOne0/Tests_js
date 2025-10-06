class Shifter
{
	#key;

	constructor(key = null) { this.#key = key; }

	get key() { if (this.#key === null) { throw new Error('Key is not set'); } return this.#key; }
	set key(key) { if (typeof key !== 'number') { throw new Error('Key must be a number'); } this.#key = key; }

	#shift(char, shift = this.#key)
	{
		const charCode = char.charCodeAt(0);
		const shiftedCharCode = charCode + shift;
		return String.fromCharCode(shiftedCharCode);
	}
	
	resetKey() { this.#key = null; }
	
	shift(message)
	{
		if (typeof message !== 'string' || message.length === 0) { throw new Error('Message must be a non-empty string'); }
		return [...message].map(char => this.#shift(char, this.#key)).join('');
	}
	unsift(message)
	{
		if (typeof message !== 'string' || message.length === 0) { throw new Error('Message must be a non-empty string'); }
		return [...message].map(char => this.#shift(char, -this.#key)).join('');
	}
}

module.exports = { Shifter };