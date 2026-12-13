// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');

// Check for saved theme preference
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    
    if (document.body.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        localStorage.setItem('theme', 'light');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Project Data with image paths
const projectsData = {
    premid: [
        { name: 'Activity 101', desc: 'Shapes and Forms - Foundational geometry and volumetric exploration.', image: 'Activity 101 (Shapes and Forms 101).png', folder: 'premid' },
        { name: 'Activity 101', desc: 'Shapes and Forms - Foundational geometry and volumetric exploration.', image: 'Activity 101 (Shapes and Forms 101) prt2.png', folder: 'premid' },
        { name: 'Activity 102', desc: 'Working with Vanishing Points - One and two-point perspective techniques.', image: 'Activity 102 (Working with Vanishing Points).png', folder: 'premid' },
        { name: 'Activity 102', desc: 'Working with Vanishing Points - One and two-point perspective techniques.', image: 'Activity 102 (Working with Vanishing Points) prt 2.png', folder: 'premid' },
        { name: 'Activity 102', desc: 'Working with Vanishing Points - One and two-point perspective techniques.', image: 'Activity 102 (Working with Vanishing Points) prt 3.png', folder: 'premid' },
        { name: 'Activity 103', desc: 'Constructing Basic Forms - Cubes, cylinders, and pyramids.', image: 'Activity 103 (Constructing Basic Forms , Division & Multiplication).png', folder: 'premid' },
        { name: 'Activity 103', desc: 'Constructing Basic Forms - Cubes, cylinders, and pyramids.', image: 'Activity 103 (Constructing Basic Forms , Division & Multiplication) prt 2', folder: 'premid' },
        { name: 'Activity 103', desc: 'Constructing Basic Forms - Cubes, cylinders, and pyramids.', image: 'Activity 103 (Constructing Basic Forms , Division & Multiplication) prt 3', folder: 'premid' },
        { name: 'Activity 104', desc: 'Advanced Form Construction - Intersecting solids and complex shapes.', image: 'Activity 104 (Constructing Basic Forms , Division & Multiplication).png', folder: 'premid' },
        { name: 'Premid Exam', desc: 'Final premid assessment covering perspective systems and shading.', image: 'PREMID EXAM LAST PART', folder: 'premid' }
    ],
    midterm: [
        { name: 'Activity 104', desc: 'Perspective drawing of a modern architectural structure.', image: 'Activity 104 (Draw a Modern House ).png', folder: 'midterm' },
        { name: 'Activity 105', desc: 'Advanced digital drawing techniques in perspective.', image: 'Activity 105  Digital Drawing (Perspective Drawing 1,2 and 3).png', folder: 'midterm' },
        { name: 'Activity 105', desc: 'Advanced digital drawing techniques in perspective.', image: 'Activity 105  Digital Drawing (Perspective Drawing 1,2 and 3) prt 2.png', folder: 'midterm' },
        { name: 'Activity 105', desc: 'Advanced digital drawing techniques in perspective.', image: 'Activity 105  Digital Drawing (Perspective Drawing 1,2 and 3) prt 3.png', folder: 'midterm' },
        { name: 'Activity 106', desc: 'Digital Drawing (Modern House).', image: 'Activity 106  Digital Drawing (Modern House).png', folder: 'midterm' },
        { name: 'Midterm Exam - Last Part', desc: 'Comprehensive exam section covering advanced perspective grids, shadow projection, and spatial analysis.', image: 'MIDTERM (Last part).jpg', folder: 'midterm', }

        
        
    ],
    prefinal: [
        { name: 'Project Updates', desc: 'Initial draft version of 3D town layout with geometric foundations and urban blockouts.', image: '3D MODEL UPDATE.png', folder: 'Prefinal' },
        { name: 'Project Updates', desc: 'Initial draft version of 3D town layout with geometric foundations and urban blockouts.', image: '3D MODEL UPDATE FRONT.png', folder: 'Prefinal' },
        { name: 'Project Updates', desc: 'Initial draft version of 3D town layout with geometric foundations and urban blockouts.', image: '3D MODEL UPDATE SIDE.png', folder: 'Prefinal' },
        { name: 'TINKERCAD TUTORIAL', desc: 'Basic Task.', image: 'PROOF.png', folder: 'Prefinal' },
        { name: 'TINKERCAD TUTORIAL', desc: 'Basic Task.', image: 'PROOF 2.png', folder: 'Prefinal' },
        { name: 'DIGITAL MODERN HOUSE', desc: 'CREATE DIGITAL MODERN HOUSE USING TINKERCAD.', image: '3D MODEL(DIGITAL MODERN HOUSE).png', folder: 'Prefinal' },
        { name: 'DIGITAL MODERN HOUSE', desc: 'CREATE DIGITAL MODERN HOUSE USING TINKERCAD.', image: '3D MODEL( DIGITAL MODERN HOUSE) SIDE.png', folder: 'Prefinal' },
        { name: 'CREATE YOUR OWN LOGO', desc: 'TASK.', image: 'LOGO.jpg', folder: 'Prefinal' },
        { name: 'Activity Create your own building using TINKERCAD', desc: 'Original architectural design project - custom building with unique geometric features and personal creative style.', image: 'MY OWN BUILDING (2).png', folder: 'Prefinal' },
        { name: 'Prefinal Exam - Last Part', desc: 'Final segment of prefinal assessment: parametric transformations, advanced 3D compositions, and axonometric projections.', image: 'PREFINAL (Last part).jpg', folder: 'Prefinal' }
    ],
    final: [
        { name: '3D MODEL OF TOWN', desc: 'Complete detailed 3D town model featuring buildings, roads, trees, and environmental geometry. (Solo final project showcase)', image: '3D MODEL FINAL.png', folder: 'Finals' },
        { name: '3D MODEL OF TOWN', desc: 'Complete detailed 3D town model featuring buildings, roads, trees, and environmental geometry. (Solo final project showcase)', image: 'Screenshot (48).png', folder: 'Finals' },
        { name: '3D MODEL OF TOWN', desc: 'Complete detailed 3D town model featuring buildings, roads, trees, and environmental geometry. (Solo final project showcase)', image: 'Screenshot (49).png', folder: 'Finals' },
        { name: '3D MODEL OF TOWN', desc: 'Complete detailed 3D town model featuring buildings, roads, trees, and environmental geometry. (Solo final project showcase)', image: 'Screenshot (50).png', folder: 'Finals' },
        { name: '3D MODEL OF TOWN', desc: 'Complete detailed 3D town model featuring buildings, roads, trees, and environmental geometry. (Solo final project showcase)', image: 'Screenshot (53).png', folder: 'Finals' },
        { name: '3D MODEL OF TOWN', desc: 'Complete detailed 3D town model featuring buildings, roads, trees, and environmental geometry. (Solo final project showcase)', image: 'Screenshot (54).png', folder: 'Finals' },
        {name: '3D MODEL PROOF',  desc: 'Video proof of the complete 3D Town Project.',  video: '3D MODEL PROOF.mp4',  folder: 'Finals',  isVideo: true },
        { name: 'FINAL EXAM', desc: 'EXAM', image: 'Final Exam.jpg', folder: 'Finals' },
        { name: 'FINAL EXAM', desc: 'EXAM', image: 'Final Exam Part 2.jpg', folder: 'Finals' },
        { name: 'FINAL EXAM', desc: 'EXAM', image: 'Final Exam Part 3.jpg', folder: 'Finals' },
        { name: 'FINAL EXAM', desc: 'LAST PART', image: 'Final Exam Last Part.jpg', folder: 'Finals' }
    ]
};

// Store current project info for modal
let currentProject = null;

// Function to create project card HTML
function createProjectCard(project, term) {

    // VIDEO CARD
    if (project.isVideo) {
        return `
            <div class="project-card" data-project='${JSON.stringify(project)}'>
                <div class="project-image">
                    <video controls style="width:100%; height:auto;">
                        <source src="./images/${project.folder}/${project.video}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                </div>

                <div class="project-info">
                    <h3>${project.name}</h3>
                    <p>${project.desc}</p>
                </div>
            </div>
        `;
    }

    // IMAGE CARD
    const imagePath = `./images/${project.folder}/${project.image}`;

    return `
        <div class="project-card" data-project='${JSON.stringify(project)}'>
            <div class="project-image">
                <img src="${imagePath}" alt="${project.name}"
                onerror="this.onerror=null; this.parentElement.innerHTML=this.parentElement.innerHTML + '<div class=\\'image-placeholder\\'><i class=\\'fas fa-image\\'></i><span>${project.image} not found</span><span style=\\'font-size:10px\\'>Place image in: images/${project.folder}/</span></div>'; this.remove()">
            </div>

            <div class="project-info">
                <h3>${project.name}</h3>
                <p>${project.desc}</p>
            </div>
        </div>
    `;
}
// Function to render projects for a specific term
function renderProjects(term) {
    const container = document.getElementById('projects-container');
    const projects = projectsData[term];
    
    if (projects && projects.length > 0) {
        container.innerHTML = projects.map(project => createProjectCard(project, term)).join('');
    } else {
        container.innerHTML = '<div style="text-align: center; padding: 3rem; color: var(--text-secondary);">No projects available for this term yet.</div>';
    }
    
    // Add click handlers for project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const projectData = JSON.parse(card.dataset.project);
            openFullScreenModal(projectData);
        });
    });
}

