# GarrettPrep

A static HTML, CSS, and JavaScript site hosted on Netlify.

## Preview locally

Serve the repository root with a static HTTP server. For example, run `python -m http.server 8000` from the root and open [the homepage](http://localhost:8000/) or [the SAT Challenge](http://localhost:8000/challenge.html).

## SAT Challenge

`challenge-questions.js` holds the question pool. Keep card IDs stable and preserve the printed wording. Each attempt uses five distinct cards with either two or three from each subject. The homepage displays Math and Reading & Writing sample artwork.

The digital cards use self-hosted [Comic Neue](https://github.com/google/fonts/tree/main/ofl/comicneue). Its license is in `assets/comic-neue-license.txt`.

Progress is stored in the current browser tab. No account or email address is required for the challenge.

## Deck launch pause

The site has no deck signup, reservation, or checkout flow while the launch is on hold. Historical submissions remain in Netlify Forms.

## Measurement

There are no analytics requests. A configured first-party listener can subscribe to the document events `garrettprep:challenge-start` and `garrettprep:challenge-complete`. These events carry no personal information.
