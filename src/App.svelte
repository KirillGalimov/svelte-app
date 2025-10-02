<script>
  import MeetupForm from './Meetups/MeetupForm.svelte';
  import MeetupGrid from './Meetups/MeetupGrid.svelte';
  import Header from './UI/Header.svelte';
  import meetupsStore from './Meetups/meetups-store';
  import MeetupDetail from './Meetups/MeetupDetail.svelte';

  let formOpen = false;
  let editId = null;
  let page = 'overview';
  let pageData = {};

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
</script>

<Header />
<main>
  {#if page === 'overview'}
    {#if formOpen}
      <MeetupForm id={editId} on:close={closeMeetupForm} />
    {/if}
    <MeetupGrid
      meetups={$meetupsStore}
      on:showdetails={showDetails}
      on:add={openMeetupForm}
      on:edit={openMeetupForm}
    />
  {:else}
    <MeetupDetail id={pageData.id} on:close={closeDetails} />
  {/if}
</main>

<style>
  main {
    margin-top: 5rem;
  }
</style>
