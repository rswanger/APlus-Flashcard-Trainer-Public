# A+ Flashcard Trainer

An offline-capable, unofficial CompTIA A+ active-recall trainer built with HTML, CSS, and JavaScript. The initial deck contains 235 cards, based on the author's study notes: troubleshooting theory and Modules 3–5.

**[Open the web trainer](https://rswanger.github.io/APlus-Flashcard-Trainer-Public/)** | [Study notes](notes/Study-Notes.md)

## Start here — no technical experience needed

You do not need a GitHub account, programming knowledge, Python, or an installation to study.

### Option 1: Study online (easiest)

1. Click **[Open the free flashcard trainer](https://rswanger.github.io/APlus-Flashcard-Trainer-Public/)**.
2. It opens in your normal web browser. There is nothing to install or sign in to.
3. Bookmark the page so you can find it again. Your progress is saved in that browser when local storage is available.
4. If you'd like to read before practicing, open the [study notes](notes/Study-Notes.md). They include explanations, tables, terminology and reference links.

### Option 2: Download it to your computer (works offline)

1. Click **[Download the complete trainer as a ZIP file](https://github.com/rswanger/APlus-Flashcard-Trainer-Public/archive/refs/heads/main.zip)**. You can also click the green **Code** button at the top of the GitHub repository, then select **Download ZIP**.
2. Open your computer's **Downloads** folder. Look for a file named something like `APlus-Flashcard-Trainer-Public-main.zip`. A ZIP is a compressed folder containing the whole program.
3. Unzip it first. On Windows, right-click the ZIP and select **Extract All**, then select **Extract**. On macOS, double-click the ZIP to extract it.
4. Open the extracted folder. If there is another folder named `APlus-Flashcard-Trainer-Public-main` inside it, open that too.
5. Find the file named `index.html` (Windows may show it as just `index`). Double-click it to open the trainer in your browser. If prompted to choose an app, select a web browser such as Edge, Chrome, Firefox or Safari.
6. Keep the entire extracted folder together in a location you can find later; do not move just the HTML file. Open that same file next time to keep using the offline trainer.

You do not need to download files individually, use Git, run commands, or download an executable. If you prefer, you can use the online version instead.

### Your first study session

1. Under **Modules**, select the topics you want to practice. To study RAM only, click **Clear**, then select Module 5. **All modules** selects everything.
2. Under **Card type**, leave both **Acronyms & terms** and **Recall facts** checked to practice everything, or select only the type you want.
3. Under **Study mode**, choose **Mastery — unmastered** to work toward mastering every card.
4. Read the question and try to recall the answer without looking. Say it out loud or write it down if that helps.
5. Click **Reveal answer**.
6. Compare the answer to yours. Click **Got it** if you remembered it correctly; click **Missed it** if you did not.
7. Look at the updated streak (for example, 1/5) and feedback. Click **Next card** when you are ready to continue.
8. Keep going for 10–15 minutes. You can stop at any time.

The other study modes:

| Mode | What it does |
| --- | --- |
| Mastery — unmastered | Random practice from selected cards that have not yet been mastered. |
| Module practice — all cards | Practice every selected card, including ones you have already mastered. Grades still update mastery. |
| Review mastered | Quiz yourself on mastered cards. Missing one sends it back to learning. |

### How mastery works

Each card has **its own** streak; getting five different cards right does not master them.

| What happens to one card | Its streak |
| --- | --- |
| First correct recall | 1/5 |
| Next correct recall | 2/5 |
| Three more correct recalls, without a miss in between | 5/5 — mastered |
| Incorrect recall at any point | Resets to 0/5 |
| Skip without grading | No change |

Once mastered, a card moves into the **Mastered cards** list for your current selection. In Mastery mode it no longer appears in the normal practice queue. To practice it again, choose **Review mastered**, or click **Return to learning** next to it.

### Save and move your progress

Your progress is saved automatically in the browser you use, not to an account. Look for **Progress saved locally** near the top. Using a different browser, device, private browsing window, or moving between the web and offline versions can make it look like you are starting over.

**Make a backup:**

1. Under **Progress & deck**, click **Export backup**.
2. A file named `A-plus-flashcards-backup.json` is downloaded. Keep it somewhere safe, such as a personal folder or backup drive.
3. Export another backup periodically, especially before updating an offline copy or clearing browser data.

**Restore your backup:**

1. Open the trainer on the browser or device where you want to study.
2. Click **Import backup / new cards**.
3. Select your saved `A-plus-flashcards-backup.json` file and confirm the prompt.
4. Your saved progress is merged into the trainer. The newer built-in card definitions are retained.

**Reset selected progress** erases the learning history for selected cards after confirmation. Do not use it unless you intentionally want to start those cards over.

### If something doesn't work

- **No cards appear:** Select at least one module and one card type. If all selected cards are mastered, choose Module practice or Review mastered.
- **Downloaded trainer will not load:** Ensure you extracted the ZIP and kept all its folders and files together. Try opening `index.html` again, or use the online version.
- **Progress is missing:** Reopen the same browser and version you previously used, or import your backup.
- **A fact seems incorrect:** Use the repository's **Issues** tab to report the question and what you think needs correcting. Do not include private information.

---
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

## Optional keyboard shortcuts

Space reveals the answer; 1 marks missed; 2 marks correct; Enter advances after grading; S skips an ungraded card. Use the mouse or touch controls instead if you prefer.

## For developers and contributors

The following sections are optional. You do not need to understand Git, JSON, Python or JavaScript to study using the trainer.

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