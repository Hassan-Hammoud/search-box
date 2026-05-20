import './App.css';
import SearchBar from './components/SearchBar/SearchBar';
import SearchResults from './components/SearchResults/SearchResults';

function App() {
  return (
    <div className='App'>
      <h1>Search</h1>
      <div className='container'>
        <SearchBar />
        <SearchResults />
      </div>
    </div>
  );
}

export default App;
