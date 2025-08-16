// MovieFlix JavaScript Functionality

// Sample movie data
const movies = [
    {
        id: 1,
        title: "Avengers: Endgame",
        year: 2019,
        rating: 8.4,
        genre: "Action, Adventure, Drama",
        description: "Setelah peristiwa yang menghancurkan dari Avengers: Infinity War, alam semesta dalam reruntuhan. Dengan bantuan sisa Avengers, Bruce Banner bekerja untuk membalikkan kerusakan Thanos.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Avengers%3A%0AEndgame",
        duration: "181 min",
        director: "Anthony Russo, Joe Russo"
    },
    {
        id: 2,
        title: "Spider-Man: No Way Home",
        year: 2021,
        rating: 8.2,
        genre: "Action, Adventure, Fantasy",
        description: "Dengan identitas Spider-Man sekarang terungkap, Peter meminta bantuan Doctor Strange untuk membuat dunia melupakan bahwa dia adalah Spider-Man.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Spider-Man%3A%0ANo+Way+Home",
        duration: "148 min",
        director: "Jon Watts"
    },
    {
        id: 3,
        title: "The Batman",
        year: 2022,
        rating: 7.8,
        genre: "Action, Crime, Drama",
        description: "Batman berusaha untuk mengungkap korupsi di Gotham City dan membawa keadilan ke jalan-jalan yang gelap.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=The+Batman",
        duration: "176 min",
        director: "Matt Reeves"
    },
    {
        id: 4,
        title: "Black Panther: Wakanda Forever",
        year: 2022,
        rating: 7.2,
        genre: "Action, Adventure, Drama",
        description: "Rakyat Wakanda berjuang untuk melindungi rumah mereka dari campur tangan kekuatan dunia dan menghadapi tantangan baru.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Black+Panther%3A%0AWakanda+Forever",
        duration: "161 min",
        director: "Ryan Coogler"
    },
    {
        id: 5,
        title: "Top Gun: Maverick",
        year: 2022,
        rating: 8.3,
        genre: "Action, Drama",
        description: "Setelah lebih dari 30 tahun, Maverick masih mendorong batas sebagai salah satu pilot top Angkatan Laut.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Top+Gun%3A%0AMaverick",
        duration: "130 min",
        director: "Joseph Kosinski"
    },
    {
        id: 6,
        title: "Dune",
        year: 2021,
        rating: 8.0,
        genre: "Adventure, Drama, Sci-Fi",
        description: "Feature adaptation of Frank Herbert's science fiction novel about the son of a noble family entrusted with the protection of a desert planet.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Dune",
        duration: "155 min",
        director: "Denis Villeneuve"
    }
];

// Sample series data
const series = [
    {
        id: 1,
        title: "Stranger Things",
        year: 2016,
        rating: 8.7,
        genre: "Drama, Fantasy, Horror",
        description: "Ketika seorang anak muda menghilang, ibunya, seorang kepala polisi dan teman-temannya harus menghadapi kekuatan supernatural yang mengerikan.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Stranger+Things",
        seasons: 4,
        episodes: 34,
        creator: "The Duffer Brothers"
    },
    {
        id: 2,
        title: "Wednesday",
        year: 2022,
        rating: 7.8,
        genre: "Comedy, Crime, Fantasy",
        description: "Wednesday Addams mencoba menguasai kemampuan psikisnya yang muncul, menghentikan pembunuhan berdarah yang mengerikan.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Wednesday",
        seasons: 1,
        episodes: 8,
        creator: "Alfred Gough, Miles Millar"
    },
    {
        id: 3,
        title: "The Witcher",
        year: 2019,
        rating: 8.0,
        genre: "Action, Adventure, Drama",
        description: "Geralt of Rivia, seorang pemburu monster bermutasi, berjuang untuk menemukan tempatnya di dunia yang penuh dengan manusia yang lebih jahat.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=The+Witcher",
        seasons: 3,
        episodes: 24,
        creator: "Lauren Schmidt Hissrich"
    },
    {
        id: 4,
        title: "Money Heist",
        year: 2017,
        rating: 8.2,
        genre: "Action, Crime, Drama",
        description: "Seorang jenius kriminal yang dikenal sebagai 'The Professor' merencanakan pencurian terbesar dalam sejarah Spanyol.",
        image: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Money+Heist",
        seasons: 5,
        episodes: 41,
        creator: "Álex Pina"
    }
];

// DOM Elements
const featuredMoviesContainer = document.getElementById('featuredMovies');
const featuredSeriesContainer = document.getElementById('featuredSeries');
const searchInput = document.getElementById('searchInput');
const movieModal = document.getElementById('movieModal');
const movieModalTitle = document.getElementById('movieModalTitle');
const movieModalBody = document.getElementById('movieModalBody');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    displayMovies();
    displaySeries();
    setupEventListeners();
    addFadeInAnimation();
});

// Display movies in the featured section
function displayMovies() {
    featuredMoviesContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        featuredMoviesContainer.appendChild(movieCard);
    });
}

// Display series in the featured section
function displaySeries() {
    featuredSeriesContainer.innerHTML = '';
    
    series.forEach(show => {
        const seriesCard = createSeriesCard(show);
        featuredSeriesContainer.appendChild(seriesCard);
    });
}

// Create movie card element
function createMovieCard(movie) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6 col-sm-12 mb-4 fade-in';
    
    col.innerHTML = `
        <div class="movie-card" data-movie-id="${movie.id}">
            <img src="${movie.image}" alt="${movie.title}" class="img-fluid">
            <div class="movie-info">
                <h5 class="movie-title">${movie.title}</h5>
                <div class="movie-meta">
                    <span class="movie-rating">
                        <i class="fas fa-star me-1"></i>${movie.rating}
                    </span>
                    <span class="movie-year">${movie.year}</span>
                </div>
                <p class="movie-genre">${movie.genre}</p>
                <button class="btn watch-btn" onclick="showMovieDetails(${movie.id})">
                    <i class="fas fa-play me-2"></i>Nonton
                </button>
            </div>
        </div>
    `;
    
    return col;
}

