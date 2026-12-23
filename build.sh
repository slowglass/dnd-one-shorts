#!/bin/sh
# Builds The Naughty List Job from its Markdown files: the adventure's PDF, the
# website in docs/, and the QR codes (which stay out of docs/, so off the site).
# Needs pandoc, qrencode and Chrome or Chromium (set CHROME if it isn't called chromium).
set -e
cd "$(dirname "$0")"

site=https://slowglass.github.io/dnd-one-shorts
game=the-naughty-list-job
qr=$(mktemp -d)/qr-codes.html

pdf() {
  "${CHROME:-chromium}" --headless --no-sandbox --no-pdf-header-footer --generate-pdf-document-outline \
    --print-to-pdf="$2" "file://$1"
}

address_of() {
  awk -v name="$1" '$1 == name { print $2; found = 1 } END { exit !found }' "$game/addresses.txt" ||
    { echo "No address for $1" >&2; exit 1; }
}

# page <name> <title> <who the QR code is for> [pandoc options]
page() {
  name=$1 title=$2 who=$3
  shift 3
  address=$(address_of "$name")
  out=docs/$address
  mkdir -p "$out/images"
  grep -o 'images/[a-z-]*\.jpg' "$game/$name.md" | while read -r image; do
    cp "$game/$image" "$out/images/"
  done

  pandoc "$game/$name.md" -f gfm -t html5 --template templates/page.html \
    -M theme="$name" -M name="$name" -M pagetitle="$title" "$@" -o "$out/index.html"
  if [ "$name" = adventure ]; then
    pdf "$PWD/$out/index.html" "$game/$name.pdf"
  fi
  cp "$game/$name.md" "$game/$name.pdf" "$out/"

  {
    echo "<section><h1>$title</h1><p>$who</p>"
    # Level H still scans with up to 30% of the code hidden, which leaves room for the label.
    echo '<div class="code">'
    qrencode -t SVG --inline -l H -m 4 "$site/$address/"
    echo '<span>D&amp;D</span></div>'
    echo "<p class=\"address\">$site/$address/</p></section>"
  } >> "$qr"
}

{
  echo '<!DOCTYPE html><html lang="en-GB"><meta charset="utf-8"><title>The Naughty List Job: QR codes</title>'
  echo "<link rel=\"stylesheet\" href=\"file://$PWD/templates/qr-codes.css\">"
} > "$qr"

page adventure "The Naughty List Job" "For the DM only. This is the whole adventure." --toc --toc-depth=2
page snow-queen "The Snow Queen" "For the Snow Queen’s player only"
page evil-queen "The Evil Queen" "For the Evil Queen’s player only"
page queen-of-hearts "The Queen of Hearts" "For the Queen of Hearts’ player only"

pdf "$qr" "$game/qr-codes.pdf"

# The picture for the TV: nothing else on the page, and no QR code.
backdrop=docs/$(address_of backdrop)
mkdir -p "$backdrop"
cp templates/backdrop.html "$backdrop/index.html"
cp "$game/images/backdrop.jpg" "$backdrop/"

# The slideshow for the TV: one picture at a time, in the order they come up in
# play. The files are numbered so that nothing on the page names what's coming.
slideshow=docs/$(address_of slideshow)
mkdir -p "$slideshow"
count=0
for picture in backdrop queens tavern north-pole workshop shelf-elf mrs-claus sleigh vault fairy-godmother midnight; do
  count=$((count + 1))
  cp "$game/images/$picture.jpg" "$slideshow/$count.jpg"
done
sed "s/COUNT/$count/" templates/slideshow.html > "$slideshow/index.html"
