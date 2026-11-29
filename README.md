# OS Lab Practical Code Library

A responsive, static website built from the code files in the uploaded `OS LabExam.zip`.

## Included in the requested order
1. 1A — Disk Space Usage (Bash)
2. 1B — File & Directory Operations (Bash)
3. 1C — File Permissions (Bash)
4. IPC — Parent/child communication using PIPE (C++)
5. Process Scheduling (C++)
6. Mutex (C++)
7. Semaphore (C++)
8. Condition Variables (C++)
9. Banker's Algorithm (C++)
10. FIFO, LRU & Optimal Page Replacement (C++)
11. Assignment 7 — Simple File System (C++)

The source code is embedded in `programs.js` and is displayed as supplied in the ZIP.

## Run locally
Open `index.html` in a browser. No build step, framework, or backend is required.

For a local server (optional):
```bash
python -m http.server 5500
```
Then visit `http://localhost:5500`.

## Deploy to Vercel
1. Extract this ZIP.
2. Push the contents of this folder to a GitHub repository.
3. In Vercel, choose **Add New → Project** and import that repository.
4. Select **Other** as the framework preset. Leave build command and output directory empty/default (the root folder).
5. Deploy.

This is a static site; no environment variables are needed.
