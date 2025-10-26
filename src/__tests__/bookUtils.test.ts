import { describe, it, expect } from 'vitest';
import { validateBook, searchBooks } from '../utils/bookUtils';
import { Book } from '../types';

describe('Book Utils', () => {
  describe('validateBook', () => {
    it('should validate required fields', () => {
      const errors = validateBook({});
      expect(errors).toContain('Title is required');
      expect(errors).toContain('Author is required');
    });

    it('should pass valid book', () => {
      const book = {
        title: 'Test Book',
        author: 'Test Author'
      };
      const errors = validateBook(book);
      expect(errors).toHaveLength(0);
    });
  });

  describe('searchBooks', () => {
    const sampleBooks: Book[] = [
      {
        id: '1',
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        description: 'A classic novel',
        tags: ['fiction', 'classic'],
        coverUrl: '',
        coverGenerated: true,
        position: {
          bookcaseId: 'bc1',
          shelfIndex: 0,
          slotIndex: 0,
          rotation: 0
        },
        dimensions: { width: 0.03, height: 0.25, depth: 0.18 },
        createdAt: '2023-01-01',
        updatedAt: '2023-01-01'
      }
    ];

    it('should search by title', () => {
      const results = searchBooks(sampleBooks, 'gatsby');
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('The Great Gatsby');
    });

    it('should return all books for empty query', () => {
      const results = searchBooks(sampleBooks, '');
      expect(results).toHaveLength(1);
    });
  });
});