// FULL SCREEN MODAL FUNCTIONS
const modal = document.getElementById('fullscreenModal');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalDesc = document.getElementById('modalDesc');
const closeModal = document.getElementById('closeModal');
const downloadBtn = document.getElementById('downloadImageBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const modalImageContainer = document.querySelector('.modal-image-container');

function openFullScreenModal(project) {
    currentProject = project;
    const imagePath = `./images/${project.folder}/${project.image}`;
    
    modalTitle.textContent = project.name;
    modalImage.src = imagePath;
    modalDesc.textContent = project.desc;
    
    // Handle image load error
    modalImage.onerror = () => {
        modalImage.src = '';
        modalImage.alt = 'Image not found';
        modalImageContainer.innerHTML = `
            <div class="image-placeholder" style="padding: 3rem;">
                <i class="fas fa-image" style="font-size: 4rem;"></i>
                <span>${project.image} not found</span>
                <span style="font-size: 12px;">Place image in: images/${project.folder}/</span>
            </div>
        `;
    };
    
    modalImage.onload = () => {
        // Reset container if error placeholder was shown
        if (modalImageContainer.innerHTML.includes('image-placeholder')) {
            modalImageContainer.innerHTML = '';
            modalImageContainer.appendChild(modalImage);
        }
    };
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeFullScreenModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
    // Exit fullscreen mode if active
    if (modalImageContainer.classList.contains('fullscreen-mode')) {
        modalImageContainer.classList.remove('fullscreen-mode');
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i> Full Screen';
    }
}

// Download image function
function downloadImage() {
    if (currentProject) {
        const imagePath = `./images/${currentProject.folder}/${currentProject.image}`;
        const link = document.createElement('a');
        link.href = imagePath;
        link.download = currentProject.image;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Toggle full screen for image
function toggleImageFullscreen() {
    modalImageContainer.classList.toggle('fullscreen-mode');
    if (modalImageContainer.classList.contains('fullscreen-mode')) {
        fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i> Exit Full Screen';
    } else {
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i> Full Screen';
    }
}

// Event listeners for modal
closeModal.addEventListener('click', closeFullScreenModal);
downloadBtn.addEventListener('click', downloadImage);
fullscreenBtn.addEventListener('click', toggleImageFullscreen);

// Close modal when clicking outside content
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeFullScreenModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeFullScreenModal();
    }
});

