document.addEventListener('DOMContentLoaded', function() {
    console.log('EvelX Forum loaded successfully!');
    
    
    initializeForum();
    
    
    addEventListeners();
});


function initializeForum() {
    loadCategories();
    loadRecentPosts();
    loadOnlineUsers();
}


function loadCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;

    categoriesGrid.innerHTML = '';
    
    forumData.categories.forEach(category => {
        const categoryCard = createCategoryCard(category);
        categoriesGrid.appendChild(categoryCard);
    });
}


function createCategoryCard(category) {
    const card = document.createElement('div');
    card.className = 'category-card';
    card.onclick = () => openCategory(category.id);
    
    card.innerHTML = `
        <div class="category-header">
            <div class="category-icon">
                <i class="${category.icon}"></i>
            </div>
            <div class="category-info">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
            </div>
        </div>
        <div class="category-stats">
            <div class="category-stat">
                <span class="number">${category.topics}</span>
                <span class="label">Темы</span>
            </div>
            <div class="category-stat">
                <span class="number">${category.posts}</span>
                <span class="label">Сообщения</span>
            </div>
        </div>
        <div class="last-post">
            <small>Последнее: <strong>${category.lastPost.title}</strong></small>
            <small>от ${category.lastPost.author} • ${category.lastPost.time}</small>
        </div>
    `;
    
    return card;
}


function loadRecentPosts() {
    const recentPosts = document.getElementById('recentPosts');
    if (!recentPosts) return;

    recentPosts.innerHTML = '';
    
    forumData.recentPosts.forEach(post => {
        const postCard = createPostCard(post);
        recentPosts.appendChild(postCard);
    });
}


function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.onclick = () => openPost(post.id);
    
    card.innerHTML = `
        <div class="post-header">
            <div>
                <h3 class="post-title">${post.title}</h3>
                <div class="post-meta">
                    <span><i class="fas fa-user"></i> ${post.author}</span>
                    <span><i class="fas fa-folder"></i> ${post.category}</span>
                    <span><i class="fas fa-clock"></i> ${post.time}</span>
                </div>
            </div>
            <div class="user-avatar">${post.avatar}</div>
        </div>
        <div class="post-content">
            ${post.content}
        </div>
        <div class="post-footer">
            <div class="post-stats">
                <span class="post-stat">
                    <i class="fas fa-eye"></i> ${post.views}
                </span>
                <span class="post-stat">
                    <i class="fas fa-reply"></i> ${post.replies}
                </span>
                <span class="post-stat">
                    <i class="fas fa-heart"></i> ${post.likes}
                </span>
            </div>
            <button class="btn btn-primary" onclick="event.stopPropagation(); replyToPost(${post.id})">
                Ответить
            </button>
        </div>
    `;
    
    return card;
}


function loadOnlineUsers() {
    const onlineUsers = document.getElementById('onlineUsers');
    if (!onlineUsers) return;

    onlineUsers.innerHTML = '';
    
    forumData.onlineUsers.forEach(user => {
        const userCard = createUserCard(user);
        onlineUsers.appendChild(userCard);
    });
}


function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'user-card';
    card.onclick = () => openUserProfile(user.name);
    
    card.innerHTML = `
        <div class="user-avatar">${user.avatar}</div>
        <div class="user-info">
            <h4>${user.name}</h4>
            <span class="user-status">${user.status}</span>
        </div>
    `;
    
    return card;
}


function addEventListeners() {

    window.onclick = function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    };


    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }


    const authForms = document.querySelectorAll('.auth-form');
    authForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAuthSubmit(this);
        });
    });
}


function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function showRegisterModal() {
    document.getElementById('registerModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function switchToRegister() {
    closeModal('loginModal');
    showRegisterModal();
}

function switchToLogin() {
    closeModal('registerModal');
    showLoginModal();
}


function openCategory(categoryId) {
    console.log(`Opening category ${categoryId}`);

    alert(`Открытие категории ${categoryId}. В полной версии здесь будет переход на страницу категории.`);
}

function openPost(postId) {
    console.log(`Opening post ${postId}`);

    alert(`Открытие поста ${postId}. В полной версии здесь будет переход на страницу поста.`);
}

function openUserProfile(username) {
    console.log(`Opening profile for ${username}`);

    alert(`Открытие профиля ${username}. В полной версии здесь будет переход на страницу пользователя.`);
}

function replyToPost(postId) {
    console.log(`Replying to post ${postId}`);

    alert(`Ответ на пост ${postId}. В полной версии здесь будет форма для ответа.`);
}


function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const query = searchInput.value.trim().toLowerCase();
    
    if (!query) {
        alert('Введите поисковый запрос');
        return;
    }
    

    const results = forumData.recentPosts.filter(post => 
        post.title.toLowerCase().includes(query) || 
        post.content.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query)
    );
    
    searchResults.innerHTML = '';
    
    if (results.length === 0) {
        searchResults.innerHTML = '<p>Ничего не найдено по запросу "' + query + '"</p>';
    } else {
        results.forEach(post => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
                <div class="post-card" onclick="openPost(${post.id})">
                    <h4>${post.title}</h4>
                    <p>${post.content.substring(0, 100)}...</p>
                    <small>Автор: ${post.author} • ${post.time}</small>
                </div>
            `;
            searchResults.appendChild(resultItem);
        });
    }
}


function handleAuthSubmit(form) {
    const formData = new FormData(form);
    const isLogin = form.closest('#loginModal') !== null;
    
    if (isLogin) {
        console.log('Login attempt');

        alert('Функция входа будет реализована в полной версии');
        closeModal('loginModal');
    } else {
        console.log('Registration attempt');

        alert('Функция регистрации будет реализована в полной версии');
        closeModal('registerModal');
    }
}


function formatTime(timestamp) {

    const now = new Date();
    const time = new Date(timestamp);
    const diff = now - time;
    
    if (diff < 60000) return 'только что';
    if (diff < 3600000) return Math.floor(diff / 60000) + ' мин. назад';
    if (diff < 86400000) return Math.floor(diff / 3600000) + ' ч. назад';
    return Math.floor(diff / 86400000) + ' дн. назад';
}

function updateOnlineCount() {

    const onlineCount = forumData.onlineUsers.length;
    const onlineElements = document.querySelectorAll('.online-count');
    onlineElements.forEach(el => {
        el.textContent = onlineCount;
    });
}


function startAutoRefresh() {
    setInterval(() => {

        loadRecentPosts();
        loadOnlineUsers();
        updateOnlineCount();
    }, 30000);
}


document.addEventListener('keydown', function(e) {

    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchModal').style.display = 'block';
        document.getElementById('searchInput').focus();
    }
    
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal[style*="block"]');
        if (openModal) {
            openModal.style.display = 'none';
        }
    }
});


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


function showLoading(element) {
    element.innerHTML = '<div class="loading">Загрузка...</div>';
}

function hideLoading() {
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(el => el.remove());
}


window.addEventListener('error', function(e) {
    console.error('Forum error:', e.error);
});


if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const loadTime = performance.now();
            console.log('Forum loaded in', Math.round(loadTime), 'ms');
        }, 0);
    });
}