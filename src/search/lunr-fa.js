const lunr = require("lunr");

require("lunr-languages/lunr.stemmer.support")(lunr);

lunr.Pipeline.registerFunction(
  function (token) {
    return token.update((str) => {
      return str
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/\u200c/g, "")
        .toLowerCase();
    });
  },
  "persianNormalizer"
);

module.exports = lunr;