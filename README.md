# A+ Flashcard Trainer

An offline-capable, unofficial CompTIA A+ active-recall trainer built with HTML, CSS, and JavaScript. The initial deck contains 235 cards, based on the author's study notes: troubleshooting theory and Modules 3–5.

**[Open the web trainer](https://rswanger.github.io/APlus-Flashcard-Trainer-Public/)** | [Study notes](notes/Study-Notes.md)

## About this project

This is an ongoing study project for CompTIA A+ Core 1 (220-1201). I am building an organized learning resource as I work through hardware, troubleshooting, operating-system tools and practical labs. The goal is to make the material understandable and useful in real help-desk work, rather than simply memorize exam answers.

The current release covers troubleshooting theory and Modules 3 through 5 (PC components, CPU and RAM). It includes the companion [study notes](notes/Study-Notes.md) and 235 flashcards. The notes include definitions, corrected explanations, comparisons, command-line practice and end-of-module terminology references.

### Study workflow

1. Listen to and repeat course lectures; clarify unfamiliar concepts.
2. Consolidate accurate study notes in my own words and verify uncertain technical claims against reliable documentation.
3. Collect acronyms, definitions, pin counts, formulas and other recall facts.
4. Take module-specific and cumulative quizzes; review incorrect answers and explain the reasoning.
5. Use the flashcard trainer for active recall.
6. Practice simulated help-desk tickets in an isolated virtual machine: interview the user, investigate, test a theory, implement a solution, verify functionality and document the outcome. Include Windows PowerShell and Linux tasks to build command-line confidence through repetition.

### Mastery system

Each card has an independent consecutive-correct streak from 0 to 5. Reveal the answer, self-grade honestly, see the updated streak, then manually advance. Five consecutive correct recalls move the card into the mastered section. Missing a card resets its streak. Module practice, mixed mastery practice and mastered review are supported. Progress is stored locally, not uploaded to GitHub.

### Current status and roadmap

- Completed troubleshooting theory and Modules 3–5, with notes and decks.
- Add new module notes, definitions and memorization facts as the course progresses.
- Keep built-in card IDs stable so study progress can carry forward.
- Continue adding realistic practice scenarios and command-line exercises.
- Continue reviewing factual accuracy, accessibility and sources as new material is added.
- Potential future expansion: additional A+ modules and separate Network+ or Security+ decks.

This is a public-friendly edition of an ongoing personal learning project. It is not affiliated with or endorsed by CompTIA, and it does not contain actual exam questions or copied course illustrations. The full illustrated personal Word document is intentionally kept private.

## Use the trainer

1. Download or clone the repository and extract the ZIP into a folder you want to keep. Alternatively, open the web trainer above.
2. Double-click `index.html` in that folder. No installation or web server is required.
3. Select modules and choose Mastery, Module practice, or Review mastered.
4. Recall a card, reveal the answer, and grade your own response.
5. Check the updated streak, then click **Next card**. Five consecutive correct responses on an individual card earn mastery. One miss resets that card's streak.

**Keyboard:** Space reveals the answer; 1 marks missed; 2 marks correct; Enter advances after grading; S skips an ungraded card. Buttons also work by mouse.

### Transfer your existing progress (important)

From your earlier single-file trainer, click **Export backup**. In this project, open index.html and use **Import backup / new cards** to restore the JSON backup. The 235 existing card IDs and progress structure are unchanged. Keep the same browser, browser profile, and file location; localStorage may be tied to the path or origin and can be cleared by browser settings. Export a backup periodically. Progress stays local and is not sent to a server.

## Project structure

    APlus-Flashcard-Trainer/
    ├── index.html          # Page structure
    ├── style.css           # Appearance
    ├── app.js              # Study, grading, mastery, storage and loading
    ├── decks/
    │   ├── manifest.json   # List of modules and deck filenames
    │   ├── module02.json   # Troubleshooting theory
    │   ├── module03.json   # PC components
    │   ├── module04.json   # CPU
    │   └── module05.json   # RAM
    ├── build_decks.py      # Generates offline bundle from JSON
    ├── decks.generated.js  # Generated file for double-click/offline use
    ├── notes/             # Public companion notes in Markdown
    ├── test.cjs            # Automated simulated-browser tests
    ├── .gitignore          # Excludes local progress and credentials
    └── README.md

## Add or edit cards

The editable source of truth is the JSON in decks/. Each module is a JSON array of objects, with one property per line.

    {
        "id": "m6-example-001",
        "module": 6,
        "kind": "Term",
        "question": "What does UEFI stand for?",
        "answer": "Unified Extensible Firmware Interface"
    }

- Keep existing IDs unchanged to preserve mastery. Use a unique, stable ID for every new card.
- kind must be Term or Fact.
- For a new module, add its JSON file and add an entry to decks/manifest.json with the module number, human-readable title, and filename.
- When running by double-clicking index.html, regenerate decks.generated.js after editing source files. From a terminal in the project folder, run:

      python build_decks.py

  On Windows, `py build_decks.py` also works if you have the Python launcher installed. No third-party packages are needed. Never edit the generated bundle by hand.

- When hosted over HTTP(S), the trainer reads the manifest and JSON files directly, so regeneration is unnecessary for hosted changes. For local development you can run `python -m http.server 8000 --bind 127.0.0.1` from the project folder and open http://127.0.0.1:8000. The HTTP version uses a different storage origin from the offline file; use backup/import to move progress.
- You can also import a new deck's JSON directly using the app. Imported cards are stored locally. Built-in cards from the project source are authoritative when IDs match, so updated bundled definitions will not be overwritten by an older backup.

## Publishing

The trainer is a static website deployable through GitHub Pages from main / (root). A .nojekyll file allows direct serving of the HTML, scripts and deck JSON. There is no server-side account system; progress is stored by the browser. The online site and an offline file use different storage origins, so export and import a backup to transfer progress. Do not commit backups, personal notes, credentials, or proprietary course assets. CompTIA and A+ are trademarks of their respective owner; this is an independent study resource.

## Testing

Run node test.cjs from the project folder to test the offline and hosted boot paths, restoration of saved progress, grading and mastery using a simulated browser DOM. No npm packages are required.

## License and attribution

The trainer software (HTML, CSS, JavaScript, build script and tests) is provided under the [MIT License](LICENSE). The educational decks and notes are separate content, not covered by the software license; technical facts can be used independently, and rights in third-party works remain with their owners. No additional rights to course material are granted.

Study inspiration: Mike Meyers' CompTIA A+ lectures via Packt. Explanations and recall prompts were developed from personal notes, with corrections and references to manufacturer and operating-system documentation. See [study notes](notes/Study-Notes.md) for reference links. This is a work in progress, not an official exam guide. Please report suspected mistakes via the repository's Issues.