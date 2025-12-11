function triggerBell() {
    const bell = document.getElementById('bellIcon');
    const badge = document.getElementById('badge');

    bell.classList.add('shake');

    setTimeout(() => {
        bell.classList.remove('shake');
    }, 600);


    let count = parseInt(badge.textContent);
    count++;
    badge.textContent = count;

    badge.style.animation = 'none';
    void badge.offsetWidth;
    badge.style.animation = 'pop 0.3s forwards';
}