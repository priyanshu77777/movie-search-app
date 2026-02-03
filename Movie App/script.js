// ================= CONFIG =================
const API_KEY = "06cfde4613c6be9dbe4316defe22b56b";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

// ================= ELEMENTS =================
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const moviesContainer = document.getElementById("movies");

// ================= ENTER KEY SEARCH =================
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (query !== "") {
      searchMovie(query);
    }
  }
});

// ================= BUTTON SEARCH =================
searchBtn.addEventListener("click", function () {
  const query = searchInput.value.trim();
  if (query !== "") {
    searchMovie(query);
  }
});

// ================= SEARCH MOVIE =================
async function searchMovie(movieName) {
  moviesContainer.innerHTML = "<p class='loading'>Loading...</p>";

  const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${movieName}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayMovies(data.results);
  } catch (error) {
    moviesContainer.innerHTML = "<p>Error loading movies</p>";
    console.error(error);
  }
}

// ================= DISPLAY MOVIES =================
function displayMovies(movies) {
  moviesContainer.innerHTML = "";

  if (!movies || movies.length === 0) {
    moviesContainer.innerHTML = "<p>No movies found</p>";
    return;
  }

  movies.forEach(movie => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
      <img src="${
        movie.poster_path
          ? IMG_URL + movie.poster_path
          : "https://via.placeholder.com/300x450?text=No+Image"
      }" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>⭐ ${movie.vote_average || "N/A"}</p>
    `;

    movieCard.addEventListener("click", () => {
      showMovieDetails(movie);
    });

    moviesContainer.appendChild(movieCard);
  });
}

// ================= TRENDING MOVIES =================
async function fetchTrendingMovies() {
  moviesContainer.innerHTML = "<p class='loading'>Loading Trending Movies...</p>";

  const url = `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayMovies(data.results);
  } catch (error) {
    moviesContainer.innerHTML = "<p>Error loading trending movies</p>";
    console.error(error);
  }
}

// ================= MOVIE DETAILS (BASIC) =================
function showMovieDetails(movie) {
  alert(
    `${movie.title}\n\n⭐ Rating: ${movie.vote_average}\n\n${movie.overview}`
  );
}

// ================= LOAD ON START =================
window.addEventListener("load", fetchTrendingMovies);
