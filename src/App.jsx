

import { useState } from "react";
import "./App.css";
import movies_data from "./data/movies";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";

function App() {
  // State for selected movie
  const [selectedMovie, setSelectedMovie] = useState(null); //use state requires the variable and built in function
  //intially the value of selected movie is null because no movie is selected at the start
  // the exact name of variable should be used in the function to set the value of the variable. as the user selects the movie the value of the variable will be set to the selected movie and the modal will be displayed with the details of the selected movie
  //we check the value of the 'selectedMovie' variable to determine whether to display the modal or not. If the value is null, the modal will not be displayed. If the value is not null, the modal will be displayed with the details of the selected movie.we can use if and else statement or AND operator to check the value of the variable and display the modal accordingly(here we use AND)


  // State for search text. initially the value of search is empty string because no search is performed at the start. we store the value of the search text in this variable and use it to filter the movies based on the search text. we can use the filter function to filter the movies based on the search text and display the filtered movies in the movie cards. we can use the toLowerCase() function to convert the search text and movie details to lower case for case insensitive search. we can use the includes() function to check if the search text is present in the movie details or not. if it is present then we include that movie in the filtered movies array otherwise we exclude that movie from the filtered movies array. finally we display the filtered movies in the movie cards.
  const [search, setSearch] = useState(""); //if something changes in the search input field then the value of the search variable will be updated with the new value of the search input field and the filtered movies will be displayed in the movie cards. we can use the onChange event to update the value of the search variable with the new value of the search input field. we can use the value attribute to set the value of the search input field to the value of the search variable. this way we can keep track of the value of the search input field and use it to filter the movies based on the search text.
 //to add any string in by-default add in parameter of the useState function above

  // Filter movies based on search
  const filteredMovies = movies_data.filter((movie) => { //through filter method we pass the function which takes the movie as parameter and checks if the search text is present in the movie details or not. if it is present then we include that movie in the filtered movies array otherwise we exclude that movie from the filtered movies array. finally we display the filtered movies in the movie cards.
    const searchText = search.toLowerCase();

    return (    //we filter on the basis of parameters like name, genre, director and cast of the movie. if the search text is present in any of these parameters then we include that movie in the filtered movies array otherwise we exclude that movie from the filtered movies array. finally we display the filtered movies in the movie cards.
      movie.name.toLowerCase().includes(searchText) ||    //OR operator we are using to check through different staements
      movie.genre.toLowerCase().includes(searchText) ||   //toLowerCase function to get more accuracy for comparision in same case
      movie.director.toLowerCase().includes(searchText) ||
      movie.cast.toLowerCase().includes(searchText)
    );
  });

  return (
    <>
      <nav>
        <div className="logo">NETFLIX</div>

        <input
          type="text"
          className="search"
          placeholder="🔍 Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)} //the value of search is updated ,ref. line 18
        />
      </nav>

      <div className="container">
        <h2>Trending Now</h2>

        <div className="movies">
          {filteredMovies.length > 0 ? (  //we use ternary operator to check if the length of the filtered movies array is greater than 0 or not. if it is greater than 0 then we display the movie cards for the filtered movies otherwise we display the message "No movies found". we can use the map function to iterate through the array of filtered movies and display the movie cards for each movie.
            filteredMovies.map((movie) => ( //map function is used to iterate through the array of filtered movies and display the movie cards for each movie
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => setSelectedMovie(movie)}
              />
            ))
          ) : (
            <h2>No movies found</h2>
          )}
        </div>
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)} //onclick function is called then this anonymous function is called which sets the value of selected movie to null and the modal will be closed
        />
      )}
    </>
  );
}

export default App;
