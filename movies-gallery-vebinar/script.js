   const container = document.getElementById('movies');
    
    const movies = JSON.parse(localStorage.getItem('movies')) || [
      { id: 1, title: 'Inception', favourite: false, image: 'https://c8.alamy.com/comp/DBW2R3/inception-2010-leonardo-dicaprio-christopher-nolan-dir-016-moviestore-DBW2R3.jpg' },
      { id: 2, title: 'The Matrix', favourite: false, image: 'https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg' },
      { id: 3, title: 'Interstellar', favourite: false, image: 'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg' }
    ];

    function setAllMovies() {
      localStorage.setItem('movies', JSON.stringify(movies));
    }

    function getMovieListContainer() {
      container.innerHTML = '';

      movies.forEach(movie => {
        const movieElement = document.createElement('div');
        movieElement.className = 'movie';
        movieElement.innerHTML = `
          <img src="${movie.image}" alt="${movie.title}">
          <div class="content">
            <span class="${movie.favourite ? 'favourite' : ''}">${movie.title}</span>
            <div class="content-control">
                <button onclick="handleSaveToFavourites(${movie.id})">${movie.favourite ? 'Unfavourite' : 'Favourite'}</button>
                <button onclick="openModal(${movie.id})">Details</button>
            </div>
          </div>
        `;
        container.appendChild(movieElement);
      });
    }

    function handleSaveToFavourites(movieId) {
      const movie = movies.find(movie => movie.id === movieId);
      console.log(movie);
      if (movie) {
        movie.favourite = !movie.favourite; // !
        setAllMovies();
        getMovieListContainer();
      }
    }

    function openModal(movieId) {
      const modal = document.getElementById('modal');
      const overlay = document.getElementById('overlay');
      const movie = movies.find(m => m.id === movieId);
      if (movie) {
        modal.innerHTML = `
          <h2>${movie.title}</h2>
          <p>Favourite: ${movie.favourite ? 'Yes' : 'No'}</p>
          <button onclick="closeModal()">Close</button>
        `;
        modal.style.display = 'block';
        overlay.style.display = 'block';
      }
    }

    function closeModal() {
      document.getElementById('modal').style.display = 'none';
      document.getElementById('overlay').style.display = 'none';
    }

    getMovieListContainer();