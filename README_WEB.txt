VECTOR DOMINION WEB — Pygbag/WebAssembly source

Requirements
------------
- Python downloaded from python.org
- pygbag

Install/upgrade Pygbag on Windows:
    py -m pip install --upgrade pygbag

Run locally:
    cd to the folder that contains Vector_Dominion_Web
    py -m pygbag Vector_Dominion_Web

Open:
    http://localhost:8000

Create an itch.io-ready archive:
    py -m pygbag --archive Vector_Dominion_Web/main.py

Output:
    Vector_Dominion_Web/build/web.zip

Browser controls
----------------
- Click the game canvas once, then press Enter to launch.
- Mouse position: pitch/roll virtual stick
- W/S or arrows: pitch override
- A/D or arrows: roll override
- Q/E: yaw
- Shift/Ctrl: throttle
- X: afterburner
- Space: thrust-vectoring manoeuvre mode
- G: cannon
- 1 or left mouse: LRM-15
- 2 or right mouse: SRM-5
- F: countermeasures
- H: high-altitude recovery assist
- Esc: pause

Web changes
-----------
- Async main loop with await asyncio.sleep(0) every frame.
- Browser-safe 960x540 default and PERFORMANCE quality.
- Four enemies per wave and fewer clouds for WebAssembly performance.
- OGG warning audio only.
- Number-key missile fallbacks avoid browser right-click conflicts.
- Web particle effects are capped to protect long-session frame rate.
- Background wind/engine begins only after Enter starts combat.
- Mouse pointer remains visible because browser pointer warping is restricted.

Notes
-----
The first browser load may take time because the Python/WebAssembly runtime and
NumPy package are downloaded. Test Chrome, Edge, and Firefox separately.

Web v2 stability changes
------------------------
- Fixed 60 Hz simulation step with capped catch-up prevents large browser-frame jumps.
- 896x504 internal canvas, lighter terrain/cloud effects and a 260-particle Web cap.
- 24000 Hz / 2048-buffer WebAudio mixer and seamless engine/afterburner loops.
- Warning UI is now a single compact priority strip rather than stacked centre banners.