// Create series card element
function createSeriesCard(show) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6 col-sm-12 mb-4 fade-in';
    
    col.innerHTML = `
        <div class="movie-card" data-series-id="${show.id}">
            <img src="${show.image}" alt="${show.title}" class="img-fluid">
            <div class="movie-info">
                <h5 class="movie-title">${show.title}</h5>
                <div class="movie-meta">
                    <span class="movie-rating">
                        <i class="fas fa-star me-1"></i>${show.rating}
                    </span>
                    <span class="movie-year">${show.year}</span>
                </div>
                <p class="movie-genre">${show.genre}</p>
                <p class="text-muted small mb-2">
                    <i class="fas fa-tv me-1"></i>${show.seasons} Season • ${show.episodes} Episode
                </p>
                <button class="btn watch-btn" onclick="showSeriesDetails(${show.id})">
                    <i class="fas fa-play me-2"></i>Nonton
                </button>
            </div>
        </div>
    `;
    
    return col;
}

// Show movie details in modal
function showMovieDetails(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;
    
    movieModalTitle.textContent = movie.title;
    movieModalBody.innerHTML = `
        <div class="row">
            <div class="col-md-4">
                <img src="${movie.image}" alt="${movie.title}" class="img-fluid rounded">
            </div>
            <div class="col-md-8">
                <h6 class="text-muted mb-2">${movie.year} • ${movie.duration}</h6>
                <p class="mb-3"><strong>Genre:</strong> ${movie.genre}</p>
                <p class="mb-3"><strong>Director:</strong> ${movie.director}</p>
                <p class="mb-3"><strong>Rating:</strong> 
                    <span class="badge bg-warning text-dark">
                        <i class="fas fa-star me-1"></i>${movie.rating}
                    </span>
                </p>
                <p class="mb-3">${movie.description}</p>
            </div>
        </div>
    `;
    
    const modal = new bootstrap.Modal(movieModal);
    modal.show();
}

// Show series details in modal
function showSeriesDetails(seriesId) {
    const show = series.find(s => s.id === seriesId);
    if (!show) return;
    
    movieModalTitle.textContent = show.title;
    movieModalBody.innerHTML = `
        <div class="row">
            <div class="col-md-4">
                <img src="${show.image}" alt="${show.title}" class="img-fluid rounded">
            </div>
            <div class="col-md-8">
                <h6 class="text-muted mb-2">${show.year} • ${show.seasons} Season • ${show.episodes} Episode</h6>
                <p class="mb-3"><strong>Genre:</strong> ${show.genre}</p>
                <p class="mb-3"><strong>Creator:</strong> ${show.creator}</p>
                <p class="mb-3"><strong>Rating:</strong> 
                    <span class="badge bg-warning text-dark">
                        <i class="fas fa-star me-1"></i>${show.rating}
                    </span>
                </p>
                <p class="mb-3">${show.description}</p>
            </div>
        </div>
    `;
    
    const modal = new bootstrap.Modal(movieModal);
    modal.show();
}

// Search functionality
function searchContent(query) {
    const allContent = [...movies, ...series];
    const filteredContent = allContent.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.genre.toLowerCase().includes(query.toLowerCase()) ||
        item.year.toString().includes(query)
    );
    
    // Clear current displays
    featuredMoviesContainer.innerHTML = '';
    featuredSeriesContainer.innerHTML = '';
    
    if (query.trim() === '') {
        // Show all content if search is empty
        displayMovies();
        displaySeries();
        return;
    }
    
    // Display filtered movies
    const filteredMovies = filteredContent.filter(item => movies.includes(item));
    filteredMovies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        featuredMoviesContainer.appendChild(movieCard);
    });
    
    // Display filtered series
    const filteredSeries = filteredContent.filter(item => series.includes(item));
    filteredSeries.forEach(show => {
        const seriesCard = createSeriesCard(show);
        featuredSeriesContainer.appendChild(seriesCard);
    });
    
    // Highlight search terms
    highlightSearchTerms(query);
}

// Highlight search terms in the displayed content
function highlightSearchTerms(query) {
    if (query.trim() === '') return;
    
    const titleElements = document.querySelectorAll('.movie-title');
    titleElements.forEach(element => {
        const text = element.textContent;
        const highlightedText = text.replace(
            new RegExp(query, 'gi'),
            match => `<span class="search-highlight">${match}</span>`
        );
        element.innerHTML = highlightedText;
    });
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', function(e) {
        e.preventDefault();
        searchContent(this.value);
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Active navigation highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Add fade-in animation to elements
function addFadeInAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = Math.random() * 0.5 + 's';
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.movie-card').forEach(card => {
        observer.observe(card);
    });
}

// Add loading state to buttons
function addLoadingState(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading me-2"></span>Loading...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

// Simulate video player functionality
function playVideo(contentId, contentType) {
    console.log(`Playing ${contentType}: ${contentId}`);
    // Here you would typically integrate with a video player
    alert(`Memulai pemutaran ${contentType} dengan ID: ${contentId}`);
}

// Add some interactive features
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('watch-btn')) {
        addLoadingState(e.target);
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = bootstrap.Modal.getInstance(movieModal);
        if (modal) {
            modal.hide();
        }
    }
});

// Add touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - could be used for next movie
            console.log('Swiped left');
        } else {
            // Swipe right - could be used for previous movie
            console.log('Swiped right');
        }
    }
}

// Add lazy loading for images
function lazyLoadImages() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages); 