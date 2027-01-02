# Window Seat: a 3D portfolio for travel and documentary photographers

**[Try it live](https://blvckmen.github.io/window-portfolio/)**, on a phone or a computer.

A free portfolio website set in an old railway carriage. Your photographs go past outside the window as people scroll. Each series is a stop, with its own station sign, and the day outside runs from dawn to dark.

![A wood-panelled train carriage with a red canoe on a mountain lake outside the window](images/preview.jpg)

![The same carriage at night, with its lamps reflected in the glass over a lit canal](images/preview-night.jpg)

![A station sign reading Noor Halvorsen seen through the train window](images/preview-sign.jpg)

- **Your photos light the room.** A bright beach fills the carriage with cool light. A sunset turns the wood orange. It happens by itself, with any photo.
- **Reflections after dark.** When the lamps come on, you can see them behind you in the glass.
- **Station signs and tickets** made from your own words and colours.
- **Whole pictures, too.** The window crops a little, so one click shows the full photo. They are all laid out uncropped below the journey as well.
- **A line map** that shows where you are and takes you to any stop.
- **One file to edit.** Your stops, photos and words are listed in `content.js`. You don't need to know any 3D.
- **Everyone can use it.** It works on phones and with a keyboard, and respects reduced motion. People without 3D get every photo on an ordinary page.
- **No build step, no tracking**, and nothing loaded from other sites.

Noor Halvorsen, the photographer in the example, is made up. The photographs are real, free to use, and credited in [PHOTOS.md](PHOTOS.md).

## Make it yours

1. Click **Use this template** on GitHub, or download the ZIP.
2. Put your photos in the `photos` folder. About 1,800 pixels wide is plenty.
3. Open `content.js` in any text editor and change the words. It has notes beside each part.
4. Change the marked lines at the top of `index.html`. Search engines and shared links read those. One of them is the picture people see when your link is shared: put your own address there, and your own picture in `images/preview.jpg`.
5. Delete the example photos and `PHOTOS.md`.

**If something's wrong,** a yellow box tells you what: a picture that can't be found, a misspelt word, or a name left over from the example. Only you see it, on your own computer. With Node installed, `node check.js` gives the same list.

### Or let an AI assistant do it

Open the project in any AI assistant that can edit files, and paste this. It has its own guide in `AGENTS.md`.

```
Read AGENTS.md in this project, then help me make this portfolio mine.
Ask me for what you need, a few questions at a time. Use only what I tell you: don't invent clients, numbers, quotes or awards.
When you've finished, run the checker and tell me what's still sample text.
```

## Add a stop

```js
{ name: 'North Quay', time: 'evening', colour: '#7A3E78', text: 'One line about it.', photos: [
  { file: 'photos/quay.jpg', title: 'Low tide', alt: 'Boats resting on mud' },
  { file: 'photos/net.jpg', title: 'Mending', alt: 'Hands mending a green net', focus: '30% 60%' }
] },
```

| Part | What it does |
| --- | --- |
| `time` | `dawn`, `morning`, `afternoon`, `evening` or `night`. Sets the sun and the lamps. One photo can have its own `time` too |
| `colour` | The band on the station sign and the ticket |
| `alt` | A short description for people who can't see the photo |
| `focus` | Which part of the photo to keep in the window: across, then down |
| `credit` | Someone else's name, if the photo isn't yours |

Wide photos fit the window best. Tall ones work, but the window shows only the middle until someone clicks.

## See it on your computer

Browsers don't let 3D scenes use pictures straight from a folder, so opening `index.html` directly shows the ordinary page. To see the carriage, open a terminal in the folder and run:

```
python -m http.server
```

Then go to `http://localhost:8000`.

## Put it online for free

On GitHub, open **Settings**, then **Pages**, choose the `main` branch and save. Your site appears at `https://your-name.github.io/window-portfolio` after a minute or two. Netlify, Vercel and Cloudflare Pages work too: there is nothing to build.

## How the light works

The carriage was modelled in 3D and pictured once for each light in it: three parts of the window, five positions of the sun, and the lamps. Those pictures are in the `carriage` folder. The page adds them back together, and tints the window light with the colours of whatever is outside at that moment.

## The files

| File | What it does |
| --- | --- |
| `content.js` | Your words, stops and photos |
| `check.js` | Finds mistakes in `content.js` while you're editing |
| `AGENTS.md` | A guide for AI assistants |
| `photos/` | Your photos |
| `carriage/` | The room, one picture for each light |
| `carriage.js` | Mixes the light and moves the view outside |
| `journey.js` | Scrolling, the ticket, the line map and the page of photos |
| `style.css` | Type, colours and layout |
| `fonts/` | The two typefaces and their licence |

## Licence

[MIT](LICENSE), including the carriage pictures. The example photos are not part of it: see [PHOTOS.md](PHOTOS.md). Use it for yourself or for clients, and change anything. The small "Design by Daniel Obeng" link at the bottom is optional: set `credit: false` in `content.js` to remove it. Cabin and Hammersmith One use the SIL Open Font License.

Designed and made by [Daniel Obeng](https://danielobeng.dev).
