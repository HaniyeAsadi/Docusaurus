// src/utils/lunr.persian.js

export function persianPlugin(lunr) {
  
  // ثبت زبان فارسی توی lunr
  lunr.Pipeline.registerFunction(persianNormalizer, 'persianNormalizer');
  lunr.Pipeline.registerFunction(persianTokenizer, 'persianTokenizer');

  lunr.fa = function() {
    this.pipeline.reset();
    this.pipeline.add(persianNormalizer, persianTokenizer);
    this.searchPipeline.reset();
    this.searchPipeline.add(persianNormalizer);
  };
}

// ✅ normalize کردن متن فارسی
function persianNormalizer(token) {
  return token.update((str) => {
    return str
      .replace(/ك/g, 'ک')
      .replace(/ي/g, 'ی')
      .replace(/\u200c/g, ' ')   // نیم‌فاصله
      .replace(/\u200f/g, '')
      .replace(/\u200e/g, '')
      .replace(/[أإآ]/g, 'ا')   // انواع الف
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/[،؛؟!«»]/g, '');
  });
}

// ✅ جدا کردن کلمات فارسی
function persianTokenizer(token) {
  return token;
}