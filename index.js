//generate stars
const starsContainer = document.getElementById('stars');
const starCount = 2000;

for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';

    //random position
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';

    //random size (1-3px)
    const size = Math.random() * 2 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';

    //random twinkle duration
    star.style.animationDuration = (Math.random() * 3 + 2) + 's';

    //random animation delay for variety
    star.style.animationDelay = Math.random() * 3 + 's';

    starsContainer.appendChild(star);
}

//earth takes 20 seconds to complete one orbit (365 days)
const EARTH_YEAR_DURATION = 20000; // milliseconds
const DAYS_PER_YEAR = 365;

let startTime = Date.now();

function updateClock() {
    const elapsed = Date.now() - startTime;

    //calculate total simulated days
    const totalDays = (elapsed / EARTH_YEAR_DURATION) * DAYS_PER_YEAR;

    //calculate years and remaining days
    const years = Math.floor(totalDays / DAYS_PER_YEAR);
    const days = Math.floor(totalDays % DAYS_PER_YEAR);

    //update display
    document.getElementById('time-display').textContent =
        `${years} year${years !== 1 ? 's' : ''} ${days} day${days !== 1 ? 's' : ''}`;

    requestAnimationFrame(updateClock);
}

updateClock();