export interface User {
	id: number;
	user_id: UUID;
	username: string;
	password: Argon2;
}
