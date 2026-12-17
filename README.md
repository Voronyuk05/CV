# Ivan Voroniuk — curriculum vitae

A one-page CV set in a Swiss grid: one margin rule, numbered sections, and no client JavaScript. The page is static, prints to A4, and is meant to be read on a phone or a desktop the same way.

## Edit the facts

Open [`src/content/cv.ts`](src/content/cv.ts). Every unknown fact is a `{ slot: "what to write" }` and shows up on the page in brackets, in red. Replace the object with a plain string when you have the fact.

Email and telephone are already filled from the previous version of this site.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To save a PDF, use the browser print dialog. The print stylesheet is set for A4.

```bash
npm run lint
npm run build
```
