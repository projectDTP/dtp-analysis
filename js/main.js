(function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');

    function activateTab(tabId) {
        panes.forEach(pane => pane.classList.remove('active'));
        tabButtons.forEach(btn => btn.classList.remove('active'));
        
        const activePane = document.getElementById(tabId);
        if (activePane) activePane.classList.add('active');
        
        const correspondingBtn = Array.from(tabButtons).find(btn => btn.getAttribute('data-tab') === tabId);
        if (correspondingBtn) correspondingBtn.classList.add('active');
        
        localStorage.setItem('activeDTMTab', tabId);
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            if (tabId) activateTab(tabId);
        });
    });

    const lastTab = localStorage.getItem('activeDTMTab');
    if (lastTab && document.getElementById(lastTab)) {
        activateTab(lastTab);
    }
})();