LOCAL TRANSLATOR — WINDOWS
==========================

Requirements
------------
1. Windows 10 or 11
2. Python 3.10 or newer
3. Ollama for Windows
4. Internet is needed ONCE to download Ollama, the model and Python packages.
   After setup, the application can run locally without internet.

INSTALL
-------
1. Install Ollama from https://ollama.com/download
2. Install Python from https://www.python.org/downloads/
   During Python installation, enable "Add Python to PATH".
3. Open this project folder.
4. Double-click INSTALL_MODEL.bat, or run:
      ollama pull qwen3:0.6b
5. Double-click START_WINDOWS.bat.
6. Open this address in your browser:
      http://127.0.0.1:8000

MANUAL START
------------
Open PowerShell in this folder and run:
    py -m venv venv
    .\venv\Scripts\activate
    python -m pip install -r requirements.txt
    python main.py

Then visit http://127.0.0.1:8000

PRIVACY
-------
- No translation history.
- No SQLite database.
- No app-level storage of prompts or translations.
- The backend sends text only to the local Ollama service at 127.0.0.1.
- The app binds to 127.0.0.1, so it is intended for use on this PC only.
- Ollama itself may keep model/request data according to its own behavior;
  this project does not create a history or database.

MODEL
-----
Default model: qwen3:0.6b
To use another installed Ollama model, change MODEL in main.py.

IMPORTANT
---------
Qwen3 0.6B is very small. Translation quality may vary, especially for
less common languages, long texts, idioms and technical content. Always
review important translations. "All languages" does not mean every
language is equally well supported.

The Google Fonts import in style.css is optional decoration. If offline,
the browser will use local system fonts instead.
