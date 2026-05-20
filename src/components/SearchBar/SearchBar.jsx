import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';
const SearchBar = () => {
  return (
    <div className='search-box'>
      <input
        type='search'
        placeholder='search...'
      />
      <FaSearch id='search-icon' />
    </div>
  );
};

export default SearchBar;
