#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";

const HEAD_URL = "https://raw.githubusercontent.com/w3c/sustainableweb-wsg/refs/heads/main/guidelines.json";

const response = await fetch(HEAD_URL);
const data = await response.json();
const output = {};

output.title = data.title;
output.edition = data.edition;

for (const category of data.category) {
  output[`category.${category.id}.name`] = category.name;

  if (category.shortName) {
    output[`category.${category.id}.shortName`] = category.shortName;
  }

  if (category.guidelines) {
    for (const guideline of category.guidelines) {
      output[`guidelines.${guideline.id}.guideline`] = guideline.guideline;
      output[`guidelines.${guideline.id}.subheading`] = guideline.subheading;

      if (guideline.criteria) {
        for (const criterion of guideline.criteria) {
          output[`criteria.${criterion.id}.title`] = criterion.title;
          output[`criteria.${criterion.id}.description`] = criterion.description;
        }
      }
    }
  }
}

const content = JSON.stringify(output, null, 2);
const outputPath = path.resolve(import.meta.dirname, "../wsg-translation/guidelines/en.json");
await fs.writeFile(outputPath, content);

