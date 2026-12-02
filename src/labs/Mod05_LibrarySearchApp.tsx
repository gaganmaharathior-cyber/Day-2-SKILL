import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 05: CONDITIONAL RENDERING & DYNAMIC LISTS WITH STABLE KEYS
// Full Working App: SJBIT College Library Book Finder
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. `.filter()` + `.map()` dynamically render matching books without
//    mutating the original `books` array.
// 2. Stable `key={book.id}` (NEVER `index`!) ensures each book's state
//    stays attached to the right book even when you remove the top book.
// 3. Conditional Rendering (`? :` and `&&`) shows a friendly Empty State
//    when `filteredBooks.length === 0`.
// ============================================================================

interface Book {
  id: string;
  title: string;
  author: string;
  available: boolean;
}

const INITIAL_BOOKS: Book[] = [
  { id: 'bk-101', title: 'Clean Code', author: 'Robert C. Martin', available: true },
  { id: 'bk-102', title: 'Learning React', author: 'Alex Banks', available: false },
  { id: 'bk-103', title: 'TypeScript Quickly', author: 'Yakov Fain', available: true },
  { id: 'bk-104', title: 'Data Structures in C', author: 'Reema Thareja', available: true }
];

export const Mod05_LibrarySearchApp: React.FC = () => {
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [search, setSearch] = useState<string>('');
  const [filter, setFilter] = useState<'ALL' | 'AVAILABLE' | 'BORROWED'>('ALL');

  // Derived filtered list (Never mutates `books`!)
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchesTab =
      filter === 'ALL' ||
      (filter === 'AVAILABLE' && book.available) ||
      (filter === 'BORROWED' && !book.available);
    return matchesSearch && matchesTab;
  });

  const toggleBorrow = (id: string) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, available: !b.available } : b))
    );
  };

  const removeBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Search + Filter Controls */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search book title or author..."
          style={{
            flex: 1,
            minWidth: '200px',
            padding: '9px 14px',
            borderRadius: '8px',
            border: '1px solid #94a3b8',
            fontSize: '13.5px'
          }}
        />

        {(['ALL', 'AVAILABLE', 'BORROWED'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: filter === tab ? '#2563eb' : '#ffffff',
              color: filter === tab ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: '12.5px',
              cursor: 'pointer'
            }}
          >
            {tab}
          </button>
        ))}

        <button
          onClick={() => {
            setBooks(INITIAL_BOOKS);
            setSearch('');
            setFilter('ALL');
          }}
          style={{
            padding: '8px 12px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#f8fafc',
            color: '#475569',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset
        </button>
      </div>

      {/* Conditional Rendering: Empty State vs List */}
      {filteredBooks.length === 0 ? (
        <div
          style={{
            padding: '26px',
            textAlign: 'center',
            backgroundColor: '#fffbeb',
            border: '1px dashed #f59e0b',
            borderRadius: '10px',
            color: '#92400e',
            fontWeight: 700
          }}
        >
          📚 No books match "{search}" under {filter}. Try clearing your search or clicking Reset!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px'
              }}
            >
              <div>
                <strong style={{ fontSize: '14.5px', color: '#0f172a' }}>
                  📖 {book.title}
                </strong>
                <div style={{ fontSize: '12.5px', color: '#64748b' }}>
                  by {book.author} &nbsp;|&nbsp;{' '}
                  <span
                    style={{
                      fontWeight: 800,
                      color: book.available ? '#16a34a' : '#d97706'
                    }}
                  >
                    {book.available ? '● Available' : '● Borrowed'}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => toggleBorrow(book.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: book.available ? '#2563eb' : '#16a34a',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {book.available ? 'Borrow Book' : 'Return Book'}
                </button>
                <button
                  onClick={() => removeBook(book.id)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: '#dc2626',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
