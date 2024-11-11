<svelte:head>
    <title>FireSide Chat</title>
</svelte:head>

<script>
    let { children } = $props();
</script>

<header>
    <img src="./favicon.png" alt="cat">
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
    :global(*) {
        font-family:"Helvetica";
        padding: 0;
        margin: 0;
        box-sizing: border-box;
    }
    :global(html) {
        background-color: #F0A53A;
    }
    :global(body) {
        margin: 0 1em;
    }
    header {
        width: 100%;
        display: flex;
        padding: 5px;
        align-items: center;
        border-bottom: 1em solid black;
        background-color: 	#F7CB03;
    }

    footer {
        width: 100%;
        display: flex;
        padding: 5px;
        justify-content: center;
        background-color: 	#F7CB03;
    }
</style>

