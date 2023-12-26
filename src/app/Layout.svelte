<script lang="ts">
    import Button from "components/elements/Button.svelte";
    import Container from "components/elements/Container.svelte";
    import GroupImage from "components/elements/GroupImage.svelte";
    import Input from "components/elements/Input.svelte";
    import Footer from "components/static/Footer.svelte";
    import Header from "components/static/Header.svelte";
    import { GetServerService, Group, User } from "core";
    import { onMount } from "svelte";

    let username: string = '';
    let newBadword: string = '';
    let newSafeword: string = '';
    let userNotFound: boolean = false;
    let isSearching: boolean = false;

    let user: User = null;
    let groups: Group[] = [];

    let badwords: string[] = [];
    let safewords: string[] = [];

    let suspiciousCount: number = 0;

    onMount(() =>
    {
        const urlParams = new URLSearchParams(window.location.search);

        const urlBadwords = urlParams.get('badwords');

        if(urlBadwords) urlBadwords.split('|').forEach((word) => {
          newBadword = word;
          addBadword(false);
        });

        const urlSafewords = urlParams.get('safewords');

        if(urlSafewords) urlSafewords.split('|').forEach((word) => {
          newSafeword = word;
          addSafeword(false);
        });

        const urlUsername = urlParams.get('username');

        if(urlUsername)
        {
            username = urlUsername;
            search();
        }
    });

    const updateUrl = () =>
    {
        window.history.replaceState('', '', '/?badwords=' + badwords.join('|') + '&safewords=' + safewords.join("|") + '&username=' + username);
    };

    const addBadword = (update: boolean) =>
    {
        newBadword = newBadword.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

        if (!newBadword.length) return;
        
        if(badwords.includes(newBadword)) return;

        const indexToRemove = safewords.indexOf(newBadword);

        if(indexToRemove > -1)
        {
            safewords.splice(indexToRemove, 1);
            safewords = [...safewords];
        }

        badwords.push(newBadword);
        badwords = [...badwords];
        
        newBadword = '';

        if (update)
        {
          checkGroups();
          updateUrl();
        }
    }

    const removeBadword = (index) =>
    {
        badwords.splice(index, 1);
        badwords = [...badwords];

        checkGroups();
        updateUrl();
    };

    const addSafeword = (update: boolean) =>
    {
        newSafeword = newSafeword.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

        if (!newSafeword.length) return;

        if(safewords.includes(newSafeword)) return;

        const indexToRemove = badwords.indexOf(newSafeword);

        if(indexToRemove > -1)
        {
            badwords.splice(indexToRemove, 1);
            badwords = [...badwords];
        }

        safewords.push(newSafeword);
        safewords = [...safewords];
        
        newSafeword = '';

        if (update)
        {
          checkGroups();
          updateUrl();
        }
    }

    const removeSafeword = (index) =>
    {
        safewords.splice(index, 1);
        safewords = [...safewords];

        checkGroups();
        updateUrl();
    };

    const search = () =>
    {
        if(username.length === 0) return;

        groups = [];
        userNotFound = false;
        isSearching = true;
        suspiciousCount = 0;
        
        GetServerService().getUserByName(username, (response) =>
        {
            user = response;
            
            if(user.id ===  undefined)
            {
                userNotFound = true;
                isSearching = false;
                return;
            }

            GetServerService().getGroupsByUID(user.id, (response) =>
            {
                groups = response;
                isSearching = false;

                checkGroups();
            });
        });
    };

    const checkGroups = () =>
    {
      suspiciousCount = 0;

        for(const group of groups)
        {
            group.isSafe = false;
            group.isSuspicious = false;
            
            let jumpLoop = false;

            const name = group.name.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
            const description = group.description.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

            for(const safeword of safewords)
            {
                if(name.includes(safeword) || description.includes(safeword))
                {
                    group.isSafe = true;
                    jumpLoop = true;
                }
            }                    

            if(jumpLoop) continue;

            for(const badword of badwords)
            {
                if(name.includes(badword) || description.includes(badword))
                {
                    group.isSuspicious = true;
                    jumpLoop = true;
                    suspiciousCount++;
                }
            }

            if(jumpLoop) continue;
        }

        groups = [...groups.sort((a, b) =>
        {
            if(a.isSuspicious) return -1;

            if(b.isSuspicious) return 1;

            if(a.isSafe) return 1;

            if(b.isSafe) return -1;
        })];
    };

    $: if (username) updateUrl();
