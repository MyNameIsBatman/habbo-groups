<script lang="ts">
    import Container from "components/elements/Container.svelte";
    import { Auth,GetAuthService,Lang } from "core";
    import { navigate } from "svelte-navigator";

    let authenticated: boolean = false;
    let authData: Auth = null;

    GetAuthService().authData.subscribe((value) =>
    {
        authData = value;

        if(value)
        {
            authenticated = true;
        }
        else
        {
            authenticated = false;
        }
    });

    let selectedItemIndex = null;

    const items = [
        {
            name: 'nav.auth.login.title',
            url: '/',
            authenticated: false
        },
        {
            name: 'nav.auth.register.title',
            url: '/register',
            authenticated: false
        },
        {
            name: '%username%',
            authenticated: true,
            children: [
                {
                    name: 'nav.me.home.title',
                    url: '/home'
                },
                {
                    name: 'nav.me.profile.title',
                    url: '/profile'
                },
                {
                    name: 'nav.me.settings.title',
                    url: '/settings'
                }
            ],
        },
        {
            name: 'nav.articles.title',
            children: [
                {
                    name: 'nav.articles.all.title',
                    url: '/article/1'
                },
                {
                    name: 'nav.articles.active_promotions.title',
                    url: '/article/promotions'
                },
                {
                    name: 'nav.articles.promo_reward.title',
                    url: '/article/639'
                },
                {
                    name: 'nav.articles.event_reward.title',
                    url: '/article/12'
                }
            ],
        },
        {
            name: 'nav.community.title',
            children: [
                {
                    name: 'nav.community.title',
                    url: '/community'
                },
                {
                    name: 'nav.community.leaderboards.title',
                    url: '/community/leaderboards',
                    authenticated: true
                }
            ],
        }
    ];

    const getItemName = (name: string) =>
    {
        if(name === '%username%') return authData.user.username;
        else return Lang(name);
    };

    const handleParentClick = (index: number) =>
    {
        if(selectedItemIndex == index) selectedItemIndex = null;
        else selectedItemIndex = index;
    };

    const handleNavigate = (url: string) =>
    {
        selectedItemIndex = null;
        navigate(url);
    };
</script>
<div class="bg-primary text-white shadow overflow-x-auto">
    <Container class="flex">
        {#each items as item, i}
            {#if item.authenticated == null || item.authenticated == authenticated }
                {#if !item.children}
                <div class="transition hover:bg-secondary px-4 py-3 cursor-pointer" on:click={ () => handleNavigate(item.url) }>{ getItemName(item.name)}</div>
                {:else}
                <div class="transition hover:bg-secondary px-4 py-3 cursor-pointer {selectedItemIndex == i && 'bg-secondary'}" on:click={ () => handleParentClick(i) }>{ getItemName(item.name) }</div>
                {/if}
            {/if}
        {/each}
    </Container>
</div>
{#if selectedItemIndex != null}
<!-- svelte-ignore a11y-mouse-events-have-key-events -->
<div class="bg-secondary text-white shadow overflow-x-auto absolute w-full" on:mouseleave={ () => { selectedItemIndex = null } }>
    <Container class="py-1 flex">
        {#each items[selectedItemIndex].children as item}
        <div class="transition px-4 py-1 rounded text-sm cursor-pointer whitespace-nowrap hover:bg-primary" on:click={ () => handleNavigate(item.url) }>{ getItemName(item.name) }</div>
        {/each}
    </Container>
</div>
{/if}