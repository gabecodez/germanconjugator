# Working on German Verb Conjugator

- Run `npm ci`, `npm run typecheck`, and `npm run build`. Open `dist/index.html` to verify browser behavior.
- `scripts/german_verb_game_verbs.ts` contains the conjugation table. `scripts/german_verb_game.ts` controls prompts and answer checking. Keep verb and tense indexes in the HTML aligned with the TypeScript data.
- Follow the [manual checks](CONTRIBUTING.md) for input or options changes. GitHub Pages publishes the generated `dist/` directory from the workflow.
