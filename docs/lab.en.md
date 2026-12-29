# Motion Recipes · Code lab

[Back to the films](../README.en.md)

**“It’s late. Someone left a light on for me.” How would you animate that line?**

[Play four takes together](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#compare?lang=en) · [Browse nine scenes](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=en) · [Download standalone HTML pages](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.0.0/motion-recipes-html.zip) · [中文](lab.md)

[![Four takes on one line. A cat pulls a cord, a chalk path becomes a lamp, a pop-up cottage lights up, and a window replies to a message.](../assets/compare-en.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#compare?lang=en)

A cat reaches for a pull cord. A chalk line winds over a roof and down to a bulb. A book opens into a village with a single warm window. Someone texts “Almost home.” The reply arrives across the water.

Every light starts to turn on at **3.6 seconds**. [Stop just before the cue](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#compare?lang=en&t=3.57) and move it a second later. Which shot can hold the pause?

## Take a shot home

1. Open a scene and drag the timeline to pause. With focus on the page, press Space to play or use ← and → to step by 1/30 second.
2. Adjust the parameter or accent color. The camera button saves a 1920 × 1080 PNG. The link button copies the current settings and time.
3. Click **Save HTML**. Open the file offline, or look for `const settings` in a text editor, change a value and reload.

The gallery runs on plain JavaScript and Canvas 2D. No build step, API key, runtime downloads or audio tracks. Each scene is drawn from its time in seconds.

## Pick a drawing

Building your own picker? [catalog.json](../catalog.json) has bilingual notes, durations, control ranges, preview images and source paths.

| Movement | Transitions | Storytelling |
| --- | --- | --- |
| [![Moonlit runner](../assets/runner.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=en) **Run the skyline** · [Source](../scenes/runner.js)<br>Lock a shoe to moving pavement. | [![Bikes in two seasons](../assets/seasons.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#seasons?lang=en) **The summer we rode** · [Source](../scenes/seasons.js)<br>Hide an absence in a change of season. | [![Pop-up village](../assets/paper.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#paper?lang=en) **A town between pages** · [Source](../scenes/paper.js)<br>Stage a reveal with separate hinges. |
| [![Cat and pull cord](../assets/ink.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#ink?lang=en) **The night shift** · [Source](../scenes/ink.js)<br>Give a paw and a pull cord one target. | [![Two empty checkboxes](../assets/notebook-en.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#notebook?lang=en) **Tomorrow, again** · [Source](../scenes/notebook.js)<br>Repeat a promise. Change only its date. | [![Text and a lit window](../assets/message-en.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#message?lang=en) **One last message** · [Source](../scenes/message.js)<br>Let a window answer a text. |
| [![Lighthouse made of sparks](../assets/beacon.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#beacon?lang=en) **Sixty lights** · [Source](../scenes/beacon.js)<br>Give the clock’s particles a destination. | [![Sunrise over ridges](../assets/ridges.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#ridges?lang=en) **A page of mountains** · [Source](../scenes/ridges.js)<br>Lift ruled lines into layers of hills. | [![Chalk path and cottage](../assets/chalk.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#chalk?lang=en) **Follow the thread** · [Source](../scenes/chalk.js)<br>Measure a chalk path by distance. |

## A small experiment in foot sliding

[![Runner with a red scarf crossing streetlights and lane markers](../assets/runner.gif)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=en&v=100)

Watch one stripe on the pavement. Compare [zero lock](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=en&v=0) with [full lock](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=en&v=100). During contact, the leg travels backward in body space as far as the body travels forward. The shoe rolls around its heel and then its toe. [See the math and the test](runner.md#english).

## Draw a frame in your page

Save this example next to `studio.js` in the repository root. Only two scripts are needed for one shot.

```html
<canvas id="shot" width="1280" height="720" style="width:100%"></canvas>
<script src="studio.js"></script>
<script src="scenes/runner.js"></script>
<script>
  const canvas = document.getElementById('shot');
  Motion.render(canvas, 'runner', 2.63, { value: 100, accent: '#ff462d', lang: 'en' });
</script>
```

For another scene, change the script name and scene ID together. The third argument is time in seconds. Each file declares its own `control` with a label, range and step. For `compare`, load all four drawings named `ink`, `chalk`, `paper` and `message`.

## MP4

Install Node.js 22+, Chrome or Edge, and FFmpeg with libx264. PNG stills need no FFmpeg. Set `CHROME_PATH` to your Chromium executable if you use a custom browser installation.

```sh
git clone --depth 1 https://github.com/zhanghuadong199-pixel/code-video-recipes.git
cd code-video-recipes
npm ci
npm run render -- runner --fps 60
npm run render -- compare --fps 30 --value 3.6 --lang en
npm run render -- paper --still 4.4 --color 24cfe1 --width 1280
```

Files land in `out/`. Defaults are 1920 × 1080 at 30 fps, silent. Use `--name take-2` to keep a second version. The renderer refuses to overwrite an existing export. Use a width divisible by 32 from 320 to 3840, and an integer frame rate from 1 to 60. System fonts may vary.

## What would you try next?

A fifth take on the light, or a different motion problem? [Open an issue](https://github.com/zhanghuadong199-pixel/code-video-recipes/issues) with a timestamp, settings and what you expected to see. [Add a scene and test it](../CONTRIBUTING.md) · [MIT license](../LICENSE)

These are self-contained teaching scenes with fictional messages and original drawings. The gallery has no analytics scripts or upload feature. A shared link includes your numerical settings, color, language and time.
