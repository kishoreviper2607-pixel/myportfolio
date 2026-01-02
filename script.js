// ===== INITIALIZE AOS ANIMATIONS =====
AOS.init({
    duration: 800,
    offset: 100,
    once: true,
    easing: 'ease-out'
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link based on scroll position
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== CONTACT FORM SUBMISSION =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Create a success message
    const successMsg = document.createElement('div');
    successMsg.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(99, 102, 241, 0.4);
        z-index: 10000;
        animation: slideDown 0.5s ease;
    `;
    successMsg.innerHTML = `
        <i class="fas fa-check-circle"></i> 
        <strong>Message Sent!</strong> Thank you for reaching out. I'll get back to you soon.
    `;
    
    document.body.appendChild(successMsg);
    
    // Reset form
    contactForm.reset();
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successMsg.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => successMsg.remove(), 500);
    }, 5000);
});

// ===== CHAT BOT FUNCTIONALITY =====
const chatFab = document.getElementById('chatFab');
const chatWidget = document.getElementById('chatWidget');
const chatToggle = document.getElementById('chatToggle');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const quickQuestions = document.querySelectorAll('.quick-question');

// Bot knowledge base
const botKnowledge = {
    skills: {
        response: "I'm proficient in <strong>HTML5, CSS3, JavaScript, and Python</strong>. I also have experience with <strong>Machine Learning, Azure Cloud, Neural Networks, IoT, Git, Databases, and RESTful APIs</strong>. I love building responsive web applications and AI-powered solutions!",
        followUp: "Would you like to know about my projects or education?"
    },
    projects: {
        response: "I've worked on some exciting projects:\n\n<strong>1. Emotional Speech Analysis</strong> - Using ML to identify emotions from audio\n\n<strong>2. Traffic Sign Classification</strong> - CNN-based system for autonomous vehicles\n\n<strong>3. Smart Traffic Management</strong> - IoT solution that won 2nd prize at PPG College!\n\nEach project combines my passion for AI and real-world problem solving.",
        followUp: "Want to know more about a specific project?"
    },
    contact: {
        response: "You can reach me at:\n\n📧 <strong>Email:</strong> myselfkishore26@gmail.com\n📱 <strong>Phone:</strong> +91 9994468743\n📍 <strong>Location:</strong> Namakkal, Tamil Nadu\n\nFeel free to connect on LinkedIn too!",
        followUp: "What's the best way for you to reach out?"
    },
    education: {
        response: "I'm currently pursuing my <strong>B.Tech in Information Technology</strong> from Hindusthan Institute of Technology (CGPA: 7.29).\n\nI've also completed:\n✅ Microsoft Fundamentals of Azure\n✅ Essentials of Web Development (Udemy)\n\nI'm passionate about continuous learning!",
        followUp: "Would you like to know about my certifications?"
    },
    certifications: {
        response: "I have certifications in:\n\n🎓 <strong>Microsoft Fundamentals of Azure</strong> - Cloud computing expertise\n🎓 <strong>Essentials of Web Development</strong> - Modern web technologies\n\nI also presented papers and won prizes at technical conferences!",
        followUp: "Interested in my skills or projects?"
    },
    experience: {
        response: "Beyond academics, I've:\n\n🏆 Won <strong>2nd prize</strong> for my IoT paper at PPG College\n🎤 Presented on <strong>Entrepreneurship in Web Development</strong>\n💻 Built multiple ML and web development projects\n☁️ Gained expertise in Azure cloud services",
        followUp: "What else would you like to know?"
    },
    default: {
        response: "That's an interesting question! I'm Kishore's AI assistant, and I can tell you about:\n\n• His <strong>skills</strong> and technical expertise\n• <strong>Projects</strong> he's worked on\n• His <strong>education</strong> and certifications\n• How to <strong>contact</strong> him\n\nWhat would you like to know?",
        followUp: ""
    }
};

// Toggle chat widget
chatFab.addEventListener('click', () => {
    chatWidget.classList.add('active');
    chatFab.classList.add('hidden');
    chatInput.focus();
});

chatToggle.addEventListener('click', () => {
    chatWidget.classList.remove('active');
    chatFab.classList.remove('hidden');
});

// Function to add message to chat
function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${isUser ? 'user' : 'robot'}"></i>
        </div>
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Function to get bot response
function getBotResponse(question) {
    const lowerQuestion = question.toLowerCase();
    
    // Check for keywords
    if (lowerQuestion.includes('skill') || lowerQuestion.includes('technology') || lowerQuestion.includes('tech stack')) {
        return botKnowledge.skills;
    } else if (lowerQuestion.includes('project') || lowerQuestion.includes('work') || lowerQuestion.includes('portfolio')) {
        return botKnowledge.projects;
    } else if (lowerQuestion.includes('contact') || lowerQuestion.includes('email') || lowerQuestion.includes('phone') || lowerQuestion.includes('reach')) {
        return botKnowledge.contact;
    } else if (lowerQuestion.includes('education') || lowerQuestion.includes('degree') || lowerQuestion.includes('college') || lowerQuestion.includes('university')) {
        return botKnowledge.education;
    } else if (lowerQuestion.includes('certificate') || lowerQuestion.includes('certification') || lowerQuestion.includes('course')) {
        return botKnowledge.certifications;
    } else if (lowerQuestion.includes('experience') || lowerQuestion.includes('achievement') || lowerQuestion.includes('award')) {
        return botKnowledge.experience;
    } else if (lowerQuestion.includes('hi') || lowerQuestion.includes('hello') || lowerQuestion.includes('hey')) {
        return {
            response: "Hello! 👋 I'm here to help you learn more about Kishore. What would you like to know? You can ask about his skills, projects, education, or how to contact him!",
            followUp: ""
        };
    } else if (lowerQuestion.includes('thank') || lowerQuestion.includes('thanks')) {
        return {
            response: "You're welcome! 😊 Is there anything else you'd like to know about Kishore?",
            followUp: ""
        };
    } else {
        return botKnowledge.default;
    }
}

// Handle quick questions
quickQuestions.forEach(button => {
    button.addEventListener('click', () => {
        const question = button.dataset.question;
        const response = botKnowledge[question];
        
        addMessage(button.textContent, true);
        
        setTimeout(() => {
            addMessage(response.response);
            if (response.followUp) {
                setTimeout(() => {
                    addMessage(response.followUp);
                }, 1000);
            }
        }, 500);
    });
});

// Handle chat input
function handleChatInput() {
    const question = chatInput.value.trim();
    
    if (question) {
        addMessage(question, true);
        chatInput.value = '';
        
        setTimeout(() => {
            const response = getBotResponse(question);
            addMessage(response.response);
            
            if (response.followUp) {
                setTimeout(() => {
                    addMessage(response.followUp);
                }, 1000);
            }
        }, 500);
    }
}

chatSend.addEventListener('click', handleChatInput);

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleChatInput();
    }
});

// ===== TYPING EFFECT FOR HERO SUBTITLE =====
const heroSubtitle = document.querySelector('.hero-subtitle');
const subtitleText = 'Full Stack Developer & AI Enthusiast';
let charIndex = 0;

function typeWriter() {
    if (charIndex < subtitleText.length) {
        heroSubtitle.textContent = subtitleText.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(typeWriter, 100);
    }
}

// Start typing effect after page loads
window.addEventListener('load', () => {
    setTimeout(() => {
        heroSubtitle.textContent = '';
        typeWriter();
    }, 1000);
});

// ===== PARALLAX EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroParticles = document.querySelector('.hero-particles');
    
    if (heroParticles) {
        heroParticles.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===== SKILL PILL ANIMATION ON HOVER =====
const skillPills = document.querySelectorAll('.skill-pill');

skillPills.forEach(pill => {
    pill.addEventListener('mouseenter', () => {
        pill.style.animation = 'none';
        setTimeout(() => {
            pill.style.animation = '';
        }, 10);
    });
});

// ===== DYNAMIC YEAR IN FOOTER =====
const currentYear = new Date().getFullYear();
const footer = document.querySelector('.footer p');
if (footer) {
    footer.innerHTML = `&copy; ${currentYear} Kishore T S. Crafted with <i class="fas fa-heart"></i> and innovation.`;
}

// ===== INTERSECTION OBSERVER FOR REVEAL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ===== CURSOR EFFECT (OPTIONAL) =====
const cursor = document.createElement('div');
cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid rgba(99, 102, 241, 0.5);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: 0.1s;
    display: none;
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// ===== ADD CSS ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('%c🚀 Portfolio Loaded Successfully! ', 'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; padding: 10px 20px; border-radius: 8px; font-size: 14px; font-weight: bold;');
console.log('%cBuilt with ❤️ by Kishore T S', 'color: #6366f1; font-size: 12px;');