</script>
<div class="min-h-full w-full flex flex-col gap-5 md:gap-10 bg-gray-steel">
    <Header />
    <div class="h-full w-full">
        <Container class="flex flex-col gap-5">
            <Input type="text" placeholder="Nome de Usuário" icon="fas fa-user" class="rounded" bind:value={ username } />
            <div class="flex flex-col">
                <div class="font-bold">Palavras Suspeitas</div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <div class="flex">
                        <Input type="text" placeholder="Nova Palavra" class="rounded-l w-full" bind:value={ newBadword } />
                        <Button class="rounded-r flex-shrink" size="sm" disabled={ isSearching }  on:click={ () => addBadword(true) }>
                            <i class="fas fa-plus" />
                        </Button>
                    </div>
                    {#each badwords as badword, i}
                    <div class="flex">
                        <div class="bg-gray-200 w-full text-sm rounded-l py-2 text-center flex items-center justify-center">{ badword }</div>
                        <Button class="rounded-r flex-shrink" size="sm" disabled={ isSearching }  on:click={ () => removeBadword(i) }>
                            <i class="fas fa-times" />
                        </Button>
                    </div>
                    {/each}
                </div>
            </div>
            <div class="flex flex-col">
                <div class="font-bold">Palavras Permitidas</div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <div class="flex">
                        <Input type="text" placeholder="Nova Palavra" class="rounded-l w-full" bind:value={ newSafeword } />
                        <Button class="rounded-r flex-shrink" size="sm" disabled={ isSearching } on:click={ () => addSafeword(true) }>
                            <i class="fas fa-plus" />
                        </Button>
                    </div>
                    {#each safewords as safeword, i}
                    <div class="flex">
                        <div class="bg-gray-200 w-full text-sm rounded-l py-2 text-center flex items-center justify-center">{ safeword }</div>
                        <Button class="rounded-r flex-shrink" disabled={ isSearching }  size="sm" on:click={ () => removeSafeword(i) }>
                            <i class="fas fa-times" />
                        </Button>
                    </div>
                    {/each}
                </div>
            </div>
            <Button text="Pesquisar Grupos" disabled={ isSearching }  on:click={ search } class="rounded" />
            <hr>
            <div class="flex justify-between">
              <div class="font-bold">Resultado da Pesquisa:</div>
              {#if suspiciousCount}
              <div class="bg-red-600 px-2 py-1 rounded-md text-white">{ suspiciousCount } { suspiciousCount == 1 ? 'grupo suspeito' : 'grupos suspeitos' }</div>
              {/if}
            </div>
            {#if userNotFound}
            <div class="bg-red-700 rounded p-3 text-white text-center">Usuário(a) não encontrado(a)!</div>
            {/if}
            {#if user != null}
            <!--<div class="flex gap-5">
                <AvatarImage username={user.username} width={ 128 } height={ 210 } params="size=l&direction=3&head_direction=3" />
                <AvatarImage username={user.username} width={ 128 } height={ 210 } params="size=l&direction=7&head_direction=7" />
            </div>-->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                {#each groups as group}
                <div class="p-2 rounded shadow bg-gray-200 flex items-center gap-2" class:bg-red-600={ group.isSuspicious } class:bg-green-600={ group.isSafe }>
                    <div>
                        <GroupImage size={ 39 } badgeCode={ group.badgeCode } />
                    </div>
                    <div>
                        <div class="font-bold">{ group.name }</div>
                        {#if group.description.length}
                        <div>{ group.description }</div>
                        {:else}
                        <i>Grupo sem descrição.</i>
                        {/if}
                    </div>
                </div>
                {/each}
            </div>
            {/if}
        </Container>
    </div>
    <Footer />
</div>
<style global lang="postcss">
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
</style>
