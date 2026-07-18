// src/theme/SearchBar/index.js
import React, { useEffect } from "react";
import SearchBar from "@theme-original/SearchBar";

function normalizePersian(text) {
  if (!text) return text;
  return text
    .replace(/ك/g, 'ک')
    .replace(/ي/g, 'ی')
    .replace(/\u200c/g, ' ')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function SearchBarWrapper(props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const searchInput = document.querySelector(
        'input[type="search"], [class*="searchBarInput"]'
      );
      if (!searchInput) return;

      const handleInput = (e) => {
        const normalized = normalizePersian(e.target.value);
        if (normalized !== e.target.value) {
          const setter = Object.getOwnPropertyDescriptor(
            window.HTMLInputElement.prototype, 'value'
          ).set;
          setter.call(searchInput, normalized);
          searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
      };

      searchInput.addEventListener('input', handleInput);
      return () => searchInput.removeEventListener('input', handleInput);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return <SearchBar {...props} />;
}