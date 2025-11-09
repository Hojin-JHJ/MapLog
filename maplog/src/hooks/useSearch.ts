import {useState} from 'react';

type TCTIType = string | null;

function useSearch() {
  const [inputValue, setInputValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [tctiFilter, setTctiFilter] = useState<TCTIType>(null);

  const handleSearch = () => {
    console.log('b');
    setSearchQuery(inputValue);
  };

  return {
    inputValue,
    searchQuery,
    tctiFilter,
    setInputValue,
    handleSearch,
    setTctiFilter,
  };
}

export default useSearch;
