// CloudDash Template v1.2.0 | ThemeForge | MIT License
// Minimal JavaScript for tab switching, section navigation, and search placeholder

(function () {
    'use strict';

    // ===== Tab Switching =====
    var currentTab = 'overview';

    var OVERVIEW_PILLS = [
        { label: 'Home', target: 'heroCard' },
        { label: 'Stats', target: 'statsGrid' },
        { label: 'Activity', target: 'activitySection' },
        { label: 'Team', target: 'teamSection' }
    ];

    var ANALYTICS_PILLS = [
        { label: 'Reports', target: 'reportsSection' }
    ];

    function initTabSwitching() {
        var tabBtns = document.querySelectorAll('.tab-switch-btn');

        tabBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var target = btn.dataset.tabTarget;
                if (target === currentTab) return;

                currentTab = target;

                // Update active state on buttons
                tabBtns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');

                // Show/hide sections based on data-tab
                var allSections = document.querySelectorAll('[data-tab]');
                allSections.forEach(function (section) {
                    var tabAttr = section.getAttribute('data-tab');
                    if (tabAttr === target) {
                        section.classList.remove('tab-hidden');
                    } else {
                        section.classList.add('tab-hidden');
                    }
                });

                // Update navigation pills
                updateSectionPills(target);
            });
        });

        // Initialize: hide analytics sections by default
        var allSections = document.querySelectorAll('[data-tab]');
        allSections.forEach(function (section) {
            if (section.getAttribute('data-tab') === 'analytics') {
                section.classList.add('tab-hidden');
            }
        });
    }

    function updateSectionPills(tab) {
        var pillsContainer = document.getElementById('sectionPills');
        if (!pillsContainer) return;

        var pillsData = (tab === 'analytics') ? ANALYTICS_PILLS : OVERVIEW_PILLS;

        pillsContainer.innerHTML = pillsData.map(function (pill, index) {
            var activeClass = index === 0 ? ' active' : '';
            return '<button class="section-pill' + activeClass + '" data-scroll-to="' + pill.target + '">' + pill.label + '</button>';
        }).join('');

        // Re-bind click handlers
        initSectionPills();
    }

    // ===== Section Pill Navigation =====
    function initSectionPills() {
        var pills = document.querySelectorAll('.section-pill');

        pills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                var targetId = pill.dataset.scrollTo;
                var targetEl = document.getElementById(targetId);

                // Update active state
                pills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');

                if (targetEl) {
                    var offset = 140;
                    var elementPosition = targetEl.getBoundingClientRect().top;
                    var offsetPosition = elementPosition + window.pageYOffset - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ===== Search Placeholder =====
    function initSearch() {
        var searchBtn = document.getElementById('searchBtn');
        var cityInput = document.getElementById('cityInput');

        if (searchBtn) {
            searchBtn.addEventListener('click', function () {
                var query = cityInput ? cityInput.value.trim() : '';
                if (query) {
                    alert('Search functionality placeholder.\nYou searched for: "' + query + '"');
                } else {
                    alert('Please enter a search term.');
                }
            });
        }

        if (cityInput) {
            cityInput.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') {
                    searchBtn.click();
                }
            });
        }
    }

    // ===== Initialize =====
    window.addEventListener('DOMContentLoaded', function () {
        initTabSwitching();
        initSectionPills();
        initSearch();
    });

})();
