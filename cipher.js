const { Shifter } = require('./shifter.js');

class Chiper
{
	#messages = null;
	#shifter = null;

	constructor()
	{
		if (Chiper.instance) { return Chiper.instance; }
		Chiper.instance = this;

		this.#messages = [];
		this.#shifter = new Shifter();
	}

	get messages() { return this.#messages; }
	
	clearMessages() { this.#messages.length = 0; }
	addMessage(message)
	{
		if (typeof message !== 'string' || message.length === 0) { throw new Error('Message must be a non-empty string'); }
		this.#messages.push(message);
		return true;
	}

	encodeAll(key)
	{
		this.#shifter.key = key;
		this.#messages = this.#messages.map(msg => this.#shifter.shift(msg));
		this.#shifter.resetKey();
		return true;
	}
	decodeAll(key)
	{
		this.#shifter.key = key;
		this.#messages = this.#messages.map(msg => this.#shifter.unsift(msg));
		this.#shifter.resetKey();
		return true;
	}
}

class ChiperManager
{
	constructor()
	{
		this.chiper = new Chiper();
	}

	clearMessages() { return this.chiper.clearMessages(); }
	addMessage(message) { return this.chiper.addMessage(message); }

	encodeAll(key) { return this.chiper.encodeAll(key); }
	decodeAll(key) { return this.chiper.decodeAll(key); }

	get messages() { return this.chiper.messages; }
}

module.exports = ChiperManager;