const stationData = {

    'The Spore': {
        name: 'The Spore',
        contentId: 'Spore-content',
        line: 'green-line',
        x: 48,
        y: 40,
        labelOffset: { x: 0, y: -30 }
    },
    'wynyard': {
        name: 'Site #1',
        contentId: 'wynyard-content',
        line: 'green-line',
        x: 35,
        y: 55,
        labelOffset: { x: 0, y: -30 }
    },
    'MrStoneBowl': {
        name: 'Mr Stone Bowl',
        contentId: 'chatswood-j2-7-content',
        line: 'pink-line',
        x: 32,
        y: 30,
        labelOffset: { x: 0, y: -30 }
    },
    'ashfield': {
        name: 'Site #2',
        contentId: 'ashfield-content',
        line: 'blue-line',
        x: 85,
        y: 40,
        labelOffset: { x: 0, y: -30 }
    },
};

let mapImage, stationOverlay, mapContainer, modalOverlay, modalContent, modalBody, modalClose;
let imageLoaded = false;

function initializeMap() {
    mapImage = document.getElementById('mapImage');
    stationOverlay = document.getElementById('stationOverlay');
    mapContainer = document.getElementById('mapContainer');
    modalOverlay = document.getElementById('modalOverlay');
    modalContent = document.getElementById('modalContent');
    modalBody = document.getElementById('modalBody');
    modalClose = document.getElementById('modalClose');

    initializeModal();

    const audio = document.getElementById('backgroundMusic');
    if (audio) {
        audio.volume = 0.3; // 30% volume
        audio.play().catch(e => console.log('Autoplay blocked'));
    }

    setTimeout(() => {
        createStations();
        imageLoaded = true;
        setTimeout(() => {
            startSite1Pulsing();
        }, 100);
    }, 50);

    window.addEventListener('resize', function() {
        if (imageLoaded) {
            updateStationPositions();
        }
    });
}

function initializeModal() {
    modalClose.addEventListener('click', closeModal);
    
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('show')) {
            closeModal();
        }
    });
}

function openModal(stationId) {
    const station = stationData[stationId];
    if (!station) return;
    if (stationId === 'wynyard') {
        stopSite1Pulsing();
    }

    // Fade in mycellium background ONLY for The Spore
    if (stationId === 'The Spore') {
        if (mapImage) {
            mapImage.classList.remove('faded-in-bg');
            mapImage.classList.add('fade-in-bg');
            setTimeout(() => {
                mapImage.classList.add('faded-in-bg');
            }, 10); // allow reflow
        }
    }

    const contentElement = document.getElementById(station.contentId);
    if (contentElement) {
        modalBody.innerHTML = contentElement.innerHTML;
        modalOverlay.classList.add('show');
    }
}

function closeModal() {
    modalOverlay.classList.remove('show');
    modalBody.innerHTML = '';
}

function createStations() {
    stationOverlay.innerHTML = '';

    Object.keys(stationData).forEach(stationId => {
        const station = stationData[stationId];
        
        const button = document.createElement('div');
        button.className = `station-button ${station.line}`;
        button.setAttribute('data-station', stationId);
        button.title = `Click to visit ${station.name}`;

        const label = document.createElement('div');
        label.className = 'station-label';
        label.textContent = station.name;
        
        button.addEventListener('click', function() {
            openModal(stationId);
        });

        stationOverlay.appendChild(button);
        stationOverlay.appendChild(label);
    });

    requestAnimationFrame(() => {
        updateStationPositions();
    });
}

function startSite1Pulsing() {
    const site1Button = stationOverlay.querySelector('[data-station="wynyard"]');
    if (site1Button) {
        site1Button.classList.add('pulse-active');
    }
}

function stopSite1Pulsing() {
    const site1Button = stationOverlay.querySelector('[data-station="wynyard"]');
    if (site1Button) {
        site1Button.classList.remove('pulse-active');
    }
}

function updateStationPositions() {
    if (!imageLoaded) return;

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    Object.keys(stationData).forEach(stationId => {
        const station = stationData[stationId];

        const x = (station.x / 100) * windowWidth;
        const y = (station.y / 100) * windowHeight;
        
        const button = stationOverlay.querySelector(`[data-station="${stationId}"]`);
        const label = button ? button.nextElementSibling : null;
        
        if (button) {
            button.style.left = `${x}px`;
            button.style.top = `${y}px`;
            
            const buttonSize = Math.max(10, windowWidth * 0.012);
            button.style.width = `${buttonSize}px`;
            button.style.height = `${buttonSize}px`;
        }
        
        if (label) {
            label.style.left = `${x + station.labelOffset.x}px`;
            label.style.top = `${y + station.labelOffset.y}px`;
            
            const fontSize = Math.max(8, windowWidth * 0.008);
            label.style.fontSize = `${fontSize}px`;
        }
    });
}

function updateStationPosition(stationId, x, y) {
    if (stationData[stationId]) {
        stationData[stationId].x = x;
        stationData[stationId].y = y;
        updateStationPositions();
        console.log(`Updated ${stationId} to ${x}%, ${y}%`);
    }
}

document.addEventListener('DOMContentLoaded', initializeMap);

window.updateStationPosition = updateStationPosition;