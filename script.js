const typingPhrases = [
    'Web Developer',
    'AI Enthusiast',
    'Frontend Developer',
    'IT Student'
];

const typingElement = document.getElementById('typing');
let typeIndex = 0;
let charIndex = 0;
let typingForward = true;

function runTyping() {
    const currentPhrase = typingPhrases[typeIndex];
    if (typingForward) {
        charIndex += 1;
    } else {
        charIndex -= 1;
    }

    typingElement.textContent = currentPhrase.slice(0, charIndex);

    if (typingForward && charIndex === currentPhrase.length) {
        typingForward = false;
        setTimeout(runTyping, 1200);
        return;
    }

    if (!typingForward && charIndex === 0) {
        typingForward = true;
        typeIndex = (typeIndex + 1) % typingPhrases.length;
    }

    const speed = typingForward ? 120 : 45;
    setTimeout(runTyping, speed);
}

function handleScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    const revealPoint = window.innerHeight * 0.88;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < revealPoint) {
            element.classList.add('active');
        }
    });
}

function handleNavLinks() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            document.querySelectorAll('.nav-link').forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
            const navMenu = document.querySelector('.nav-links');
            navMenu.classList.remove('open');
        });
    });
}

function handleMobileMenu() {
    const menuButton = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');

    menuButton.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const overlay = document.getElementById('modalOverlay');
    const title = document.getElementById('modalTitle');
    const description = document.getElementById('modalDescription');
    const tech = document.getElementById('modalTech');
    const features = document.getElementById('modalFeatures');
    const github = document.getElementById('modalGithub');
    const live = document.getElementById('modalLive');
    const image = document.querySelector('.modal-image');

    const projects = {
        farmHands: {
            title: 'FARM HANDS',
            description: 'A platform that connects farmers with skilled labor during critical agricultural periods, helping improve efficiency and reduce downtime.',
            technologies: 'HTML, CSS, JavaScript, Firebase, Responsive Design',
            features: [
                'Worker registration and farmer requests',
                'Smart matching by skill and location',
                'Real-time notifications and scheduling',
            ],
            github: '#',
            live: '#',
            image: 'linear-gradient(135deg, rgba(56,189,248,0.25), rgba(14, 18, 38, 1))'
        },
        smartCart: {
            title: 'Smart Shopping Cart',
            description: 'An RFID-enabled automated checkout system designed to streamline supermarket billing and reduce manual scanning times.',
            technologies: 'Java, RFID, UI/UX Design, Embedded Systems',
            features: [
                'Automated item detection using RFID',
                'Real-time total calculation and billing',
                'User-friendly dashboard for store managers',
            ],
            github: '#',
            live: '#',
            image: 'linear-gradient(135deg, rgba(96, 165, 250, 0.2), rgba(3, 12, 28, 1))'
        },
        coconutAI: {
            title: 'Coconut Disease Detection',
            description: 'A deep learning application that detects coconut crop diseases from images and provides recommendations to support healthy yields.',
            technologies: 'Python, TensorFlow, OpenCV, Machine Learning',
            features: [
                'Image-based disease classification',
                'Model training and validation reporting',
                'Easy-to-use prediction workflow',
            ],
            github: '#',
            live: '#',
            image: 'linear-gradient(135deg, rgba(56, 189, 248, 0.16), rgba(15, 23, 42, 0.98))'
        }
    };

    const project = projects[projectId];
    if (!project) return;

    title.textContent = project.title;
    description.textContent = project.description;
    tech.textContent = project.technologies;
    features.innerHTML = project.features.map(item => `<li>${item}</li>`).join('');
    github.href = project.github;
    live.href = project.live;
    image.style.background = project.image;

    modal.classList.add('active');
    overlay.classList.add('active');
}

function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.getElementById('modalOverlay').classList.remove('active');
}

function bindProjectButtons() {
    const buttons = document.querySelectorAll('.project-btn');
    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            openProjectModal(button.dataset.project);
        });
    });

    document.getElementById('modalClose').addEventListener('click', closeProjectModal);
    document.getElementById('modalOverlay').addEventListener('click', closeProjectModal);
}

function hideLoader() {
    const loader = document.getElementById('loader');
    loader.classList.add('fade-out');
    setTimeout(() => loader.style.display = 'none', 800);
}

window.addEventListener('DOMContentLoaded', () => {
    runTyping();
    handleNavLinks();
    handleMobileMenu();
    bindProjectButtons();
    handleScrollReveal();
});

window.addEventListener('scroll', handleScrollReveal);
window.addEventListener('load', hideLoader);
