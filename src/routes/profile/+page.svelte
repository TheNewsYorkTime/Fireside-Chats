<script lang="ts">
	import type { PageServerData } from '../$types';
    import type { User } from '$lib/types';

	let { data }: { data: PageServerData } = $props();

	const users: User[] = data!.users;
</script>

<div>
	{#if users.length > 0}
		{#each users as user}
			<div>
				<span>{user.username}</span>
                <span>{user.user_id}</span>
			</div>
		{/each}
	{/if}
</div>
