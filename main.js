/* ===== Navigation Component ===== */

function getNavHTML() {
  return `
  <header class="site-header">
    <div class="nav-wrapper">
      <div class="site-logo">
        <a href="index.html">Lynnette Hersh</a>
      </div>
      <nav class="main-nav" aria-label="Main navigation">
        <ul>
          <li><a href="index.html">Welcome</a></li>
          <li>
            <button class="nav-toggle" aria-expanded="false">Experience <span class="nav-arrow">&#9660;</span></button>
            <ul class="dropdown">
              <li><a href="clinical.html">Clinical</a></li>
              <li><a href="research.html">Research</a></li>
              <li><a href="teaching.html">Teaching</a></li>
            </ul>
          </li>
          <li>
            <button class="nav-toggle" aria-expanded="false">Resources for Neurodivergent Clients <span class="nav-arrow">&#9660;</span></button>
            <ul class="dropdown">
              <li>
                <a href="about-neuroaffirming-care.html">About Neurodiversity-Affirming Care</a>
                <ul class="sub-dropdown">
                  <li><a href="accommodation-checklist.html">Accommodation Checklist</a></li>
                </ul>
              </li>
              <li>
                <button class="nav-toggle" aria-expanded="false">Advocacy and Community <span class="nav-arrow" style="font-size:0.5rem">&#9654;</span></button>
                <ul class="sub-dropdown">
                  <li><a href="global-advocacy.html">Global Advocacy Resources</a></li>
                  <li><a href="facebook-groups.html">Facebook Groups</a></li>
                  <li><a href="subreddits.html">Subreddits</a></li>
                  <li><a href="intersectional-spaces.html">Intersectional Spaces</a></li>
                  <li><a href="substance-use-recovery.html">Substance Use/Addiction Recovery Groups</a></li>
                  <li><a href="disclaimer.html">Disclaimer</a></li>
                </ul>
              </li>
              <li><a href="crisis-support.html">Crisis Support</a></li>
              <li><a href="planning.html">Planning and Organizational</a></li>
              <li><a href="strengths.html">Strengths</a></li>
            </ul>
          </li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </nav>
      <button class="hamburger" aria-label="Toggle navigation" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <div class="mobile-nav-overlay" id="mobileNav">
    <ul>
      <li><a href="index.html">Welcome</a></li>
      <li>
        <button class="mobile-toggle" onclick="toggleMobileSub(this)">Experience <span class="mobile-toggle-arrow">&#9654;</span></button>
        <ul class="mobile-sub">
          <li><a href="clinical.html">Clinical</a></li>
          <li><a href="research.html">Research</a></li>
          <li><a href="teaching.html">Teaching</a></li>
        </ul>
      </li>
      <li>
        <button class="mobile-toggle" onclick="toggleMobileSub(this)">Resources for Neurodivergent Clients <span class="mobile-toggle-arrow">&#9654;</span></button>
        <ul class="mobile-sub">
          <li><a href="about-neuroaffirming-care.html">About Neurodiversity-Affirming Care</a></li>
          <li><a href="accommodation-checklist.html">Accommodation Checklist</a></li>
          <li>
            <button class="mobile-toggle" onclick="toggleMobileSub(this)">Advocacy and Community <span class="mobile-toggle-arrow">&#9654;</span></button>
            <ul class="mobile-sub">
              <li><a href="global-advocacy.html">Global Advocacy Resources</a></li>
              <li><a href="facebook-groups.html">Facebook Groups</a></li>
              <li><a href="subreddits.html">Subreddits</a></li>
              <li><a href="intersectional-spaces.html">Intersectional Spaces</a></li>
              <li><a href="substance-use-recovery.html">Substance Use/Addiction Recovery Groups</a></li>
              <li><a href="disclaimer.html">Disclaimer</a></li>
            </ul>
          </li>
          <li><a href="crisis-support.html">Crisis Support</a></li>
          <li><a href="planning.html">Planning and Organizational</a></li>
          <li><a href="strengths.html">Strengths</a></li>
        </ul>
      </li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </div>
  `;
}

function getFooterHTML() {
  const year = new Date().getFullYear();
  return `
  <footer class="site-footer">
    <p>&copy; ${year} Lynnette Hersh. All rights reserved.</p>
  </footer>
  `;
}

/* ===== Initialize ===== */
document.addEventListener('DOMContentLoaded', function() {
  // Inject nav
  const navContainer = document.getElementById('nav-container');
  if (navContainer) {
    navContainer.innerHTML = getNavHTML();
  }

  // Inject footer
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) {
    footerContainer.innerHTML = getFooterHTML();
  }

  // Hamburger toggle
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function() {
      this.classList.toggle('active');
      mobileNav.classList.toggle('open');
      this.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
  }

  // Desktop dropdown toggles (for click support)
  document.querySelectorAll('.main-nav .nav-toggle').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const li = this.parentElement;
      const wasOpen = li.classList.contains('dropdown-open');
      // Close all
      document.querySelectorAll('.main-nav li.dropdown-open').forEach(function(el) {
        el.classList.remove('dropdown-open');
      });
      if (!wasOpen) {
        li.classList.add('dropdown-open');
      }
    });
  });

  // Close desktop dropdowns when clicking outside
  document.addEventListener('click', function() {
    document.querySelectorAll('.main-nav li.dropdown-open').forEach(function(el) {
      el.classList.remove('dropdown-open');
    });
  });

  // Highlight active page
  highlightActivePage();
});

/* ===== Mobile Sub-menu Toggle ===== */
function toggleMobileSub(btn) {
  const sub = btn.nextElementSibling;
  const arrow = btn.querySelector('.mobile-toggle-arrow');
  if (sub) {
    sub.classList.toggle('open');
  }
  if (arrow) {
    arrow.classList.toggle('open');
  }
}

/* ===== Highlight Active Page ===== */
function highlightActivePage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  // Desktop nav
  document.querySelectorAll('.main-nav a, .dropdown a, .sub-dropdown a').forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.closest('li').classList.add('active');
      // Also mark parent dropdown as active
      const parentDropdown = link.closest('.dropdown');
      if (parentDropdown) {
        parentDropdown.closest('li').classList.add('active');
      }
    }
  });
}
