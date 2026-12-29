/* Window Seat portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* This is the only file you need to edit. Keep the quotes and commas where they are.
   Noor Halvorsen is made up. The photographs are by eleven real photographers, credited here and in PHOTOS.md. */
window.PORTFOLIO = {
  name: 'Noor Halvorsen',                             /* It goes on the first station sign */
  intro: 'I photograph places you mostly see from a train.',
  start: 'Find your seat',

  /* The stops, in order. Each one is a series of photos with its own station sign.
     time    'dawn', 'morning', 'afternoon', 'evening' or 'night'. It sets the sun and the lamps in the carriage.
     colour  the band on the sign and the ticket.
     focus   optional, for a photo: the part to keep in the window, like '50% 80%'. */
  stops: [
    { name: 'Low Water', time: 'dawn', colour: '#2C6E9B', text: 'Three beaches, all of them on the way out.', photos: [
      { file: 'photos/walk.jpg', title: 'Nobody else got off', alt: 'Two people walking on a wide, bright beach', credit: 'Seth Doyle' },
      { file: 'photos/bank.jpg', title: 'It loses a metre a year', alt: 'A crumbling brown bank above a grey sea', credit: 'Robert Bye' },
      { file: 'photos/stacks.jpg', title: 'Two of them, still talking', alt: 'Black rock stacks standing in white surf', credit: 'Annie Spratt' }
    ] },
    { name: 'The Passes', time: 'morning', colour: '#3E7A4C', text: 'High, cold and very quiet.', photos: [
      { file: 'photos/jetty.jpg', title: 'Colder than it looks', alt: 'A wooden jetty reaching into a still mountain lake', credit: 'Ales Krivec' },
      { file: 'photos/canoe.jpg', title: 'Ours was the red one', alt: 'A red canoe upside down on a floating dock', credit: 'Faye Cornish' },
      { file: 'photos/road.jpg', title: 'The driver slowed down for us', alt: 'A narrow road winding under green cliffs', credit: 'Andrew Ridley' }
    ] },
    { name: 'The Dry Side', time: 'afternoon', colour: '#B9572B', text: 'Four days without a cloud, then one.', photos: [
      { file: 'photos/sand.jpg', title: 'Nine hours of this', alt: 'Orange desert under a hard blue sky', credit: 'Julien Lavall\u00e9e' },
      { file: 'photos/canyon.jpg', title: 'Four o\u2019clock', alt: 'Red cliffs glowing in low sun', credit: 'Philippe Wuyts' },
      { file: 'photos/cloud.jpg', title: 'It rained on one hill', alt: 'A strip of sunlight across bare brown mountains', credit: 'Vikas Anand Dev' }
    ] },
    { name: 'Lights On', time: 'evening', colour: '#7A3E78', text: 'The part where everyone puts their phone away.', photos: [
      { file: 'photos/yard.jpg', title: 'Changing trains', alt: 'Rows of goods trains at sunset', credit: 'Dmitrii Vaccinium' },
      { file: 'photos/canal.jpg', title: 'Last stop', alt: 'Lit warehouses along a dark blue canal', credit: 'Claudio Testa', time: 'night' }
    ] }
  ],

  about: {
    title: 'This is my stop',
    text: ['I take pictures for magazines, railways and one very patient walking club. I travel light: one camera, one lens, one jumper.', 'If you have a place in mind, tell me how long it takes to get there. The longer the better.'],
    email: 'noor@example.com',
    links: [{ name: 'Instagram', url: 'https://example.com' }]
  },

  /* A small "Design by Daniel Obeng" link at the bottom. Change true to false to remove it. */
  credit: true
};
