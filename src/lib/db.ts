import sqlite3 from 'sqlite3';

function init() {
	const db = new sqlite3.Database('main.db', (err) => {
		if (err) {
			throw err;
		}
	});

	const createUsers =
		'CREATE TABLE IF NOT EXISTS users (pk INTEGER PRIMARY KEY AUTOINCREMENT, user_id UUID UNIQUE, username TEXT, password BINARY(40))';
	const createChats =
		'CREATE TABLE IF NOT EXISTS chats (pk INTEGER PRIMARY KEY AUTOINCREMENT, chat_id UUID UNIQUE, chat_name TEXT, chat_description TEXT)';
	const createChatMembers =
		'CREATE TABLE IF NOT EXISTS chat_members (pk INTEGER PRIMARY KEY AUTOINCREMENT, chat_id UUID UNIQUE, user_id UUID UNIQUE, owner BOOLEAN, admin BOOLEAN)';
	db.exec(`${createUsers}; ${createChats}; ${createChatMembers}`);


	return db
}

export const db = { init };
