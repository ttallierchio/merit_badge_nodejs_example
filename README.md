Run tests (quick reference):

- Run the full test suite (uses Node's built-in test runner):

```sh
# from workspace root
npm test
```

- Run a single test file (useful for the student exercise):

```sh
# run only the debug exercise test
node --test tests/debug.test.js
```

- Run a single test using Node's test runner pattern matching (example runs only tests with "debug"):

```sh
node --test --filter debug
```

What the tests do:
- Start the server on an ephemeral port and verify HTTP responses.
- `tests/debug.test.js` is a student exercise and will fail until the server's `/debug` route is fixed.

Student exercise: failing debug test
 - A failing test is included at `tests/debug.test.js` that expects the endpoint `/debug?fixme=1` to return `debug OK`.
 - The failure is intentional: the route handler currently checks for a misspelled query parameter so the test will fail until corrected.

Run the exercise test:

```sh
# run only the debug test with Node's test runner
node --test tests/debug.test.js
```

Fix the server so the test passes (hint: correct the query parameter name checked in the `/debug` route).

# merit_badge_nodejs_example

Minimal Node.js example to run in this workspace.

Prerequisites:
- Node.js installed (v14+ recommended).

Run locally (automated):

1) Automatic setup (installs Node.js 18 on Debian/Ubuntu if needed and installs deps):

```sh
# from workspace root
bash setup_env.sh
```


2) Start the app:

```sh
# start via helper
bash run.sh
# or directly (explicitly set PORT if desired)
PORT=3000 npm start
```

3) Quick test (local development container):

```sh
curl http://localhost:3000/
```

Codespaces notes (important):
- In GitHub Codespaces, `localhost` in the Codespace is not directly exposed to your browser. Forward the port from the Codespaces Ports UI (usually port 3000) or use the "Open in Browser" link for the forwarded port.
- This app binds to `0.0.0.0` by default so it will be reachable from Codespaces port forwarding. Start it with `PORT=3000 npm start` (or `bash run.sh`) and then open the forwarded port in the Codespaces UI.
- If you use a different port, set `PORT` accordingly before starting.

Notes:
- The setup script uses NodeSource to install Node.js 18 on Debian/Ubuntu systems and may prompt for `sudo`.
- If you prefer a different Node version manager (nvm/volta), install that first and then run `npm install`.

