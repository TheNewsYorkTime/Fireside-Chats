<script>
	let { children } = $props();
</script>

<svelte:head>
	<title>FireSide Chat</title>
</svelte:head>
<header>
	<img src="/favicon.png" alt="cat" />
	<h1>FireSide Chat</h1>
	<nav>
		<a href="/">Home</a>
		<a href="chat">Chat</a>
		<a href="about">About</a>
	</nav>
</header>

{@render children()}

<footer>
	<small>Copyright</small>
</footer>

<style>
	header {
		width: 100%;
		display: flex;
		padding: 5px;
		align-items: center;
		border-bottom: 1em solid #05447c;
		background-color: #f7cb03;
	}

	footer {
		width: 100%;
		display: flex;
		padding: 5px;
		justify-content: center;
		background-color: #f7cb03;
	}
</style>
