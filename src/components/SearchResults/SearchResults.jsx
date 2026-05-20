import './SearchResult.css';

const SearchResults = ({ results }) => {
  return (
    <div className='results'>
      {results.length > 0 && (
        <p className='result-count'>
          <b> {results.length} Posts</b> were found.
        </p>
      )}
      {results.map((result, id) => {
        return (
          <div
            key={id}
            className='result'
          >
            <h3>{result.name}</h3>
          </div>
        );
      })}
    </div>
  );
};

export default SearchResults;
