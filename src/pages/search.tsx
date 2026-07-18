import React, { useState } from 'react';
import Layout from '@theme/Layout';

interface Post {
  id:     number;
  title:  string;
  body:   string;
  userId: number;
}

export default function SearchPage() {
  const [query,   setQuery]   = useState<string>('');
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error,   setError]   = useState<string>('');
  const [searched, setSearched] = useState<boolean>(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResults([]);
    setSearched(true);

    try {
      const res  = await fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${encodeURIComponent(query)}`);

      if (!res.ok) throw new Error('Failed to fetch');

      const data: Post[] = await res.json();
      setResults(data);

    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Search" description="Search posts">
      <div style={styles.wrapper}>
        <h1 style={styles.title}>🔍 Search Posts</h1>

        <form onSubmit={handleSearch} style={styles.form}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for anything..."
            style={styles.input}
            autoFocus
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
              cursor:  loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {error && (
          <div style={styles.errorBox}>
            ⚠️ {error}
          </div>
        )}

        {!loading && searched && results.length === 0 && !error && (
          <p style={styles.noResult}>No results found for "<strong>{query}</strong>"</p>
        )}

        {results.length > 0 && (
          <div>
            <p style={styles.resultCount}>
              Found <strong>{results.length}</strong> results
            </p>
            <div style={styles.list}>
              {results.map((post) => (
                <div key={post.id} style={styles.card}>
                  <div style={styles.cardId}>#{post.id}</div>
                  <h3 style={styles.cardTitle}>{post.title}</h3>
                  <p style={styles.cardBody}>{post.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    maxWidth: '800px',
    margin:   '0 auto',
    padding:  '40px 20px',
  },
  title: {
    fontSize:     '32px',
    fontWeight:   '700',
    marginBottom: '24px',
  },
  form: {
    display:      'flex',
    gap:          '12px',
    marginBottom: '24px',
  },
  input: {
    flex:         1,
    padding:      '10px 16px',
    fontSize:     '16px',
    borderRadius: '8px',
    border:       '1px solid #ddd',
    outline:      'none',
  },
  button: {
    backgroundColor: '#2e86de',
    color:           '#fff',
    padding:         '10px 24px',
    border:          'none',
    borderRadius:    '8px',
    fontSize:        '16px',
    fontWeight:      '600',
  },
  errorBox: {
    backgroundColor: '#fff0f0',
    border:          '1px solid #ffcccc',
    borderRadius:    '8px',
    padding:         '12px 16px',
    color:           '#cc0000',
    marginBottom:    '16px',
  },
  noResult: {
    color:    '#888',
    fontSize: '16px',
  },
  resultCount: {
    color:        '#555',
    fontSize:     '14px',
    marginBottom: '16px',
  },
  list: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '16px',
  },
  card: {
    backgroundColor: '#fff',
    border:          '1px solid #e0e0e0',
    borderRadius:    '10px',
    padding:         '20px',
    boxShadow:       '0 2px 8px rgba(0,0,0,0.05)',
  },
  cardId: {
    fontSize:     '12px',
    color:        '#aaa',
    marginBottom: '6px',
  },
  cardTitle: {
    fontSize:     '16px',
    fontWeight:   '600',
    marginBottom: '8px',
    color:        '#1a1a2e',
    margin:       '0 0 8px 0',
  },
  cardBody: {
    fontSize:   '14px',
    color:      '#555',
    lineHeight: '1.6',
    margin:     0,
  },
};