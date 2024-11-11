<script>
    import ChatList from '$lib/ChatList.svelte';

    let { children } = $props()
</script>

<div>
    
    <ChatList />
    
    {@render children()}
</div>

<style>
    * {
        background-color: white;
    }
    div {
        display: flex;
    }
</style>