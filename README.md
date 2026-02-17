**💣 Modern Minesweeper v1.0
A high-fidelity Minesweeper game built with vanilla JavaScript, focusing on clean OOP (Object-Oriented Programming) and recursive algorithms. This project features a polished UI with progressive difficulty levels and a custom "Radar" mechanic.

🚀 Technical Highlights
Object-Oriented Architecture: The entire game logic is encapsulated within a Board class, managing state, DOM interactions, and audio assets efficiently.

Recursive Expansion Algorithm: Implemented a "Flood Fill" style recursive function to automatically open empty adjacent cells, optimizing the player's experience.

Dynamic Data Flow: Used custom data attributes (dataset) to synchronize the internal game logic with the DOM without redundant memory overhead.

Procedural Board Generation: Each level is generated using a custom shuffling utility to ensure unique mine placements every session.

Custom Audio Engine: Integrated event-driven sound effects for clicks, explosions, and victory states.

🛠️ Built With
HTML5 & CSS3: Custom grid layouts and glassmorphism effects.

JavaScript (ES6+): Classes, Modules, and Advanced Array Methods.

Vite: For modern development tooling and asset management.

🕹️ Game Features
Progressive Levels: Three difficulty tiers (6x6, 8x8, 10x10) with increasing mine density.

Radar Mechanic: A custom utility that analyzes mine proximity (Radar function).

Interactive UI: Custom banners, status buttons, and a dedicated timer system.

⚠️ Note on Responsiveness
This project was designed for a fixed-width desktop experience (best viewed at 1920x1080) to preserve the integrity of the pixel-perfect board design. It is not currently optimized for mobile devices.

![Testing Local](./public/test.png)