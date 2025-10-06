<script>
  import { onMount } from 'svelte';

  import MeetupForm from './Meetups/MeetupForm.svelte';
  import MeetupGrid from './Meetups/MeetupGrid.svelte';
  import Header from './UI/Header.svelte';
  import meetupsStore from './Meetups/meetups-store';
  import MeetupDetail from './Meetups/MeetupDetail.svelte';
  import LoadingSpinner from './UI/LoadingSpinner.svelte';
  import Error from './UI/Error.svelte';

  let formOpen = false;
  let editId = null;
  let page = 'overview';
  let pageData = {};
  let isLoading = true;
  let error = null;

  onMount(async () => {
    try {
      const response = await fetch(
        'https://svelte-app-api-default-rtdb.europe-west1.firebasedatabase.app/meetups.json'
      );
      if (!response.ok) {
        throw new Error('fetching meetups failed, please try again later!');
      }
      const data = await response.json();
      const meetups = [];
      for (const key in data) {
        meetups.push({ ...data[key], id: key });
      }
      meetupsStore.setMeetups(meetups.reverse());
    } catch (err) {
      error = err.message;
      console.error(err);
    }

    isLoading = false;
  });

  function openMeetupForm(event) {
    formOpen = true;
    editId = event.detail;
  }

  function closeMeetupForm() {
    formOpen = false;
    editId = null;
  }

  function showDetails(event) {
    page = 'details';
    pageData.id = event.detail;
  }

  function closeDetails() {
    page = 'overview';
    pageData = {};
  }

  function resetError() {
    error = null;
  }
</script>

{#if error}
  <Error message={error} on:close={resetError} />
{/if}

<Header />
<main>
  {#if page === 'overview'}
    {#if formOpen}
      <MeetupForm id={editId} on:close={closeMeetupForm} />
    {/if}
    {#if isLoading}
      <LoadingSpinner />
    {:else}
      <MeetupGrid
        meetups={$meetupsStore}
        on:showdetails={showDetails}
        on:add={openMeetupForm}
        on:edit={openMeetupForm}
      />
    {/if}
  {:else}
    <MeetupDetail id={pageData.id} on:close={closeDetails} />
  {/if}
</main>

<style>
  main {
    margin-top: 5rem;
  }
</style>
