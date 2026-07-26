import React, { useState, useCallback } from 'react';
import { searchDocs } from '../utils/typesenseSearch';
import { useAuth } from '../context/AuthContext';
import styles from './SearchBar.module.css'; // ✅ CSS Module

interface SearchResult {
  document: {
    id: string;
    hierarchy: {
      lvl0?: string;
      lvl1?: string;
    };
    content: string;
    url: string;
    unit?: string;
  };
  highlight?: {
    content?: {
      snippet?: string;
      value?: string;
    };
  };
}

export function SearchBar() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = useCallback(
    async (searchQuery: string) => {
      setQuery(searchQuery);

      if (searchQuery.trim().length === 0) {
        setResults([]);
        setShowResults(false);
        return;
      }

      setShowResults(true);
      setIsLoading(true);

      try {
        const searchResults = await searchDocs({
          query: searchQuery,
          userUnits: user?.units || [],
          page: 1,
          perPage: 6,
        });

        setResults(searchResults);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    },
    [user?.units]
  );

  const handleFocus = () => {
    if (query.trim().length > 0) {
      setShowResults(true);
    }
  };

  const handleBlur = () => {
    // تاخیر برای اجازه کلیک روی نتایج
    setTimeout(() => {
      setShowResults(false);
    }, 200);
  };

  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchInputWrapper}>
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="🔍 جستجو در مستندات..."
          className={styles.searchInput}
        />
        {query && (
          <button
            className={styles.clearButton}
            onClick={() => {
              setQuery('');
              setResults([]);
              setShowResults(false);
            }}
            aria-label="پاک کردن جستجو"
          >
            ✕
          </button>
        )}
      </div>

      {showResults && (
        <div className={styles.resultsContainer}>
          {isLoading && (
            <div className={styles.loadingState}>
              <div className={styles.spinner}></div>
              <span>در حال جستجو...</span>
            </div>
          )}

          {!isLoading && results.length > 0 && (
            <div className={styles.resultsList}>
              {results.map((result, index) => (
                <a
                  key={result.document.id}
                  href={result.document.url}
                  className={styles.resultItem}
                  onClick={() => {
                    setQuery('');
                    setResults([]);
                    setShowResults(false);
                  }}
                >
                  <div className={styles.resultHeader}>
                    <h4 className={styles.resultTitle}>
                      {result.document.hierarchy.lvl0}
                    </h4>
                    {result.document.hierarchy.lvl1 && (
                      <span className={styles.resultSubtitle}>
                        / {result.document.hierarchy.lvl1}
                      </span>
                    )}
                  </div>

                  <p className={styles.resultContent}>
                    {result.highlight?.content?.snippet ? (
                      <div
                        dangerouslySetInnerHTML={{
                          __html: result.highlight.content.snippet,
                        }}
                      />
                    ) : (
                      result.document.content.substring(0, 120) + '...'
                    )}
                  </p>

                  {result.document.unit && (
                    <span className={styles.unitBadge}>
                      📌 {result.document.unit}
                    </span>
                  )}

                  <div className={styles.resultFooter}>
                    <span className={styles.resultIndex}>
                      نتیجه {index + 1}
                    </span>
                    <span className={styles.readMore}>
                      مطالعه بیشتر →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          {!isLoading && query.length > 0 && results.length === 0 && (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>😔</div>
              <h5>نتیجه‌ای یافت نشد</h5>
              <p>برای "{query}" نتیجه‌ای در دسترس شما وجود ندارد</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;