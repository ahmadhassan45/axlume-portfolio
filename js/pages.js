const Pages = (() => {

  function initHome() {
    Animations.initTextSplit();
    Animations.initProjectCardLinks();
  }

  function initProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    function renderProjects(filter) {
      const filtered = filter === 'all' ? projects : projects.filter(p => p.industryClass === filter);
      grid.innerHTML = '';
      filtered.forEach((project, index) => {
        const card = document.createElement('article');
        card.className = 'project-card';
        card.setAttribute('data-project', project.id);
        card.style.setProperty('--card-gradient', project.gradient);
        card.innerHTML = `
          <div class="project-card__image">
            <div class="project-card__overlay">
              <span class="project-card__cta">View Case Study</span>
            </div>
          </div>
          <div class="project-card__body">
            <span class="project-card__tag">${project.tag}</span>
            <h3 class="project-card__title">${project.title}</h3>
            <p class="project-card__description">${project.description}</p>
            <div class="project-card__metrics">
              <div class="project-card__metric">
                <span class="project-card__metric-value">${project.metrics[0].value}</span>
                <span class="project-card__metric-unit">${project.metrics[0].unit}</span>
                <span class="project-card__metric-label">${project.metrics[0].label}</span>
              </div>
              <div class="project-card__metric">
                <span class="project-card__metric-value">${project.metrics[1].value}</span>
                <span class="project-card__metric-unit">${project.metrics[1].unit}</span>
                <span class="project-card__metric-label">${project.metrics[1].label}</span>
              </div>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });
      Animations.initProjectCardLinks();
    }

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
        btn.classList.add('filter-btn--active');
        renderProjects(btn.getAttribute('data-filter'));
      });
    });

    renderProjects('all');
  }

  function initProjectDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id) {
      document.getElementById('projectTitle').textContent = 'Project not found';
      return;
    }

    const project = projects.find(p => p.id === id);
    if (!project) {
      document.getElementById('projectTitle').textContent = 'Project not found';
      return;
    }

    document.title = `${project.title} — Ahmad Hassan`;

    document.getElementById('projectIndustry').textContent = project.tag;
    document.getElementById('projectTitle').textContent = project.title;
    document.getElementById('projectDescription').textContent = project.description;
    document.getElementById('projectRole').textContent = project.role;
    document.getElementById('projectDuration').textContent = project.duration;
    document.getElementById('projectIndustryMeta').textContent = project.industry;

    const cover = document.getElementById('projectCover');
    cover.style.setProperty('--card-gradient', project.gradient);

    document.getElementById('projectChallenge').textContent = project.challenge;

    const stepsContainer = document.getElementById('projectProcessSteps');
    stepsContainer.innerHTML = '';
    project.process.forEach((step, index) => {
      const stepEl = document.createElement('div');
      stepEl.className = 'project-process__step';
      stepEl.innerHTML = `
        <span class="project-process__step-number">Step ${String(index + 1).padStart(2, '0')}</span>
        <h3 class="project-process__step-title">${step.title}</h3>
        <p class="project-process__step-description">${step.description}</p>
      `;
      stepsContainer.appendChild(stepEl);
    });

    const metricsContainer = document.getElementById('projectMetrics');
    metricsContainer.innerHTML = '';
    project.metrics.forEach(metric => {
      const metricEl = document.createElement('div');
      metricEl.className = 'project-metric-card';
      metricEl.innerHTML = `
        <span class="project-metric-card__value" data-count="${metric.value}">0</span>
        <span class="project-metric-card__unit">${metric.unit}</span>
        <span class="project-metric-card__label">${metric.label}</span>
      `;
      metricsContainer.appendChild(metricEl);
    });

    const currentIndex = projects.findIndex(p => p.id === id);
    const prevBtn = document.getElementById('prevProject');
    const nextBtn = document.getElementById('nextProject');

    if (currentIndex > 0) {
      const prev = projects[currentIndex - 1];
      prevBtn.href = `project.html?id=${prev.id}`;
    } else {
      prevBtn.style.display = 'none';
    }

    if (currentIndex < projects.length - 1) {
      const next = projects[currentIndex + 1];
      nextBtn.href = `project.html?id=${next.id}`;
    } else {
      nextBtn.style.display = 'none';
    }
  }

  function initAbout() {
  }

  function initContact() {
  }

  function initCommon() {
    Animations.initReveal();
    Animations.initStagger();
    Animations.initCounters();
    Animations.initMagnetic();
    Animations.initProjectCardLinks();
  }

  return {
    initHome,
    initProjects,
    initProjectDetail,
    initAbout,
    initContact,
    initCommon
  };
})();
