/**
 * SelectedWorkSection.js
 * Selected Work header area and Projects showcase grid.
 * Closely matching reference image:
 * - Plain white header area with bold black title and muted subtitle.
 * - Seamless pale-blue organic graph grid starting below with a gentle fade.
 * - Alternating image-and-text rows:
 *     1. Sajag: thumbnail left, text right
 *     2. The Fear Between Us: text left, thumbnail right
 *     3. Munshiji: thumbnail left, text right
 * - Paper frame around 3:2 video aperture (#FAF8F0 warm ivory, subtle border & shadow).
 * - Decorative yellow tape, location pin, and snake stickers with exact visible proportions.
 * - Live HTML category tabs (pale lavender "System design", pale peach "Data storytelling").
 * - Clean sans-serif typography, inline marker highlights, and cobalt blue underlined links.
 */

export function createSelectedWorkSection() {
  // 1. Header Section (Plain White Background)
  const headerSection = document.createElement('section');
  headerSection.className = 'selected-work-header-section';
  headerSection.id = 'works';
  headerSection.setAttribute('aria-label', 'Selected Work Header');

  headerSection.innerHTML = `
    <div class="selected-work-header-container">
      <div class="selected-work-plane-wrapper" aria-hidden="true">
        <video class="selected-work-plane-video" autoplay muted loop playsinline aria-hidden="true">
          <source src="IMG_0135_dark.webm?v=31" type="video/webm">
        </video>
      </div>
      <h2 class="selected-work-title">Selected work</h2>
      <p class="selected-work-subtitle">Explorations in systems, stories, and everyday experiences.</p>
    </div>
  `;

  // 2. Projects Showcase Section (Repeating Pale-Blue Notebook Grid)
  const projectsSection = document.createElement('section');
  // is-two-up: laptop shows two compact cards per row (phone-style "See more…" details)
  projectsSection.className = 'projects-section is-two-up';
  projectsSection.id = 'projects';
  projectsSection.setAttribute('aria-label', 'Selected Projects Showcase');

  projectsSection.innerHTML = `
    <div class="projects-grid-fade" aria-hidden="true"></div>
    <div class="projects-container">
      <!-- Project 1: Sajag (Thumbnail Left, Text Right) -->
      <article class="project-row project-row-sajag" id="project-sajag" data-project-id="sajag">
        <div class="project-media-col">
          <div class="project-index-label" aria-hidden="true">01 / SAJAG</div>
          
          <div class="project-paper-frame">
            <!-- Decorative Yellow Tape (Upper-Left, ~ -20deg) -->
            <img class="tape-strip tape-upper-left" src="assets/yellow-tape.webp" alt="" aria-hidden="true" loading="lazy" />

            <!-- 3:2 Video Aperture -->
            <a href="/projects/sajag/" class="project-aperture-link" aria-label="Explore Sajag case study">
              <div class="project-video-aperture">
                <video class="project-video"
                       src="assets/projects/sajag/thumbnail_video_web.mp4"
                       autoplay
                       muted
                       loop
                       playsinline
                       preload="auto"
                       poster="assets/sajag_showcase_cover.webp">
                </video>
              </div>
            </a>

            <!-- Decorative Location Pin Sticker (Lower-Left edge) -->
            <img class="sticker-pin" src="assets/location-pin.webp" alt="" aria-hidden="true" loading="lazy" />

            <!-- Category Tab (Lower-Right overhang) -->
            <div class="category-tab tab-lavender" aria-hidden="true">
              <span>System design</span>
            </div>
          </div>
        </div>

        <div class="project-text-col">
          <h3 class="project-name">Sajag</h3>
          <p class="project-subheading">Everyday concerns. <br><span class="marker-highlight marker-lime">Collective action.</span></p>
          <p class="project-desc">Helping people raise civic concerns, find support, and stay informed about what happens next.</p>
          <div class="project-meta-details">
            <span class="project-meta-item">2026 · 4 weeks · Individual academic project</span>
            <span class="project-meta-item project-guidance"><span class="guidance-label">Guidance</span> Dr. Mamata Rao, Prof. Athul</span>
          </div>
          <div class="project-discipline-capsules" aria-label="Project disciplines">
            <span class="discipline-capsule capsule-lavender">Interaction design</span>
            <span class="discipline-capsule capsule-peach">UX design</span>
          </div>
          <div class="project-link-wrapper">
            <a href="/projects/sajag/" class="project-case-study-link" id="sajagExploreLink">
              <span>Version 1</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
            <a href="https://rushabhm-blip.github.io/Sajag_slide_show_presentation/#1" target="_blank" rel="noopener noreferrer" class="project-case-study-link" id="sajagPresentationLink">
              <span>Version 2 (updated)</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>

      <!-- Project 2: The Fear Between Us (Text Left, Thumbnail Right on Desktop) -->
      <article class="project-row project-row-fear" id="project-the-fear-between-us" data-project-id="the-fear-between-us">
        <div class="project-text-col">
          <h3 class="project-name">The Fear <br>Between Us</h3>
          <p class="project-subheading">Understanding <span class="marker-highlight marker-peach">beyond fear.</span></p>
          <p class="project-desc">An interactive data story exploring snakebite and our relationship with snakes in India.</p>
          <div class="project-meta-details">
            <span class="project-meta-item">2026 · 2 weeks · Individual academic project</span>
            <span class="project-meta-item project-guidance"><span class="guidance-label">Guidance</span> Amit Kapoor</span>
          </div>
          <div class="project-discipline-capsules" aria-label="Project disciplines">
            <span class="discipline-capsule capsule-lavender">Data visualisation</span>
            <span class="discipline-capsule capsule-mint">Scrollytelling</span>
          </div>
          <div class="project-link-wrapper">
            <a href="/projects/snakbite/" class="project-case-study-link" id="fearBetweenUsExploreLink">
              <span>Version 1</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
            <a href="https://rushabhm-blip.github.io/Snakebite_dataviz_India/" target="_blank" rel="noopener noreferrer" class="project-case-study-link" id="fearBetweenUsPresentationLink">
              <span>Version 2 (updated)</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="project-media-col">
          <div class="project-index-label" aria-hidden="true">02 / THE FEAR BETWEEN US</div>
          
          <div class="project-paper-frame">
            <!-- Decorative Yellow Tape (Upper-Right, ~ +18deg) -->
            <img class="tape-strip tape-upper-right" src="assets/yellow-tape.webp" alt="" aria-hidden="true" loading="lazy" />

            <!-- 3:2 Video Aperture -->
            <a href="/projects/snakbite/" class="project-aperture-link" aria-label="Explore The Fear Between Us case study">
              <div class="project-video-aperture">
                <video class="project-video"
                       src="assets/projects/snakbite/thumbnail_video_web.mp4"
                       autoplay
                       muted
                       loop
                       playsinline
                       preload="auto"
                       poster="assets/the_fear_between_us_artwork.webp">
                </video>
              </div>
            </a>

            <!-- Decorative Snake Sticker (Lower-Left edge) -->
            <img class="sticker-snake" src="assets/snake-sticker.webp" alt="" aria-hidden="true" loading="lazy" />

            <!-- Category Tab (Lower-Right overhang) -->
            <div class="category-tab tab-peach" aria-hidden="true">
              <span>Data storytelling</span>
            </div>
          </div>
        </div>
      </article>

      <!-- Project 3: Time Wanderers (Thumbnail Left, Text Right) -->
      <article class="project-row project-row-time-wanderers" id="project-time-wanderers" data-project-id="time-wanderers">
        <div class="project-media-col">
          <div class="project-index-label" aria-hidden="true">03 / TIME WANDERERS</div>
          
          <div class="project-paper-frame">
            <!-- Decorative Yellow Tape (Upper-Left, ~ -16deg) -->
            <img class="tape-strip tape-upper-left" src="assets/yellow-tape.webp" alt="" aria-hidden="true" loading="lazy" />

            <!-- 3:2 Media Aperture -->
            <a href="/projects/time-wanderers/" class="project-aperture-link" aria-label="Explore Time Wanderers case study">
              <div class="project-video-aperture" style="background-color: #0b0b0d;">
                <img class="project-thumbnail-img"
                     src="assets/projects/time-wanderers/slide_introducing.webp"
                     alt="Time Wanderers multimodal spatial museum experience"
                     loading="lazy"
                     style="width: 100%; height: 100%; object-fit: cover; display: block;" />
              </div>
            </a>

            <!-- Category Tab (Lower-Right overhang) -->
            <div class="category-tab tab-mint" aria-hidden="true">
              <span>Multimodal interaction</span>
            </div>
          </div>
        </div>

        <div class="project-text-col">
          <h3 class="project-name">Time Wanderers</h3>
          <p class="project-subheading">Discover the object. <br><span class="marker-highlight marker-lime">Travel through its history.</span></p>
          <p class="project-desc">A multimodal spatial museum experience exploring Indus Valley civilization through touchless gesture interaction, physical proximity, and contextual storytelling.</p>
          <div class="project-meta-details">
            <span class="project-meta-item">2026 · 4 weeks · Group project · Multimodal & Spatial Experience</span>
            <span class="project-meta-item project-guidance"><span class="guidance-label">Guidance</span> Dr. Mamata Rao, Prof. Athul</span>
          </div>
          <div class="project-discipline-capsules" aria-label="Project disciplines">
            <span class="discipline-capsule capsule-lavender">Multimodal interaction</span>
            <span class="discipline-capsule capsule-peach">Spatial computing</span>
            <span class="discipline-capsule capsule-mint">Museum experience</span>
          </div>
          <div class="project-link-wrapper">
            <a href="/projects/time-wanderers/" class="project-case-study-link" id="timeWanderersExploreLink">
              <span>Explore case study</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
            <a href="https://youtu.be/Yj909EQGlDs" target="_blank" rel="noopener noreferrer" class="project-case-study-link" id="timeWanderersVideoLink">
              <span>Watch video</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>

      <!-- Project 4: Munshiji (Text Left, Thumbnail Right on Desktop) -->
      <article class="project-row project-row-munshiji" id="project-munshiji" data-project-id="munshiji">
        <div class="project-text-col">
          <h3 class="project-name">Munshiji</h3>
          <p class="project-subheading">Small steps. Smarter money habits.</p>
          <p class="project-desc">Helping beginners learn about money, build saving habits, and invest with confidence.</p>
          <div class="project-meta-details">
            <span class="project-meta-item">2026 · 6 weeks · Individual academic project</span>
            <span class="project-meta-item project-guidance"><span class="guidance-label">Guidance</span> Dr. Mamata Rao, Prof. Jagriti Galphade</span>
          </div>
          <div class="project-discipline-capsules" aria-label="Project disciplines">
            <span class="discipline-capsule capsule-lavender">Interaction design</span>
            <span class="discipline-capsule capsule-peach">UX design</span>
          </div>
          <div class="project-link-wrapper">
            <a href="/projects/munshiji/" class="project-case-study-link" id="munshijiExploreLink">
              <span>Explore case study</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="project-media-col">
          <div class="project-index-label" aria-hidden="true">04 / MUNSHIJI</div>
          
          <div class="project-paper-frame">
            <!-- Decorative Yellow Tape (Upper-Right, ~ +18deg) -->
            <img class="tape-strip tape-upper-right" src="assets/yellow-tape.webp" alt="" aria-hidden="true" loading="lazy" />

            <!-- 3:2 Video Aperture -->
            <a href="/projects/munshiji/" class="project-aperture-link" aria-label="Explore Munshiji case study">
              <div class="project-video-aperture">
                <video class="project-video"
                       src="assets/projects/munshiji/thumbnail_video_web.mp4"
                       autoplay
                       muted
                       loop
                       playsinline
                       preload="auto"
                       poster="assets/projects/munshiji/thumbnail.webp">
                </video>
              </div>
            </a>

            <!-- Category Tab (Lower-Right overhang) -->
            <div class="category-tab tab-mint" aria-hidden="true">
              <span>System design</span>
            </div>
          </div>
        </div>
      </article>

      <!-- Project 5: Digital Fabrication (Thumbnail Left, Text Right on Desktop) -->
      <article class="project-row project-row-cooldice" id="project-cooldice" data-project-id="cooldice">
        <div class="project-media-col">
          <div class="project-index-label" aria-hidden="true">05 / DIGITAL FABRICATION</div>
          
          <div class="project-paper-frame">
            <!-- Decorative Yellow Tape (Upper-Left, ~ -16deg) -->
            <img class="tape-strip tape-upper-left" src="assets/yellow-tape.webp" alt="" aria-hidden="true" loading="lazy" />

            <!-- 3:2 Media Aperture -->
            <a href="/projects/digital-fabrication/" class="project-aperture-link" aria-label="Explore Digital Fabrication case study">
              <div class="project-video-aperture" style="background-color: #F8F0E3;">
                <img class="project-thumbnail-img"
                     src="assets/projects/cooldice/hero_thumbnail.webp"
                     alt="CoolDice gesture-controlled marble candy machine"
                     loading="lazy"
                     style="width: 100%; height: 100%; object-fit: contain; display: block; mix-blend-mode: multiply;" />
              </div>
            </a>

            <!-- Category Tab (Lower-Right overhang) -->
            <div class="category-tab tab-lavender" aria-hidden="true">
              <span>Tangible interaction</span>
            </div>
          </div>
        </div>

        <div class="project-text-col">
          <h3 class="project-name">Digital Fabrication</h3>
          <p class="project-subheading">A small gesture. <span class="marker-highlight marker-peach">A little magic.</span></p>
          <p class="project-desc">CoolDice explores how a touchless palm gesture sets a physical marble run in motion, rolls a digital dice, and dispenses a tangible candy reward.</p>
          <div class="project-meta-details">
            <span class="project-meta-item">2026 · 2 weeks · Individual academic project</span>
            <span class="project-meta-item project-guidance"><span class="guidance-label">Guidance</span> Allwin</span>
          </div>
          <div class="project-discipline-capsules" aria-label="Project disciplines">
            <span class="discipline-capsule capsule-lavender">Physical computing</span>
            <span class="discipline-capsule capsule-mint">Digital fabrication</span>
          </div>
          <div class="project-link-wrapper">
            <a href="/projects/digital-fabrication/" class="project-case-study-link" id="cooldiceExploreLink">
              <span>Explore case study</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>

      <!-- Project 6: Rilo (Text Left, Thumbnail Right on Desktop) -->
      <article class="project-row project-row-rilo" id="project-rilo" data-project-id="rilo">
        <div class="project-text-col">
          <h3 class="project-name">Rilo</h3>
          <p class="project-subheading">Ride in the loop. <span class="marker-highlight marker-peach">Together.</span></p>
          <p class="project-desc">A shared ride companion for group motorcycle rides: one plan, everyone visible, and quick signals from the first invite to the last stop.</p>
          <div class="project-meta-details">
            <span class="project-meta-item">2026 · Mobility app</span>
          </div>
          <div class="project-discipline-capsules" aria-label="Project disciplines">
            <span class="discipline-capsule capsule-lavender">Product design</span>
            <span class="discipline-capsule capsule-mint">Interaction design</span>
          </div>
          <div class="project-link-wrapper">
            <a href="/projects/rilo/" class="project-case-study-link" id="riloExploreLink">
              <span>Explore case study</span>
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="project-media-col">
          <div class="project-index-label" aria-hidden="true">06 / RILO</div>

          <div class="project-paper-frame">
            <!-- Decorative Yellow Tape (Upper-Right, ~ +18deg) -->
            <img class="tape-strip tape-upper-right" src="assets/yellow-tape.webp" alt="" aria-hidden="true" loading="lazy" />

            <!-- 3:2 Media Aperture -->
            <a href="/projects/rilo/" class="project-aperture-link" aria-label="Explore Rilo case study">
              <div class="project-video-aperture" style="background-color: #0C0E0D;">
                <video class="project-video"
                       src="assets/projects/rilo/thumbnail_video_web.mp4"
                       autoplay
                       muted
                       loop
                       playsinline
                       preload="auto"
                       poster="assets/projects/rilo/thumbnail_poster.webp"
                       aria-label="Illustration of three motorcycle riders travelling together along a winding road, with the Rilo logo and the line Everyone in the loop">
                </video>
              </div>
            </a>

            <!-- Category Tab (Lower-Right overhang) -->
            <div class="category-tab tab-mint" aria-hidden="true">
              <span>Mobility app</span>
            </div>
          </div>
        </div>
      </article>
    </div>
  `;

  // Phone-only extras (all hidden by CSS on larger screens):
  // - "01 / SELECTED WORK" label, category line above the title, short link names
  // - "See more…" toggle: description, meta and capsules stay tucked away until asked for
  const SHORT_LINK_LABELS = {
    'Explore case study': 'Case study',
    'Explore project': 'Case study',
    'Interactive demo': 'Live demo',
    'Watch video': 'Video',
    'Presentation': 'Slides',
    'Version 1': 'Version 1',
    'Version 2 (updated)': 'Version 2 (updated)'
  };

  projectsSection.querySelectorAll('.project-row').forEach((row, i) => {
    const textCol = row.querySelector('.project-text-col');
    const name = textCol && textCol.querySelector('.project-name');
    const subheading = textCol && textCol.querySelector('.project-subheading');
    if (!name || !subheading) return;

    const indexLabel = document.createElement('div');
    indexLabel.className = 'project-mobile-index';
    indexLabel.setAttribute('aria-hidden', 'true');
    indexLabel.innerHTML = `<span class="project-mobile-index-num">${String(i + 1).padStart(2, '0')}</span><span class="project-mobile-index-sep">/</span>Selected work`;
    row.insertBefore(indexLabel, row.firstElementChild);

    const tab = row.querySelector('.category-tab');
    if (tab) {
      const category = document.createElement('p');
      category.className = 'project-mobile-category';
      category.textContent = tab.textContent.trim();
      name.insertAdjacentElement('beforebegin', category);
    }

    textCol.querySelectorAll('.project-case-study-link').forEach(link => {
      const label = link.querySelector('span:not(.link-arrow)');
      const short = label && SHORT_LINK_LABELS[label.textContent.trim()];
      if (!short) return;
      label.classList.add('link-label-full');
      const mobileLabel = document.createElement('span');
      mobileLabel.className = 'link-label-short';
      mobileLabel.textContent = short;
      label.insertAdjacentElement('afterend', mobileLabel);
    });

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'project-details-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'See more…';
    subheading.insertAdjacentElement('afterend', toggle);

    toggle.addEventListener('click', () => {
      const expanded = row.classList.toggle('is-details-open');
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.textContent = expanded ? 'See less' : 'See more…';
      // Let the scroll-reveal pass pick up the newly visible blocks
      window.dispatchEvent(new Event('scroll'));
    });
  });

  // Ensure paper airplane doodle video autoplays reliably
  const planeVideo = headerSection.querySelector('.selected-work-plane-video');
  if (planeVideo) {
    planeVideo.muted = true;
    const tryPlay = () => {
      const playPromise = planeVideo.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy fallback: re-try on first user interaction
          window.addEventListener('click', () => planeVideo.play().catch(() => {}), { once: true });
          window.addEventListener('scroll', () => planeVideo.play().catch(() => {}), { once: true });
        });
      }
    };
    tryPlay();
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            tryPlay();
          }
        });
      }, { threshold: 0.15 });
      observer.observe(planeVideo);
    }
  }

  return {
    headerElement: headerSection,
    projectsElement: projectsSection
  };
}
