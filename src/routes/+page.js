import { error } from '@sveltejs/kit';

export function load({ fetch }) {
  return fetch(
    'https://svelte-app-api-default-rtdb.europe-west1.firebasedatabase.app/meetups.json'
  )
    .then(response => {
      if (!response.ok) {
        throw new Error('fetching meetups failed, please try again later!');
      }
      return response.json();
    })
    .then(data => {
      const meetups = [];
      for (const key in data) {
        meetups.push({ ...data[key], id: key });
      }
      return { fetchedMeetups: meetups.reverse() };
    })
    .catch(err => {
      console.error(err);
      throw error(500, 'Could not fetch meetups!');
    });
}
