//import type { Handle } from '@sveltejs/kit';

import { db } from '$lib/db';

const database = db.init();

export default database;