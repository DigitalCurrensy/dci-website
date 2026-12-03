"use strict";

// `node --test tests` treats the tests directory as one entry. Node then runs
// `node tests`, which loads this file. Pull in every *.test.js so that command
// runs the suite. `node --test tests/*.test.js` does not load this file.
const fs = require("fs");
const path = require("path");

for (const name of fs.readdirSync(__dirname).sort()) {
  if (name.endsWith(".test.js")) require(path.join(__dirname, name));
}
