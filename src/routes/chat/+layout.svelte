<script>
	import ChatList from '$lib/ChatList.svelte';
	import '$lib/index.ts';
	let { children } = $props();
</script>

<nav>
	<ul>
		<li>profile</li>
		<li>block</li>
		<li>more</li>
	</ul>
</nav>
<div>
	<ChatList />

	{@render children()}
</div>

<style lang="scss">
	* {
		background-color: white;
	}
	nav {
		display: flex;
		justify-content: center;
		align-items: center;
		ul {
			display: flex;
			flex-direction: row;
			padding: 0;

			li {
				list-style-type: none;
				padding: 0 2em;
			}
		}
	}
	div {
		display: flex;
	}
</style>
