document.addEventListener('DOMContentLoaded', () => {
  const scheduleElement = document.getElementById('schedule');
  const searchInput = document.getElementById('search');
  let talks = [];

  fetch('/talks.json')
    .then(response => response.json())
    .then(data => {
      talks = data;
      renderSchedule(talks);
    });

  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredTalks = talks.filter(talk => 
      talk.category.some(cat => cat.toLowerCase().includes(searchTerm))
    );
    renderSchedule(filteredTalks);
  });

  function renderSchedule(talksToRender) {
    scheduleElement.innerHTML = '';
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0);

    talksToRender.forEach((talk, index) => {
      if (index === 3) {
        const lunchBreak = document.createElement('div');
        lunchBreak.className = 'break';
        const lunchStart = new Date(currentTime);
        const lunchEnd = new Date(currentTime.getTime() + 60 * 60 * 1000);
        lunchBreak.innerHTML = `Lunch Break (${formatTime(lunchStart)} - ${formatTime(lunchEnd)})`;
        scheduleElement.appendChild(lunchBreak);
        currentTime.setTime(currentTime.getTime() + 60 * 60 * 1000);
      }

      const talkElement = document.createElement('div');
      talkElement.className = 'talk';

      const talkStart = new Date(currentTime);
      const talkEnd = new Date(currentTime.getTime() + talk.duration * 60 * 1000);

      talkElement.innerHTML = `
        <div class="time">${formatTime(talkStart)} - ${formatTime(talkEnd)}</div>
        <h2>${talk.title}</h2>
        <div class="speakers">${talk.speakers.join(', ')}</div>
        <div class="description">${talk.description}</div>
        <div class="categories">
          ${talk.category.map(cat => `<span class="category">${cat}</span>`).join('')}
        </div>
      `;
      scheduleElement.appendChild(talkElement);

      currentTime.setTime(talkEnd.getTime() + 10 * 60 * 1000);
    });
  }

  function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
});
