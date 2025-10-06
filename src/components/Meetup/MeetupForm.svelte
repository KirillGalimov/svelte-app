<script>
  import { createEventDispatcher } from 'svelte';
  import Button from '../UI/Button.svelte';
  import TextInput from '../UI/TextInput.svelte';
  import Modal from '../UI/Modal.svelte';
  import meetupsStore from '../../meetups-store';
  import { isEmpty, isValidEmail } from '../../helpers/validation';

  export let id = null;

  let title = '';
  let subtitle = '';
  let address = '';
  let imageUrl = '';
  let email = '';
  let description = '';

  if (id) {
    const unsubscribe = meetupsStore.subscribe(items => {
      const selectedMeetup = items.find(i => i.id === id);
      title = selectedMeetup.title;
      subtitle = selectedMeetup.subtitle;
      address = selectedMeetup.address;
      imageUrl = selectedMeetup.imageUrl;
      email = selectedMeetup.contactEmail;
      description = selectedMeetup.description;
    });

    unsubscribe();
  }

  const dispatch = createEventDispatcher();

  $: titleValid = !isEmpty(title);
  $: subtitleValid = !isEmpty(subtitle);
  $: addressValid = !isEmpty(address);
  $: imageUrlValid = !isEmpty(imageUrl);
  $: emailValid = isValidEmail(email);
  $: descriptionValid = !isEmpty(description);
  $: formValid =
    titleValid &&
    subtitleValid &&
    addressValid &&
    imageUrlValid &&
    emailValid &&
    descriptionValid;

  function closeForm() {
    dispatch('close');
  }

  async function submitForm() {
    const meetupData = {
      title,
      subtitle,
      description,
      imageUrl,
      contactEmail: email,
      address,
      isFavorite: false,
    };

    if (id) {
      try {
        const response = await fetch(
          `https://svelte-app-api-default-rtdb.europe-west1.firebasedatabase.app/meetups/${id}.json`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(meetupData),
          }
        );
        if (!response.ok) {
          throw new Error('An error occurred, please try again!');
        }
        meetupsStore.updateMeetup(id, meetupData);
        closeForm();
      } catch (err) {
        console.error(err);
      }
    } else {
      try {
        const response = await fetch(
          'https://svelte-app-api-default-rtdb.europe-west1.firebasedatabase.app/meetups.json',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(meetupData),
          }
        );
        if (!response.ok) {
          throw new Error('An error occurred, please try again!');
        }
        const data = await response.json();
        meetupsStore.addMeetup({ ...meetupData, id: data.name });
        closeForm();
      } catch (err) {
        console.error(err);
      }
    }
  }

  async function deleteMeetup() {
    try {
      const response = await fetch(
        `https://svelte-app-api-default-rtdb.europe-west1.firebasedatabase.app/meetups/${id}.json`,
        {
          method: 'DELETE',
        }
      );
      if (!response.ok) {
        throw new Error('An error occurred, please try again!');
      }
      meetupsStore.deleteMeetup(id);
      closeForm();
    } catch (err) {
      console.error(err);
    }
  }
</script>

<Modal title="Edit Meetup Data" on:close>
  <form on:submit|preventDefault={submitForm}>
    <TextInput
      id="title"
      label="Title"
      valid={titleValid}
      validityMessage="Please enter a valid title."
      value={title}
      on:input={event => (title = event.target.value)}
    />
    <TextInput
      id="subtitle"
      label="Subtitle"
      valid={subtitleValid}
      validityMessage="Please enter a valid subtitle."
      value={subtitle}
      on:input={event => (subtitle = event.target.value)}
    />
    <TextInput
      id="address"
      label="Address"
      valid={addressValid}
      validityMessage="Please enter a valid address."
      value={address}
      on:input={event => (address = event.target.value)}
    />
    <TextInput
      id="imageUrl"
      label="Image URL"
      valid={imageUrlValid}
      validityMessage="Please enter a valid image URL."
      value={imageUrl}
      on:input={event => (imageUrl = event.target.value)}
    />
    <TextInput
      type="email"
      id="email"
      label="E-Mail"
      valid={emailValid}
      validityMessage="Please enter a valid email."
      value={email}
      on:input={event => (email = event.target.value)}
    />
    <TextInput
      type="textarea"
      rows="3"
      id="description"
      label="Description"
      valid={descriptionValid}
      validityMessage="Please enter a valid description."
      bind:value={description}
    />
  </form>
  <div slot="footer">
    <Button mode="outline" on:click={closeForm}>Cancel</Button>
    <Button on:click={submitForm} disabled={!formValid}>Save</Button>
    {#if id}
      <Button on:click={deleteMeetup}>Delete</Button>
    {/if}
  </div>
</Modal>

<style>
  form {
    width: 100%;
  }
</style>
