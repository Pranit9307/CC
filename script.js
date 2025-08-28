// Blog Application JavaScript

class BlogApp {
    constructor() {
        this.blogData = {
            articles: [
                {
                    id: 1,
                    title: "The Future of Artificial Intelligence in 2024",
                    author: "Dr. Sarah Johnson",
                    category: "AI & Machine Learning",
                    content: "Artificial Intelligence continues to revolutionize industries across the globe. From healthcare diagnostics to autonomous vehicles, AI is becoming increasingly sophisticated and accessible. This comprehensive guide explores the latest developments in machine learning, neural networks, and the ethical implications of AI advancement. We'll dive deep into practical applications, emerging trends, and what businesses need to know to stay competitive in an AI-driven world.",
                    date: new Date('2024-08-15').toLocaleDateString(),
                    tags: ["AI", "Machine Learning", "Technology", "Future"],
                    likes: 42,
                    liked: false,
                    comments: [],
                    image: "https://myblimages.s3.ap-south-1.amazonaws.com/The+Future+of+Artificial+Intelligence+in+2024.jpg"  // Add image path
                },
                {
                    id: 2,
                    title: "Modern Web Development Best Practices and Trends",
                    author: "Mike Chen",
                    category: "Web Development",
                    content: "The web development landscape is evolving rapidly with new frameworks, tools, and methodologies emerging constantly. This article covers the essential practices every developer should know, including responsive design principles, performance optimization, accessibility standards, and the latest JavaScript frameworks. We'll also explore progressive web apps, serverless architecture, and how to build scalable, maintainable web applications that provide excellent user experiences across all devices.",
                    date: new Date('2024-08-20').toLocaleDateString(),
                    tags: ["JavaScript", "React", "Web Development", "Frontend"],
                    likes: 38,
                    liked: false,
                    comments: [],
                    image: "https://myblimages.s3.ap-south-1.amazonaws.com/Modern+Web+Development+Best+Practices+and+Trends.jpg"  // Add image path
                },
                {
                    id: 3,
                    title: "Cybersecurity in the Remote Work Era",
                    author: "Emily Rodriguez",
                    category: "Cybersecurity",
                    content: "As remote work becomes the new normal, cybersecurity challenges have evolved significantly. Organizations must adapt their security strategies to protect distributed workforces and cloud-based assets. This article provides a comprehensive overview of modern cybersecurity threats, including ransomware, phishing attacks, and insider threats. We'll discuss implementation strategies for zero-trust security models, multi-factor authentication, and employee training programs that can significantly reduce security risks.",
                    date: new Date('2024-08-25').toLocaleDateString(),
                    tags: ["Security", "Remote Work", "Privacy", "Enterprise"],
                    likes: 31,
                    liked: false,
                    comments: [],
                    image: "https://myblimages.s3.ap-south-1.amazonaws.com/Cybersecurity+in+the+Remote+Work+Era.jpg"  // Add image path
                },
                {
                    id: 4,
                    title: "Mobile App Development with React Native",
                    author: "David Kim",
                    category: "Mobile Development",
                    content: "React Native has emerged as a leading solution for cross-platform mobile development, allowing developers to create native mobile apps using JavaScript and React. This comprehensive guide covers the fundamentals of React Native development, including navigation, state management, and native module integration. We'll explore performance optimization techniques, testing strategies, and deployment processes for both iOS and Android platforms.",
                    date: new Date('2024-08-28').toLocaleDateString(),
                    tags: ["React Native", "Mobile", "Cross-platform", "JavaScript"],
                    likes: 25,
                    liked: false,
                    comments: [],
                    image: "https://myblimages.s3.ap-south-1.amazonaws.com/Mobile+App+Development+with+React+Native.jpg"  // Add image path
                },
                {
                    id: 5,
                    title: "Data Science and Analytics Turning Data into Insights",
                    author: "Dr. Lisa Wang",
                    category: "Data Science",
                    content: "In today's data-driven world, the ability to extract meaningful insights from vast amounts of information is crucial for business success. This article explores the data science pipeline, from data collection and cleaning to analysis and visualization. We'll cover statistical methods, machine learning algorithms, and popular tools like Python, R, and Tableau. Learn how to transform raw data into actionable insights that drive strategic decision-making.",
                    date: new Date('2024-08-30').toLocaleDateString(),
                    tags: ["Data Science", "Analytics", "Python", "Machine Learning"],
                    likes: 47,
                    liked: false,
                    comments: [],
                    image: "https://myblimages.s3.ap-south-1.amazonaws.com/Data+Science+and+Analytics+Turning+Data+into+Insights.jpg"  // Add image path
                }
            ],
            comments: [
                {
                    id: 1,
                    name: "Alex Thompson",
                    email: "alex@example.com",
                    content: "Excellent article! The insights on AI development are particularly valuable. I'm curious about the ethical implications you mentioned - could you elaborate on the regulatory challenges?",
                    date: new Date('2024-08-16').toLocaleDateString(),
                    articleId: 1,
                    articleTitle: "The Future of Artificial Intelligence in 2024"
                },
                {
                    id: 2,
                    name: "Jessica Parker",
                    email: "jessica@example.com",
                    content: "Thanks for sharing these web development trends. The section on performance optimization was really helpful. Have you tried the new React 18 features?",
                    date: new Date('2024-08-21').toLocaleDateString(),
                    articleId: 2,
                    articleTitle: "Modern Web Development: Best Practices and Trends"
                },
                {
                    id: 3,
                    name: "Robert Johnson",
                    email: "robert@example.com",
                    content: "Great overview of cybersecurity practices. Our company is implementing zero-trust architecture - any specific tools you'd recommend for monitoring?",
                    date: new Date('2024-08-26').toLocaleDateString(),
                    articleId: 3,
                    articleTitle: "Cybersecurity in the Remote Work Era"
                },
                {
                    id: 4,
                    name: "Maria Garcia",
                    email: "maria@example.com",
                    content: "The React Native guide is comprehensive! I'm just starting with mobile development and this gives me a clear roadmap. Thank you!",
                    date: new Date('2024-08-29').toLocaleDateString(),
                    articleId: 4,
                    articleTitle: "Mobile App Development with React Native"
                }
            ]
        };

        // ensure every article has an image property pointing to "<title>.jpg" in project root
        // (files must be in the same folder as index.html / script.js, e.g. d:\Cloud\The Future of Artificial Intelligence in 2024.jpg)
        this.blogData.articles = this.blogData.articles.map(a => {
            if (!a.image) {
                // use encodeURI to handle spaces and most special characters in filenames
                a.image = encodeURI(`./${a.title}.jpg`);
            }
            return a;
        });

        this.currentFilter = 'all';
        this.currentView = 'list';
        this.currentSort = 'newest';
        this.currentPage = 1;
        this.articlesPerPage = 3;
        this.nextArticleId = 6;
        this.nextCommentId = 5;
        this.isDarkMode = false;
        this.searchQuery = '';

        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
        this.updateStats();
    }

