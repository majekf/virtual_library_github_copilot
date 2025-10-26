import React from 'react';
import Bookcase from './Bookcase';
import { useLibraryStore } from '../store/libraryStore';

const BookcaseSystem: React.FC = () => {
  const bookcases = useLibraryStore(state => state.bookcases);
  const books = useLibraryStore(state => state.books);

  console.log('BookcaseSystem render - bookcases:', bookcases);
  console.log('BookcaseSystem render - books:', books);

  if (!bookcases || bookcases.length === 0) {
    console.warn('No bookcases available');
    return null;
  }

  return (
    <group>
      {bookcases.map((bookcase) => {
        if (!bookcase || !bookcase.id) {
          console.warn('Invalid bookcase:', bookcase);
          return null;
        }
        return (
          <Bookcase key={bookcase.id} bookcase={bookcase} />
        );
      })}
    </group>
  );
};

export default BookcaseSystem;