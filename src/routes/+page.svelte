<script>
  import { onDestroy, onMount } from 'svelte';
  import { scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import Button from '../components/UI/Button.svelte';
  import LoadingSpinner from '../components/UI/LoadingSpinner.svelte';
  import MeetupFilter from '../components/Meetup/MeetupFilter.svelte';
  import MeetupItem from '../components/Meetup/MeetupItem.svelte';
  import MeetupForm from '../components/Meetup/MeetupForm.svelte';
  import meetupsStore from '../meetups-store';

  export let data;
  let { fetchedMeetups } = data;

  let meetups = [];
  let formOpen = false;
  let editId = null;
  let isLoading = true;
  let favsOnly = false;
  let unsubscribe;

  $: filteredMeetups = favsOnly ? meetups.filter(i => i.isFavorite) : meetups;

  onMount(async () => {
    unsubscribe = meetupsStore.subscribe(items => {
      meetups = items;
    });
    meetupsStore.setMeetups(fetchedMeetups);
    isLoading = false;
  });

  onDestroy(() => {
    if (unsubscribe) {
      unsubscribe();
    }
  });

  function openMeetupForm(event) {
    formOpen = true;
    editId = event?.detail;
  }

  function closeMeetupForm() {
    formOpen = false;
    editId = null;
  }

  function setFilter(event) {
    favsOnly = event.detail === 'favorites';
  }
</script>

<svelte:head>
  <title>All Meetups</title>
</svelte:head>

{#if formOpen}
  <MeetupForm id={editId} on:close={closeMeetupForm} />
{/if}
{#if isLoading}
  <LoadingSpinner />
{:else}
  <section id="meetup-controls">
    <Button on:click={() => openMeetupForm()}>New Meetup</Button>
    <MeetupFilter on:filter={setFilter} />
  </section>
  {#if filteredMeetups.length === 0}
    <p id="no-meetups">No meetups found, you can start adding some.</p>
  {/if}
  <section id="meetups">
    {#each filteredMeetups as meetup (meetup.id)}
      <div transition:scale animate:flip={{ duration: 300 }}>
        <MeetupItem
          id={meetup.id}
          title={meetup.title}
          subtitle={meetup.subtitle}
          imageUrl={meetup.imageUrl}
          description={meetup.description}
          address={meetup.address}
          isFavorite={meetup.isFavorite}
          on:edit={openMeetupForm}
        />
      </div>
    {/each}
  </section>
{/if}

<style>
  #meetup-controls {
    margin: 1rem;
    display: flex;
    justify-content: space-between;
  }

  #meetups {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: 1rem;
  }

  #no-meetups {
    margin: 1rem;
  }

  @media (min-width: 768px) {
    #meetups {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