    bindEvents() {
        // Header buttons
        document.getElementById('darkModeToggle').addEventListener('click', () => this.toggleDarkMode());
        document.getElementById('searchToggle').addEventListener('click', () => this.toggleSearch());
        document.getElementById('searchBtn').addEventListener('click', () => this.handleSearch());
        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });

        // View controls
        document.getElementById('gridViewBtn').addEventListener('click', () => this.setView('grid'));
        document.getElementById('listViewBtn').addEventListener('click', () => this.setView('list'));
        document.getElementById('sortSelect').addEventListener('change', (e) => this.setSorting(e.target.value));

        // Article form
        document.getElementById('toggleNewArticle').addEventListener('click', () => this.toggleNewArticleForm());
        document.getElementById('articleForm').addEventListener('submit', (e) => this.handleNewArticle(e));
        document.getElementById('previewArticle').addEventListener('click', () => this.previewArticle());
        document.getElementById('saveDraft').addEventListener('click', () => this.saveDraft());

        // Comment form
        document.getElementById('commentForm').addEventListener('submit', (e) => this.handleNewComment(e));
        document.getElementById('clearComment').addEventListener('click', () => this.clearCommentForm());
        document.getElementById('showAllComments').addEventListener('click', () => this.showAllComments());
        document.getElementById('showRecentComments').addEventListener('click', () => this.showRecentComments());

        // Modal
        document.getElementById('closePreview').addEventListener('click', () => this.closeModal());
        document.getElementById('previewModal').addEventListener('click', (e) => {
            if (e.target.id === 'previewModal') this.closeModal();
        });
    }

    render() {
        this.renderArticles();
        this.renderComments();
        this.renderCategoryFilters();
        this.renderCategoriesList();
        this.renderPagination();
        this.populateCommentArticleSelect();
    }

    renderArticles() {
        const container = document.getElementById('articlesContainer');
        const filteredArticles = this.getFilteredArticles();
        const startIndex = (this.currentPage - 1) * this.articlesPerPage;
        const endIndex = startIndex + this.articlesPerPage;
        const paginatedArticles = filteredArticles.slice(startIndex, endIndex);

        // Update container class based on view
        container.className = this.currentView === 'grid' ? 'articles-grid' : 'articles-list';

        if (paginatedArticles.length === 0) {
            container.innerHTML = `
                <div class="no-articles">
                    <h3>📝 No articles found</h3>
                    <p>No articles match your current filters. Try adjusting your search criteria or create a new article!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = paginatedArticles.map(article => `
            <article class="article" data-id="${article.id}">
                <div class="article-image">
                    <img src="${article.image}" alt="${article.title}" onerror="this.onerror=null;this.src='./default-blog.jpg'">
                </div>
                <div class="article-header">
                    <div>
                        <h2 class="article-title">${article.title}</h2>
                        <div class="article-meta">
                            <span>👤 ${article.author}</span>
                            <span>📅 ${article.date}</span>
                            <span class="category-tag">${article.category}</span>
                        </div>
                        ${article.tags ? `<div class="article-tags">
                            ${article.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                        </div>` : ''}
                    </div>
                </div>
                <div class="article-content">
                    <p>${article.content.substring(0, 200)}${article.content.length > 200 ? '...' : ''}</p>
                </div>
                <div class="article-actions">
                    <div class="like-section">
                        <button class="like-btn ${article.liked ? 'liked' : ''}" onclick="blogApp.toggleLike(${article.id})">
                            ${article.liked ? '❤️' : '🤍'}
                        </button>
                        <span>${article.likes} likes</span>
                    </div>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                        <button class="btn btn-secondary" onclick="blogApp.viewComments(${article.id})">
                            💬 Comments (${this.getArticleCommentsCount(article.id)})
                        </button>
                        <button class="btn btn-primary" onclick="blogApp.readMore(${article.id})">
                            📖 Read More
                        </button>
                        <button class="btn btn-secondary" onclick="blogApp.shareArticle(${article.id})">
                            🔗 Share
                        </button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    renderComments() {
        const container = document.getElementById('commentsContainer');
        
        if (this.blogData.comments.length === 0) {
            container.innerHTML = `
                <div class="no-comments">
                    <h3>💬 No comments yet</h3>
                    <p>Be the first to share your thoughts on our articles!</p>
                </div>
            `;
            return;
        }

        const sortedComments = [...this.blogData.comments].sort((a, b) => 
            new Date(b.date) - new Date(a.date)
        );

        container.innerHTML = sortedComments.map(comment => `
            <div class="comment">
                <div class="comment-header">
                    <span class="comment-author">👤 ${comment.name}</span>
                    <span class="comment-date">📅 ${comment.date}</span>
                </div>
                <div class="comment-content">
                    <p>${comment.content}</p>
                </div>
                <div class="comment-article">
                    📄 Article: ${comment.articleTitle}
                </div>
            </div>
        `).join('');
    }

    renderCategoryFilters() {
        const container = document.getElementById('categoryFilters');
        const categories = [...new Set(this.blogData.articles.map(article => article.category))];
        
        const filtersHTML = [
            `<button class="category-btn ${this.currentFilter === 'all' ? 'active' : ''}" data-category="all">🌟 All Articles</button>`,
            ...categories.map(category => 
                `<button class="category-btn ${this.currentFilter === category ? 'active' : ''}" data-category="${category}">
                    ${this.getCategoryIcon(category)} ${category}
                </button>`
            )
        ].join('');

        container.innerHTML = filtersHTML;

        // Add event listeners
        container.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.currentFilter = e.target.dataset.category;
                this.currentPage = 1;
                this.render();
            });
        });
    }

    renderCategoriesList() {
        const container = document.getElementById('categoriesList');
        const categories = [...new Set(this.blogData.articles.map(article => article.category))];
        const categoryCounts = {};

        this.blogData.articles.forEach(article => {
            categoryCounts[article.category] = (categoryCounts[article.category] || 0) + 1;
        });

        container.innerHTML = categories.map(category => `
            <li class="category-item" data-category="${category}">
                <span>${this.getCategoryIcon(category)} ${category}</span>
                <span class="category-count">${categoryCounts[category]}</span>
            </li>
        `).join('');

        // Add event listeners
        container.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.currentFilter = e.currentTarget.dataset.category;
                this.currentPage = 1;
                this.render();
            });
        });
    }

    renderPagination() {
        const container = document.getElementById('pagination');
        const filteredArticles = this.getFilteredArticles();
        const totalPages = Math.ceil(filteredArticles.length / this.articlesPerPage);

        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }

        let paginationHTML = `
            <button class="pagination-btn" ${this.currentPage === 1 ? 'disabled' : ''} 
                    onclick="blogApp.goToPage(${this.currentPage - 1})">‹ Previous</button>
        `;

        for (let i = 1; i <= totalPages; i++) {
            paginationHTML += `
                <button class="pagination-btn ${i === this.currentPage ? 'active' : ''}" 
                        onclick="blogApp.goToPage(${i})">${i}</button>
            `;
        }

        paginationHTML += `
            <button class="pagination-btn" ${this.currentPage === totalPages ? 'disabled' : ''} 
                    onclick="blogApp.goToPage(${this.currentPage + 1})">Next ›</button>
        `;

        container.innerHTML = paginationHTML;
    }

    populateCommentArticleSelect() {
        const select = document.getElementById('commentArticle');
        select.innerHTML = `
            <option value="">Choose an article...</option>
            ${this.blogData.articles.map(article => 
                `<option value="${article.id}">${article.title}</option>`
            ).join('')}
        `;
    }

    getFilteredArticles() {
        let filtered = this.blogData.articles;

        // Filter by category
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(article => article.category === this.currentFilter);
        }

        // Filter by search query
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            filtered = filtered.filter(article => 
                article.title.toLowerCase().includes(query) ||
                article.content.toLowerCase().includes(query) ||
                article.author.toLowerCase().includes(query) ||
                article.tags.some(tag => tag.toLowerCase().includes(query))
            );
        }

        // Sort articles
        return this.sortArticles(filtered);
    }

    sortArticles(articles) {
        const sorted = [...articles];
        
        switch (this.currentSort) {
            case 'newest':
                return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
            case 'oldest':
                return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
            case 'title':
                return sorted.sort((a, b) => a.title.localeCompare(b.title));
            case 'author':
                return sorted.sort((a, b) => a.author.localeCompare(b.author));
            default:
                return sorted;
        }
    }

    getArticleCommentsCount(articleId) {
        return this.blogData.comments.filter(comment => comment.articleId === articleId).length;
    }

    getCategoryIcon(category) {
        const icons = {
            'AI & Machine Learning': '🤖',
            'Web Development': '💻',
            'Cybersecurity': '🔒',
            'Mobile Development': '📱',
            'Data Science': '📊',
            'DevOps': '⚙️'
        };
        return icons[category] || '📝';
    }

    updateStats() {
        document.getElementById('totalArticles').textContent = this.blogData.articles.length;
        document.getElementById('totalComments').textContent = this.blogData.comments.length;
        document.getElementById('totalCategories').textContent = 
            new Set(this.blogData.articles.map(article => article.category)).size;
    }

    // Event Handlers
    toggleDarkMode() {
        this.isDarkMode = !this.isDarkMode;
        document.body.classList.toggle('dark-mode');
        
        // Update specific elements to maintain readability
        const articleTitles = document.querySelectorAll('.article-title');
        const commentAuthors = document.querySelectorAll('.comment-author');
        const discussionHeaders = document.querySelectorAll('.comment-header, .discussion-header');
        
        if (this.isDarkMode) {
            articleTitles.forEach(title => title.style.color = '#000000ff');
            commentAuthors.forEach(author => author.style.color = '#000000ff');
            discussionHeaders.forEach(header => header.style.color = '#000000ff');
            
        } else {
            articleTitles.forEach(title => title.style.color = '#333333');
            commentAuthors.forEach(author => author.style.color = '#333333');
            discussionHeaders.forEach(header => header.style.color = '#333333');
        }
        
        const btn = document.getElementById('darkModeToggle');
        btn.textContent = this.isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
        this.showToast('Theme changed successfully!', 'success');
    }

    toggleSearch() {
        const container = document.getElementById('searchContainer');
        const input = document.getElementById('searchInput');
        container.classList.toggle('active');
        if (container.classList.contains('active')) {
            input.focus();
        } else {
            input.value = '';
            this.searchQuery = '';
            this.render();
        }
    }

    handleSearch() {
        const input = document.getElementById('searchInput');
        this.searchQuery = input.value.trim();
        this.currentPage = 1;
        this.render();
        this.showToast(`Found ${this.getFilteredArticles().length} articles`, 'info');
    }

    setView(view) {
        this.currentView = view;
        document.querySelectorAll('.view-controls .btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(view + 'ViewBtn').classList.add('active');
        this.render();
    }

    setSorting(sort) {
        this.currentSort = sort;
        this.currentPage = 1;
        this.render();
    }

    goToPage(page) {
        this.currentPage = page;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    toggleNewArticleForm() {
        const form = document.getElementById('newArticleForm');
        const btn = document.getElementById('toggleNewArticle');
        
        form.classList.toggle('active');
        btn.textContent = form.classList.contains('active') 
            ? '❌ Cancel' 
            : '✏️ Create Article';
    }

    handleNewArticle(e) {
        e.preventDefault();
        
        const title = document.getElementById('articleTitle').value;
        const author = document.getElementById('articleAuthor').value;
        const category = document.getElementById('articleCategory').value;
        const content = document.getElementById('articleContent').value;
        const tags = document.getElementById('articleTags').value
            .split(',')
            .map(tag => tag.trim())
            .filter(tag => tag);

        const newArticle = {
            id: this.nextArticleId++,
            title,
            author,
            category,
            content,
            date: new Date().toLocaleDateString(),
            tags,
            likes: 0,
            liked: false,
            comments: []
        };

        this.blogData.articles.unshift(newArticle);
        
        // Reset form and hide it
        document.getElementById('articleForm').reset();
        document.getElementById('newArticleForm').classList.remove('active');
        document.getElementById('toggleNewArticle').textContent = '✏️ Create Article';
        
        this.render();
        this.updateStats();
        this.showToast('Article published successfully! 🎉', 'success');
    }

    previewArticle() {
        const title = document.getElementById('articleTitle').value;
        const author = document.getElementById('articleAuthor').value;
        const category = document.getElementById('articleCategory').value;
        const content = document.getElementById('articleContent').value;
        const tags = document.getElementById('articleTags').value;

        if (!title || !content) {
            this.showToast('Please fill in title and content to preview', 'error');
            return;
        }

        const previewContent = `
            <article class="article">
                <div class="article-header">
                    <div>
                        <h2 class="article-title">${title}</h2>
                        <div class="article-meta">
                            <span>👤 ${author || 'Anonymous'}</span>
                            <span>📅 ${new Date().toLocaleDateString()}</span>
                            <span class="category-tag">${category}</span>
                        </div>
                        ${tags ? `<div class="article-tags">
                            ${tags.split(',').map(tag => `<span class="tag">#${tag.trim()}</span>`).join('')}
                        </div>` : ''}
                    </div>
                </div>
                <div class="article-content">
                    <p>${content}</p>
                </div>
            </article>
        `;

        document.getElementById('previewContent').innerHTML = previewContent;
        document.getElementById('previewModal').classList.add('active');
    }

    saveDraft() {
        const title = document.getElementById('articleTitle').value;
        const content = document.getElementById('articleContent').value;
        
        if (title || content) {
            // In a real app, this would save to localStorage or send to server
            this.showToast('Draft saved locally! 💾', 'success');
        } else {
            this.showToast('Nothing to save', 'error');
        }
    }

    handleNewComment(e) {
        e.preventDefault();
        
        const name = document.getElementById('commentName').value;
        const email = document.getElementById('commentEmail').value;
        const content = document.getElementById('commentContent').value;
        const articleId = parseInt(document.getElementById('commentArticle').value);

        if (!articleId) {
            this.showToast('Please select an article', 'error');
            return;
        }

        const article = this.blogData.articles.find(a => a.id === articleId);
        
        const newComment = {
            id: this.nextCommentId++,
            name,
            email,
            content,
            date: new Date().toLocaleDateString(),
            articleId,
            articleTitle: article.title
        };

        this.blogData.comments.unshift(newComment);
        
        document.getElementById('commentForm').reset();
        this.render();
        this.updateStats();
        this.showToast('Comment posted successfully! 💬', 'success');
    }

    clearCommentForm() {
        document.getElementById('commentForm').reset();
        this.showToast('Comment form cleared', 'info');
    }

    showAllComments() {
        this.renderComments();
        this.showToast('Showing all comments', 'info');
    }

    showRecentComments() {
        // Show only comments from last 7 days
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        
        const recentComments = this.blogData.comments.filter(comment => 
            new Date(comment.date) >= weekAgo
        );
        
        const container = document.getElementById('commentsContainer');
        if (recentComments.length === 0) {
            container.innerHTML = `
                <div class="no-comments">
                    <h3>📅 No recent comments</h3>
                    <p>No comments have been posted in the last 7 days.</p>
                </div>
            `;
        } else {
            container.innerHTML = recentComments.map(comment => `
                <div class="comment">
                    <div class="comment-header">
                        <span class="comment-author">👤 ${comment.name}</span>
                        <span class="comment-date">📅 ${comment.date}</span>
                    </div>
                    <div class="comment-content">
                        <p>${comment.content}</p>
                    </div>
                    <div class="comment-article">
                        📄 Article: ${comment.articleTitle}
                    </div>
                </div>
            `).join('');
        }
        
        this.showToast('Showing recent comments only', 'info');
    }

    closeModal() {
        document.getElementById('previewModal').classList.remove('active');
    }

    // Article interaction methods
    toggleLike(articleId) {
        const article = this.blogData.articles.find(a => a.id === articleId);
        if (article) {
            article.liked = !article.liked;
            article.likes += article.liked ? 1 : -1;
            this.render();
            this.showToast(article.liked ? 'Article liked! ❤️' : 'Like removed', 'success');
        }
    }

    viewComments(articleId) {
        const articleComments = this.blogData.comments.filter(comment => comment.articleId === articleId);
        const article = this.blogData.articles.find(a => a.id === articleId);
        
        if (articleComments.length > 0) {
            const commentsText = articleComments.map(c => 
                `${c.name} (${c.date}): ${c.content}`
            ).join('\n\n');
            
            alert(`Comments for "${article.title}":\n\n${commentsText}`);
        } else {
            alert(`No comments yet for "${article.title}"`);
        }
    }

    readMore(articleId) {
        const article = this.blogData.articles.find(a => a.id === articleId);
        if (article) {
            const modalContent = `
                <article class="article full">
                    <div class="article-image">
                        <img src="${article.image}" alt="${article.title}" onerror="this.onerror=null;this.src='./default-blog.jpg'">
                    </div>
                    <div class="article-header">
                        <h2 class="article-title">${article.title}</h2>
                        <div class="article-meta">
                            <span>👤 ${article.author}</span>
                            <span>📅 ${article.date}</span>
                            <span class="category-tag">${article.category}</span>
                        </div>
                    </div>
                    <div class="article-content">
                        <p>${article.content}</p>
                    </div>
                </article>
            `;
            document.getElementById('previewContent').innerHTML = modalContent;
            document.getElementById('previewModal').classList.add('active');
        }
    }

    shareArticle(articleId) {
        const article = this.blogData.articles.find(a => a.id === articleId);
        if (article) {
            const shareText = `Check out this article: "${article.title}" by ${article.author}`;
            // In a real app, this would use the Web Share API or create a shareable link
            alert(`Sharing: ${shareText}\n\nIn a real application, this would open a share dialog.`);
        }
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // Trigger reflow to ensure animation plays
        toast.offsetHeight;
        
        // Add visible class to start animation
        toast.classList.add('visible');
        
        // Remove toast after animation
        setTimeout(() => {
            toast.classList.remove('visible');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }
}

// Initialize the blog application
const blogApp = new BlogApp();

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BlogApp;
}