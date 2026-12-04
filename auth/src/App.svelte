<script>
  import toast, { Toaster } from "svelte-french-toast";


  let username = $state("");
  let password = $state("");
  let loggedIn = $state(false);


  async function send(path, method = "GET", body) {
    const res = await fetch("/auth/" + path, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const result = await res.json();
    if (res.ok) {
      if (path === "login") loggedIn = true;
      if (path === "logout") loggedIn = false;
      toast.success(
        result.message || result.data || `Welcome ${result.username}`,
      );
    } else {
      toast.error(result.message);
    }
  }

</script>


<Toaster />


{#if loggedIn}
  <button onclick={() => send("dashboard")}>Dashboard</button>
  <button onclick={() => send("logout", "POST")}>Log out</button>
{:else}
  <input bind:value={username} placeholder="Username" />
  <input bind:value={password} type="password" placeholder="Password" />
  <button onclick={() => send("login", "POST", { username, password })}>
    Log in
  </button>
{/if}
