const ChiperManager = require('./cipher.js');

describe
(
	"ChiperManager Tests",
	() =>
	{
		let manager;

		beforeEach(() => { manager = new ChiperManager(); manager.clearMessages(); });

		const cases =
		[
			{ text: "Hello World!", key: 1 },
			{ text: "JavaScript is so illogical!", key: 3 },
			{ text: "C++ and C# are the best!", key: 13 }
		]

		test
		(
			"Add 3 messages, encode (key = 3), decode and check if they are the same",
			() =>
			{
				expect(manager.addMessage(cases[0].text)).toBe(true);
				expect(manager.addMessage(cases[1].text)).toBe(true);
				expect(manager.addMessage(cases[2].text)).toBe(true);

				expect(manager.messages).toEqual
				(
					[
					"Hello World!",
					"JavaScript is so illogical!",
					"C++ and C# are the best!"
					]
				);

				expect(manager.encodeAll(3)).toBe(true);
				console.log("Encoded (key = 3):", manager.messages);

				expect(manager.messages).toEqual
				(
					[
						"Khoor#Zruog$",
						"MdydVfulsw#lv#vr#loorjlfdo$",
						"F..#dqg#F&#duh#wkh#ehvw$"
					]
				);

				expect(manager.decodeAll(3)).toBe(true);
				console.log("Decoded (key = 3):", manager.messages);

				expect(manager.messages).toEqual
				(
					[
						"Hello World!",
						"JavaScript is so illogical!",
						"C++ and C# are the best!"
					]
				);
			}
		);
		
		test
		(
			"Encrypt messages with different keys and verify that decryption restores the original",
			() =>
			{
				for (const { text, key } of cases)
				{
					manager.clearMessages();

					expect(manager.addMessage(text)).toBe(true);
					expect(manager.messages).toEqual([text]);

					expect(manager.encodeAll(key)).toBe(true);
					console.log(`Encoded (key = ${key}):`, manager.messages[0]);
					expect(manager.messages[0]).not.toEqual(text);

					expect(manager.decodeAll(key)).toBe(true);
					console.log(`Decoded back (key = ${key}):`, manager.messages[0]);
					expect(manager.messages[0]).toEqual(text);
				};
			}
		);
	}
)