# Your year-end love website

## Files

- `index.html` — page content and structure
- `styles.css` — colors, layout, and responsive design
- `script.js` — countdown, letter, memory cards, and media controls
- `assets/` — shared photos and song for the published site

Keep these files together in one folder.

## Preview it and add media

Open `index.html` in a browser. Use **Add a photo** or **Choose audio** to preview files on your device. These pickers only preview a newly selected file locally; they do not upload it to GitHub. The included repository photos and song load automatically for every visitor.

For the online site, add the real media files to `assets/` with these names:

- First meetup photo: `assets/first-meeting.jpg`
- Second meetup photo: `assets/second-meeting.jpg`
- Song: `assets/our-song.mp3`

The site automatically loads those paths when the files are there. For photos with another extension, edit the `sharedFile` paths near the top of `script.js`. For another song filename or format, change `sharedAudio` in `script.js`. MP3 is widely supported. If you do not have the actual picture/audio files in the `assets` folder, the page cannot show/play them for your girlfriend.

## Change the written messages and dates

Edit `index.html` in Notepad or VS Code. Search for the text you want to change and edit it between the HTML tags. The timeline dates and letter are in that file. Keep the surrounding tags intact. Save, then refresh the page.

## Publish with GitHub Pages

1. Sign in or create an account at [GitHub](https://github.com/).
2. Create a repository. A public repository is the simplest option; name it something like `for-her`.
3. Upload `index.html`, `styles.css`, `script.js`, and the `assets` folder to the repository’s top level.
4. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. When publishing finishes, open the address shown in the Pages settings. It will look like `https://YOUR-USERNAME.github.io/for-her/`. Check the site and send her that link.

A public repository makes its source files visible to anyone. The published page is also accessible to anyone with its link and is not password-protected.
