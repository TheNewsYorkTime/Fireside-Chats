import type { Handle } from '@sveltejs/kit';
import sqlite3 from 'sqlite3';

export const handle: Handle = async ({ event, resolve }) => {
	if (!event.locals.db) {
		const db = new sqlite3.Database('main.db', (err) => {
			if (err) {
				throw err;
			}
		});

		event.locals.db = db;

		const query =
			'CREATE TABLE IF NOT EXISTS users (pk INTEGER PRIMARY KEY AUTOINCREMENT, user_id UUID UNIQUE, username TEXT, password BINARY(40))';
		db.run(query, (err) => {
			if (err) throw err;
		});
	}
	const response = await resolve(event);
	return response;
};
