import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';
const SearchBar = ({ setResults }) => {
  const [input, setInput] = useState('');

  const fetchData = value => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        const result = data.filter(item => {
          return (
            value &&
            item &&
            item.name &&
            item.name.toLowerCase().includes(value)
          );
        });
        setResults(result);
      });
  };

  const handleChange = value => {
    setInput(value);
    fetchData(value);
  };
  return (
    <div className='search-box'>
      <input
        type='search'
        placeholder='search...'
        value={input}
        onChange={e => handleChange(e.target.value)}
      />
      <FaSearch id='search-icon' />
    </div>
  );
};

export default SearchBar;
