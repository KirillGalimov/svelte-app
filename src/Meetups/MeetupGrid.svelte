<script>
  import { createEventDispatcher } from 'svelte';
  import { scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import Button from '../UI/Button.svelte';
  import MeetupFilter from './MeetupFilter.svelte';
  import MeetupItem from './MeetupItem.svelte';

  export let meetups;

  let favsOnly = false;

  $: filteredMeetups = favsOnly ? meetups.filter(i => i.isFavorite) : meetups;

  const dispatch = createEventDispatcher();

  function setFilter(event) {
    favsOnly = event.detail === 'favorites';
  }
</script>

<section id="meetup-controls">
  <Button on:click={() => dispatch('add')}>New Meetup</Button>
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
        email={meetup.email}
        isFavorite={meetup.isFavorite}
        on:showdetails
        on:edit
      />
    </div>
  {/each}
</section>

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
