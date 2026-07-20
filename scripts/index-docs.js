const fs = require("fs");
const path = require("path");
const glob = require("glob");
const matter = require("gray-matter");
const Typesense = require("typesense");

const client = new Typesense.Client({
  nodes: [
    {
      host: "ec6r1bqnx7l42vjhp-1.a1.typesense.net",
      port: 443,
      protocol: "https",
    },
  ],
  apiKey: "vel5eTr58gox76ctrpJaIyWt0yvkhp0i",
});


async function main() {

  const collectionName = "docs";


  try {
    await client.collections(collectionName).delete();
    console.log("Old collection deleted");
  } catch (e) {}


  await client.collections().create({
    name: collectionName,

    enable_nested_fields: true,

    fields: [
      {
        name: "hierarchy",
        type: "object",
      },
      {
        name: "content",
        type: "string",
      },
      {
        name: "anchor",
        type: "string",
      },
      {
        name: "url",
        type: "string",
        facet: true,
      },
      {
        name: "type",
        type: "string",
      },
      {
        name: "tags",
        type: "string[]",
        optional: true,
      },
      {
        name: "language",
        type: "string",
        facet: true,
      },
      {
        name: "docusaurus_tag",
        type: "string[]",
        facet: true,
      },
      {
        name: "item_priority",
        type: "int32",
        optional: true,
      },
      {
        name: "unit",
        type: "string",
        optional: true,
        facet: true,
      },
      {
        name: "access",
        type: "string[]",
        optional: true,
        facet: true,
      },
    ],
  });


  const files = glob.sync("docs/**/*.mdx");


  const documents = files.map((file) => {

    const raw = fs.readFileSync(file, "utf8");

    const parsed = matter(raw);

    const unit = parsed.data.unit || null;

    const content = parsed.content
      .replace(/import .*;/g, "")
      .replace(/\[.*\]\(.*\)/g, "")
      .replace(/[#*`]/g, " ")
      .replace(/\s+/g, " ")
      .trim();


    const title =
      parsed.data.title ||
      content.match(/^# (.*)/)?.[1] ||
      path.basename(file, ".mdx");


    const url =
      "http://localhost:3000/docs/" +
      file
        .replace(/^docs[\\/]/, "")
        .replace(/\.mdx$/, "")
        .replace(/\\/g, "/");


    return {
        id: file.replace(/\\/g, "/"),

        hierarchy: {
            lvl0: title,
            lvl1: [],
            lvl2: [],
            lvl3: [],
            lvl4: [],
            lvl5: [],
        },

        content,
        url,
        anchor: "",
        type: "content",
        tags: [],

        language: "en",

        docusaurus_tag: [
            "default",
            "docs-default-current"
        ],

        item_priority: 1,
        unit,

        access: parsed.data.access || [],
    };

  });


  await client
    .collections(collectionName)
    .documents()
    .import(documents, { action: "upsert" });


  console.log(
    `Indexed ${documents.length} documents successfully`
  );
}


main();