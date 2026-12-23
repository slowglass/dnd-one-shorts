# dnd-one-shorts

D&D one-shots, each as a web page, a PDF and a Markdown file.

## The Naughty List Job

A Christmas heist for a DM and three 5th-level players, using the 2024 rules.

| | | | |
| --- | --- | --- | --- |
| The adventure (DM only) | [web page](docs/4ac7d5be1fb589bd250a06f7/index.html) | [PDF](the-naughty-list-job/adventure.pdf) | [Markdown](the-naughty-list-job/adventure.md) |
| The Snow Queen | [web page](docs/a0a22d121382777bf7ab8e2e/index.html) | [PDF](the-naughty-list-job/snow-queen.pdf) | [Markdown](the-naughty-list-job/snow-queen.md) |
| The Evil Queen | [web page](docs/82a4658089d1d7f49132d258/index.html) | [PDF](the-naughty-list-job/evil-queen.pdf) | [Markdown](the-naughty-list-job/evil-queen.md) |
| The Queen of Hearts | [web page](docs/3993cc226594c27eef3d4af2/index.html) | [PDF](the-naughty-list-job/queen-of-hearts.pdf) | [Markdown](the-naughty-list-job/queen-of-hearts.md) |

[qr-codes.pdf](the-naughty-list-job/qr-codes.pdf) has one QR code per page: the adventure, then each queen. Give each player only her own.

The [TV background](docs/ace21e92ebeba0afddc66e9d/index.html) is a page with only a picture on it, for the players to see between scenes. Click it to fill the screen.

The [TV slideshow](docs/4c045c5f19c29bea17778560/index.html) starts on the same picture, then steps through the adventure's pictures in the order they come up:

| To do this | Use |
| --- | --- |
| Next picture | Click, right arrow or space |
| Back one | Right-click or left arrow |
| Back to the first picture | Home |
| Full screen | F |

## The website

GitHub Pages serves the `docs/` folder. Each page has a random address, listed in [addresses.txt](the-naughty-list-job/addresses.txt), and no page links to another. **Keep this repo private.** The site itself is public, so the random addresses are all that stops players finding the spoilers.

## Making changes

Edit the Markdown files in `the-naughty-list-job/`, then run `./build.sh` to rebuild the web pages, the adventure's PDF and the QR codes. The three character PDFs were made separately, so the script only copies them to the site. To change a page's address, edit `addresses.txt`, delete the old folder in `docs/` and run the script again. Any QR codes you've already printed for that page will stop working.
