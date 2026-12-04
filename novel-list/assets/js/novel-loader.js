// novel-loader.js
document.addEventListener('DOMContentLoaded', () => {
    const novelGrid = document.getElementById('novel-list');
    
    // Data novel manual (karena JS di browser tidak bisa scan folder lokal tanpa backend/build step)
    // Di masa depan, ini bisa diganti dengan fetch ke API atau file JSON hasil build
    const novels = [
        {
            id: 'who-would-fall-in-love',
            title: 'Who Would Fall in Love?',
            description: 'Fan translation of the popular web novel.',
            cover: 'https://via.placeholder.com/300x450?text=Who+Would+Fall+In+Love',
            path: 'src/data/novels/who-would-fall-in-love/'
        }
    ];

    function renderNovels() {
        if (!novelGrid) return;
        
        novelGrid.innerHTML = novels.map(novel => `
            <article class="novel-card">
                <a href="reader.html?novel=${novel.id}">
                    <img src="${novel.cover}" alt="${novel.title}" class="card-img">
                </a>
                <div class="card-content">
                    <h3 class="card-title">${novel.title}</h3>
                    <p class="card-meta">Terjemahan Indonesia</p>
                    <a href="reader.html?novel=${novel.id}" class="nav-link" style="color: var(--primary-color); display: inline-block; margin-top: 10px;">Mulai Baca →</a>
                </div>
            </article>
        `).join('');
    }

    renderNovels();
});