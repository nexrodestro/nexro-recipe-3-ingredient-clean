# Charred Cabbage, Brown Butter, Lemon

One line, three cheap ingredients — cabbage, butter, lemon — and one
small trick: char the wedges in a dry, ripping-hot pan before basting
them in nutty brown butter with lemon, so a humble cabbage tastes
smoky, sweet and steakhouse-rich.

`main.ts` prints exactly that one line and writes it to
`/output/entry.txt`.

## Verification

Run it twice with Node 22.18 or later and compare:

```sh
node main.ts
node main.ts
```

Both runs print the identical single line (150 characters, within the
160-character limit), and `/output/entry.txt` holds the same line with
no trailing newline. No dependencies, no network, no input.
