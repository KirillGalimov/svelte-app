import { writable } from 'svelte/store';

let meetups = writable([]);

const meetupsStore = {
  subscribe: meetups.subscribe,
  setMeetups: meetupsData => {
    meetups.set(meetupsData);
  },
  addMeetup: newMeetup => {
    meetups.update(items => [newMeetup, ...items]);
  },
  updateMeetup: (id, meetupData) => {
    meetups.update(items =>
      items.map(i => {
        if (i.id === id) {
          return { ...i, ...meetupData };
        }
        return i;
      })
    );
  },
  deleteMeetup: id => {
    meetups.update(items => items.filter(i => i.id !== id));
  },
  toggleFavorite: id => {
    meetups.update(items => {
      return items.map(i => {
        if (i.id === id) {
          return { ...i, isFavorite: !i.isFavorite };
        }
        return i;
      });
    });
  },
};

export default meetupsStore;
