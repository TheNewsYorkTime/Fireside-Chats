import type { PageServerLoad } from './$types';
import type { User } from '$lib/types';
import database from '../../hooks.server';

export const load: PageServerLoad = async () => {
	const loadDataPromise = new Promise<User[]>((resolve, reject) => {
		const query = 'SELECT * FROM users';
		database.all<User>(query, (err: Error | null, rows: User[]) => {
			if (err) {
				reject(err);
				return;
			}
			resolve(rows);
		});
	});
	const rows = await loadDataPromise;
	return {
		users: rows
	};
};
