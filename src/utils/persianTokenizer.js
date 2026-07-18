function tokenizePersian(text) {
  if (!text) return [];
  
  text = text.replace(/[،؛؟!٪«»]/g, ' ');
  
  text = text
    .replace(/ك/g, 'ک')   
    .replace(/ي/g, 'ی')  
    .replace(/\u200c/g, ' ')
    .replace(/\u200f/g, ' ')     
    .replace(/\u200e/g, ' ');
  
  const tokens = text
    .split(/\s+/)
    .filter(token => token.length > 1); // کلمات یک‌حرفی حذف بشن
  
  return tokens;
}

module.exports = { tokenizePersian };