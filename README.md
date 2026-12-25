# Chance Isles · සම්භාවිතා දූපත්

[Play Chance Isles](https://kdjayakody.github.io/chance-isles/)

Explore probability in Sinhala through 12 island lessons and 36 challenges. Roll a die, toss coins, explore Venn diagrams and follow probability trees. Later levels introduce Bayes’ theorem, permutations, combinations and random variables.

**පටන් ගමු** ඔබලා පළමු දූපතට යන්න. පාඩම කියවලා අත්හදා බලන්න. ප්‍රශ්න තුනෙන් දෙකකට හරි පිළිතුරු දුන්නම ඊළඟ දූපත විවෘත වෙනවා. තරු තුනම ලබාගන්න නැවත ක්‍රීඩා කරන්න පුළුවන්.

[![Chance Isles game map](preview.png)](https://kdjayakody.github.io/chance-isles/)

## Play offline

Download [the standalone game](https://raw.githubusercontent.com/kdjayakody/chance-isles/main/docs/index.html) and open the saved HTML file in a browser. Progress stays in that browser when local storage is available. The game uses WebGL for the ocean and a static fallback on other devices.

## Update the game

Edit the files under `src/`. Lessons and answer keys live in `levels.js`, interactions in `game.js`, and island graphics in `art.js`. Run the build with Python 3 from the repository root.

```sh
python3 build.py
```

Open `docs/index.html` to test the result. Commit the source changes and the rebuilt page together. GitHub Pages serves `docs/` on `main`.

## Credits

[Lilita One](src/lilitaone-LICENSE.txt) and [Noto Sans Sinhala](src/notosanssinhala-LICENSE.txt) are embedded under the SIL Open Font License. The game loads [canvas-confetti](https://github.com/catdad/canvas-confetti) from jsDelivr for celebrations when available and uses CSS particles offline.

## License

This project is licensed under the [MIT License](LICENSE). The embedded fonts are licensed separately under the SIL Open Font License (see Credits).
