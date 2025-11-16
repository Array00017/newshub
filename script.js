// API Configuration
const API_KEY = 'd3b7231315e94f598e6e4c29fb1ed197';
const BASE_URL = 'https://newsapi.org/v2';

// DOM Elements
const newsGrid = document.getElementById('newsGrid');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const errorMessage = document.getElementById('errorMessage');
const noResultsState = document.getElementById('noResultsState');
const categoryChips = document.querySelectorAll('.category-chip');
const heroSearchInput = document.getElementById('heroSearchInput');
const heroSearchBtn = document.getElementById('heroSearchBtn');
const themeToggle = document.getElementById('themeToggle');

// State
let currentCategory = 'general';
let currentSearchQuery = '';

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    fetchNews(currentCategory);
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Category chips
    categoryChips.forEach(chip => {
        chip.addEventListener('click', () => {
            categoryChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            
            currentCategory = chip.dataset.category;
            currentSearchQuery = '';
            heroSearchInput.value = '';
            fetchNews(currentCategory);
        });
    });
    
    // Search
    heroSearchBtn.addEventListener('click', performSearch);
    heroSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
}

// Perform Search
function performSearch() {
    const query = heroSearchInput.value.trim();
    if (query) {
        currentSearchQuery = query;
        // Remove active state from category chips when searching
        categoryChips.forEach(c => c.classList.remove('active'));
        fetchNews(null, query);
    }
}

// Fetch News
async function fetchNews(category = null, searchQuery = null) {
    showLoading();
    hideError();
    hideNoResults();
    
    try {
        let url;
        
        if (searchQuery) {
            url = `${BASE_URL}/everything?q=${encodeURIComponent(searchQuery)}&language=en&sortBy=publishedAt&pageSize=30&apiKey=${API_KEY}`;
        } else {
            url = `${BASE_URL}/top-headlines?country=us&category=${category}&pageSize=30&apiKey=${API_KEY}`;
        }
        
        console.log('Fetching news...');
        const response = await fetch(url);
        const data = await response.json();
        
        console.log('API Response:', data);
        
        if (response.ok && data.status === 'ok') {
            displayNews(data.articles);
        } else {
            const errorMsg = getErrorMessage(data);
            showError(errorMsg);
        }
    } catch (error) {
        console.error('Fetch error:', error);
        showError('Unable to connect to news service. Please check your internet connection and try again.');
    } finally {
        hideLoading();
    }
}

// Get Error Message
function getErrorMessage(data) {
    if (data.code === 'apiKeyInvalid') {
        return 'Invalid API key. Please check your NewsAPI configuration.';
    } else if (data.code === 'rateLimited') {
        return 'Rate limit exceeded. Please try again in a few moments.';
    } else if (data.code === 'apiKeyDisabled') {
        return 'API key has been disabled. Please check your NewsAPI account.';
    } else if (data.message) {
        return data.message;
    }
    return 'An unexpected error occurred. Please try again.';
}

// Display News
function displayNews(articles) {
    newsGrid.innerHTML = '';
    
    if (!articles || articles.length === 0) {
        showNoResults();
        return;
    }
    
    // Filter valid articles
    const validArticles = articles.filter(article => 
        article.urlToImage && 
        article.title !== '[Removed]' &&
        article.description &&
        article.source.name
    );
    
    if (validArticles.length === 0) {
        showNoResults();
        return;
    }
    
    validArticles.forEach(article => {
        const card = createNewsCard(article);
        newsGrid.appendChild(card);
    });
    
    // Animate cards on load
    animateCards();
}

// Create News Card
function createNewsCard(article) {
    const card = document.createElement('article');
    card.className = 'news-card';
    
    const publishedDate = formatDate(article.publishedAt);
    const description = truncateText(article.description, 150);
    
    card.innerHTML = `
        <div class="news-image-wrapper">
            <img src="${article.urlToImage}" 
                 alt="${article.title}" 
                 class="news-image"
                 loading="lazy"
                 onerror="this.parentElement.style.display='none'">
            <span class="news-category-badge">${article.source.name}</span>
        </div>
        <div class="news-content">
            <div class="news-meta">
                <span class="news-source">${article.source.name}</span>
                <span class="news-date">${publishedDate}</span>
            </div>
            <h2 class="news-title">${article.title}</h2>
            <p class="news-description">${description}</p>
            <a href="${article.url}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="read-more">
                Read full article
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
            </a>
        </div>
    `;
    
    // Make card clickable
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.read-more')) {
            window.open(article.url, '_blank', 'noopener,noreferrer');
        }
    });
    
    return card;
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffHours < 1) {
        return 'Just now';
    } else if (diffHours < 24) {
        return `${diffHours}h ago`;
    } else if (diffDays < 7) {
        return `${diffDays}d ago`;
    } else {
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
        });
    }
}

function truncateText(text, maxLength) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
}

function animateCards() {
    const cards = document.querySelectorAll('.news-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// State Management
function showLoading() {
    loadingState.classList.add('show');
    newsGrid.style.display = 'none';
    errorState.classList.remove('show');
    noResultsState.classList.remove('show');
}

function hideLoading() {
    loadingState.classList.remove('show');
    newsGrid.style.display = 'grid';
}

function showError(message) {
    errorMessage.textContent = message;
    errorState.classList.add('show');
    newsGrid.style.display = 'none';
    loadingState.classList.remove('show');
    noResultsState.classList.remove('show');
}

function hideError() {
    errorState.classList.remove('show');
}

function showNoResults() {
    noResultsState.classList.add('show');
    newsGrid.style.display = 'none';
    loadingState.classList.remove('show');
    errorState.classList.remove('show');
}

function hideNoResults() {
    noResultsState.classList.remove('show');
}

// Smooth scroll to top when category changes
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
