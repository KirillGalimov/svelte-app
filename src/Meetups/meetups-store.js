import { writable } from 'svelte/store';

let meetups = writable([
  {
    id: 'm1',
    title: 'Coding Bootcamp',
    subtitle: 'Learn to code in 2 hours',
    description:
      'In this meetup, we will have some experts that teach you how to code!',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Caffe_Nero_coffee_bar%2C_High_St%2C_Sutton%2C_Surrey%2C_Greater_London.JPG/800px-Caffe_Nero_coffee_bar%2C_High_St%2C_Sutton%2C_Surrey%2C_Greater_London.JPG',
    address: '27th Nerd Road, 32523 New York',
    contactEmail: 'code@test.com',
    isFavorite: false,
  },
  {
    id: 'm2',
    title: 'Swim Together',
    subtitle: "Let's go for some swimming",
    description: 'We will simply swim some rounds!',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Olympic_swimming_pool_%28Tbilisi%29.jpg/800px-Olympic_swimming_pool_%28Tbilisi%29.jpg',
    address: '27th Nerd Road, 32523 New York',
    contactEmail: 'swim@test.com',
    isFavorite: false,
  },
]);

const meetupsStore = {
  subscribe: meetups.subscribe,
  addMeetup: meetupData => {
    const newMeetup = {
      ...meetupData,
      id: Math.random().toString(),
    };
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
