import { error } from '@sveltejs/kit';

export function load({ fetch, params }) {
  const meetupId = params.id;
  return fetch(
    `https://svelte-app-api-default-rtdb.europe-west1.firebasedatabase.app/meetups/${meetupId}.json`
  )
    .then(response => {
      if (!response.ok) {
        throw new Error('fetching meetup failed, please try again later!');
      }
      return response.json();
    })
    .then(data => {
      return { meetup: { ...data, id: meetupId } };
    })
    .catch(err => {
      console.error(err);
      error(500, 'Could not fetch meetup!');
    });
}
