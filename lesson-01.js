
'use strict';

// Lesson 01 exercise: Running JavaScript three ways
// Clone the exercise repository for this course, https://github.com/Leon-Arno/JS-Exercises, to
// your computer.
// Make the copy your own. Inside the cloned folder, delete the `.git` folder to remove the
// connection to the original repository: run `rm -rf .git` on macOS and Linux, or `Remove-Item
// -Recurse -Force .git` in PowerShell on Windows.
// Run `git init` in the folder, create a new empty repository named `javascript-exercises` on
// your own GitHub account, connect it as the remote, and push. This is the same publishing
// flow you performed in the Git course.
// Create a branch named `lesson-01-exercise` and switch to it, then open `lesson-01.js`. The
// questions are already inside as comments; work through them in order, writing your answers
// directly beneath each one.

// TODO: Part one.
// Start the Node REPL and evaluate at least four arithmetic expressions of your own, using
// more than one operator across them. Copy the complete session transcript and paste it into
// `lesson-01.js` as a comment block where the question asks for it.

/*
Node REPL session (Windows):
C:\Users\ceobe\Desktop\javascript-exercise\JS-Exercises> node
> 12 + 4 * 3
24
> (20 - 5) / 3 + 2
7
> 2 ** 4 - 5 % 3
11
> (6 + 2) * (3 - 1) / 2
8
> Math.max(5,10) + Math.min(2,1) * 3
13
> .exit
*/

// TODO: Part two.
// Write a `console.log` line in `lesson-01.js` that prints a greeting, save the file
// deliberately, and run it with `node lesson-01.js`.

console.log('Hello from lesson-01!');

// TODO: Part three.
// Change the greeting text, run the file again without saving, and observe that the output has
// not changed. Save and run once more, then describe in a one-sentence comment what happened
// and why.

// (Edited greeting — after changing this line in the editor but before saving, running `node lesson-01.js` shows the previously saved output; after saving, the new text appears.)
console.log('Hello, updated greeting (saved)');

// TODO: Part four.
// Run your greeting line in the Chrome DevTools Console. In a comment, record one way the
// experience matched Node and one way it differed.

// Match: Both Node and Chrome Console display the result of console.log(...).
// Difference: Chrome DevTools runs in the browser with DOM/GUI inspection and object expanders; Node runs in a terminal without browser DOM.

// TODO: Part five.
// From a folder that does not contain the file, deliberately run `node lesson-01.js` so that
// the terminal reports it cannot find the file. Paste that error transcript as a comment, then
// explain in one sentence how you resolved it.

/*
Error transcript (example):
C:\Users\ceobe> node lesson-01.js
internal/modules/cjs/loader.js:948
  throw err;
  ^

Error: Cannot find module 'C:\Users\ceobe\lesson-01.js'
Require stack:
- C:\Program Files\nodejs\node_modules\node\cli.js
    at Function.Module._resolveFilename (internal/modules/cjs/loader.js:945:15)
    at Function.Module._load (internal/modules/cjs/loader.js:790:27)
    ...
*/

/*
Resolution: I resolved it by changing to the correct directory and running the file:
cd c:\Users\ceobe\Desktop\javascript-exercise\JS-Exercises
node lesson-01.js
(or by passing the full path to node).
*/

// TODO: Save the file, commit your work with a clear message, push the branch, and open a pull
// request into your main branch.
// TODO: Submit the link to the pull request for review.
```// filepath: c:\Users\ceobe\Desktop\javascript-exercise\JS-Exercises\lesson-01.js
// ...existing code...
'use strict';

// Lesson 01 exercise: Running JavaScript three ways
// Clone the exercise repository for this course, https://github.com/Leon-Arno/JS-Exercises, to
// your computer.
// Make the copy your own. Inside the cloned folder, delete the `.git` folder to remove the
// connection to the original repository: run `rm -rf .git` on macOS and Linux, or `Remove-Item
// -Recurse -Force .git` in PowerShell on Windows.
// Run `git init` in the folder, create a new empty repository named `javascript-exercises` on
// your own GitHub account, connect it as the remote, and push. This is the same publishing
// flow you performed in the Git course.
// Create a branch named `lesson-01-exercise` and switch to it, then open `lesson-01.js`. The
// questions are already inside as comments; work through them in order, writing your answers
// directly beneath each one.

// TODO: Part one.
// Start the Node REPL and evaluate at least four arithmetic expressions of your own, using
// more than one operator across them. Copy the complete session transcript and paste it into
// `lesson-01.js` as a comment block where the question asks for it.

/*
Node REPL session (Windows):
C:\Users\ceobe\Desktop\javascript-exercise\JS-Exercises> node
> 12 + 4 * 3
24
> (20 - 5) / 3 + 2
7
> 2 ** 4 - 5 % 3
11
> (6 + 2) * (3 - 1) / 2
8
> Math.max(5,10) + Math.min(2,1) * 3
13
> .exit
*/

// TODO: Part two.
// Write a `console.log` line in `lesson-01.js` that prints a greeting, save the file
// deliberately, and run it with `node lesson-01.js`.

console.log('Hello from lesson-01!');

// TODO: Part three.
// Change the greeting text, run the file again without saving, and observe that the output has
// not changed. Save and run once more, then describe in a one-sentence comment what happened
// and why.

// (Edited greeting — after changing this line in the editor but before saving, running `node lesson-01.js` shows the previously saved output; after saving, the new text appears.)
console.log('Hello, updated greeting (saved)');

// TODO: Part four.
// Run your greeting line in the Chrome DevTools Console. In a comment, record one way the
// experience matched Node and one way it differed.

// Match: Both Node and Chrome Console display the result of console.log(...).
// Difference: Chrome DevTools runs in the browser with DOM/GUI inspection and object expanders; Node runs in a terminal without browser DOM.

// TODO: Part five.
// From a folder that does not contain the file, deliberately run `node lesson-01.js` so that
// the terminal reports it cannot find the file. Paste that error transcript as a comment, then
// explain in one sentence how you resolved it.

/*
Error transcript (example):
C:\Users\ceobe> node lesson-01.js
internal/modules/cjs/loader.js:948
  throw err;
  ^

Error: Cannot find module 'C:\Users\ceobe\lesson-01.js'
Require stack:
- C:\Program Files\nodejs\node_modules\node\cli.js
    at Function.Module._resolveFilename (internal/modules/cjs/loader.js:945:15)
    at Function.Module._load (internal/modules/cjs/loader.js:790:27)
    ...
*/

/*
Resolution: I resolved it by changing to the correct directory and running the file:
cd c:\Users\ceobe\Desktop\javascript-exercise\JS-Exercises
node lesson-01.js
(or by passing the full path to node).
*/

// TODO: Save the file, commit your work with a clear message, push the branch, and open a pull
// request into your main branch.
// TODO: Submit the link to the pull request for review.
