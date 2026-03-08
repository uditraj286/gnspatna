/* ===== SLIDER.JS — Testimonials & Calendar ===== */

document.addEventListener('DOMContentLoaded', () => {

  /* ======== Testimonial Slider ======== */
  const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.testimonial-dot');
  let currentSlide = 0;
  const totalSlides = document.querySelectorAll('.testimonial-slide').length;
  let autoPlayTimer;

  function goToSlide(index) {
    if (!track) return;
    currentSlide = index;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetAutoPlay();
    });
  });

  function nextSlide() {
    goToSlide((currentSlide + 1) % totalSlides);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(nextSlide, 5000);
  }

  if (totalSlides > 0) resetAutoPlay();

  /* ======== Academic Calendar ======== */
  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  const schoolEvents = {
    '2026-03-14': 'Holi Holiday',
    '2026-03-20': 'Annual Day Celebration',
    '2026-03-31': 'Final Examinations Begin',
    '2026-04-10': 'Parent-Teacher Meeting',
    '2026-04-14': 'Ambedkar Jayanti Holiday',
    '2026-04-30': 'Last Day of Session',
    '2026-05-01': 'Summer Vacation Begins',
    '2026-06-15': 'New Session Starts',
    '2026-06-21': 'International Yoga Day',
    '2026-07-04': 'Inter-House Competition',
    '2026-07-17': 'Muharram Holiday',
    '2026-08-15': 'Independence Day',
    '2026-08-19': 'Janmashtami Holiday',
    '2026-09-01': 'First Installment Fees Due',
    '2026-09-05': 'Teachers Day Celebration',
    '2026-09-15': 'Mid-Term Exams Begin',
    '2026-09-27': 'Parent Open House',
    '2026-10-02': 'Gandhi Jayanti Holiday',
    '2026-10-12': 'Dussehra Holiday',
    '2026-10-20': 'Diwali Vacation Begins',
    '2026-11-02': 'School Reopens',
    '2026-11-14': 'Children\'s Day',
    '2026-12-15': 'Science Exhibition',
    '2026-12-25': 'Christmas Holiday',
    '2026-01-15': 'Makar Sankranti Holiday',
    '2026-01-26': 'Republic Day Celebration',
    '2026-02-10': 'Pre-Board Exams Begin',
    '2026-02-14': 'Valentine\'s Day Celebration',
  };

  let calYear = 2026;
  let calMonth = new Date().getMonth();

  const calYearLabel = document.getElementById('calYear');
  const calGridHeader = document.getElementById('calGridHeader');
  const calDaysContainer = document.getElementById('calDays');
  const monthListItems = document.querySelectorAll('.month-list li');
  const calEventsContainer = document.getElementById('calEventsList');

  function renderCalendar() {
    if (!calDaysContainer) return;

    calYearLabel.textContent = calYear;
    calGridHeader.textContent = `${monthNames[calMonth]} ${calYear}`;

    /* Month list highlight */
    monthListItems.forEach((li, i) => {
      li.classList.toggle('active', i === calMonth);
    });

    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const today = new Date();

    let html = '';
    /* Empty cells before first day */
    for (let i = 0; i < firstDay; i++) {
      html += '<div class="cal-day empty"></div>';
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isToday = (d === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear());
      const isEvent = schoolEvents[dateStr];
      let cls = 'cal-day';
      if (isToday) cls += ' today';
      else if (isEvent) cls += ' event';
      html += `<div class="${cls}" title="${isEvent || ''}">${d}</div>`;
    }
    calDaysContainer.innerHTML = html;

    /* Events list */
    const monthEvents = Object.entries(schoolEvents)
      .filter(([date]) => {
        const [y, m] = date.split('-').map(Number);
        return y === calYear && m === calMonth + 1;
      })
      .sort(([a], [b]) => a.localeCompare(b));

    if (monthEvents.length === 0) {
      calEventsContainer.innerHTML = '<p style="font-size:.85rem;color:#9ca3af;">No events this month.</p>';
    } else {
      calEventsContainer.innerHTML = monthEvents.map(([date, title]) => {
        const day = parseInt(date.split('-')[2]);
        return `<div class="event-item">
          <div class="event-dot"></div>
          <div>
            <p>${title}</p>
            <div class="event-date">${monthNames[calMonth]} ${day}, ${calYear}</div>
          </div>
        </div>`;
      }).join('');
    }
  }

  /* Month list click */
  monthListItems.forEach((li, i) => {
    li.addEventListener('click', () => {
      calMonth = i;
      renderCalendar();
    });
  });

  /* Year navigation */
  const prevYear = document.getElementById('prevYear');
  const nextYear = document.getElementById('nextYear');
  if (prevYear) prevYear.addEventListener('click', () => { calYear--; renderCalendar(); });
  if (nextYear) nextYear.addEventListener('click', () => { calYear++; renderCalendar(); });

  renderCalendar();
});
