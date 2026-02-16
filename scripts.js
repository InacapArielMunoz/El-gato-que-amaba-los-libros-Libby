document.querySelectorAll('.book-option').forEach(option => {
    option.addEventListener('touchstart', () => {
        option.style.transform = 'translateY(-3px) scale(1.01)';
        option.style.borderColor = '#d4a373';
    });
    
    option.addEventListener('touchend', () => {
        setTimeout(() => {
            option.style.transform = 'translateY(0) scale(1)';
            option.style.borderColor = '#a67c52';
        }, 150);
    });
    
    option.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover)').matches) {
            option.style.transform = 'translateY(-5px) scale(1.02)';
            option.style.borderColor = '#d4a373';
        }
    });
    
    option.addEventListener('mouseleave', () => {
        if (window.matchMedia('(hover: hover)').matches) {
            option.style.transform = 'translateY(0) scale(1)';
            option.style.borderColor = '#a67c52';
        }
    });
});

function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

function selectAudiobook() {
    showLoading();
    
    setTimeout(() => {
        window.open('https://libbyapp.com/search/bibliotecasinacap/search/query-El%20gato%20que%20amaba%20los%20libros/page-1/8804514', '_blank');
        hideLoading();
    }, 1500);
}

function selectEbook() {
    showLoading();
    
    setTimeout(() => {
        window.open('https://libbyapp.com/search/bibliotecasinacap/search/query-El%20gato%20que%20amaba%20los%20libros/page-1/8348815', '_blank');
        hideLoading();
    }, 1500);
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.title').addEventListener('click', () => {
        const title = document.querySelector('.title');
        title.style.animation = 'none';
        setTimeout(() => {
            title.style.animation = 'fadeIn 1.5s ease-in-out';
        }, 100);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === '1') selectAudiobook();
        if (e.key === '2') selectEbook();
    });
});