// Tab switching functionality
let currentTerm = 'premid';

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active tab
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update current term
        currentTerm = btn.dataset.term;
        
        // Render projects for selected term
        renderProjects(currentTerm);
    });
});

// Initialize with premid projects
renderProjects('premid');

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

// Scroll reveal animation
const revealElements = document.querySelectorAll('.about-card, .project-card');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial styles for reveal
revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Update active nav link on scroll
const sections = ['home', 'about', 'portfolio'];

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = sectionId;
            }
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add reveal class to section headers
const sectionHeaders = document.querySelectorAll('.section-header');
sectionHeaders.forEach(header => {
    header.style.opacity = '0';
    header.style.transform = 'translateY(20px)';
    header.style.transition = 'all 0.6s ease 0.2s';
});

const revealHeaders = () => {
    sectionHeaders.forEach(header => {
        const headerTop = header.getBoundingClientRect().top;
        if (headerTop < window.innerHeight - 100) {
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }
    });
};

window.addEventListener('scroll', revealHeaders);
revealHeaders();

// Handle window resize
window.addEventListener('resize', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.minHeight = '100vh';
    }
});

// Console log for setup
console.log('✓ Portfolio loaded with FULL SCREEN modal!');
console.log('✓ Click any activity to view full screen');
console.log('✓ Place your images in:');
console.log('  - images/premid/ (activity101.jpg, activity102.jpg, etc.)');
console.log('  - images/midterm/ (modern-house.jpg, perspective-drawing.jpg, digital-house.jpg)');
console.log('  - images/prefinal/ (3d-town.jpg)');
console.log('  - images/final/ (geometric-world.jpg, xr-display.jpg)');