// 스무스 스크롤 기능
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 네비게이션 메뉴 활성화
function setActiveNavItem() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// 햄버거 메뉴 토글
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// 갤러리 아이템 클릭 이벤트
function setupGalleryEvents() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // 클릭 효과 추가
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
            }, 150);
            
            // 여기에 갤러리 확대 기능을 추가할 수 있습니다
            showGalleryModal(this);
        });
    });
}

// 갤러리 모달 표시 (간단한 버전)
function showGalleryModal(item) {
    const emoji = item.querySelector('.gallery-emoji').textContent;
    const title = item.querySelector('p').textContent;
    
    // 간단한 알림으로 대체 (실제로는 모달을 만들 수 있습니다)
    const message = `${title}\n${emoji}`;
    
    // 모바일에서는 alert, 데스크톱에서는 커스텀 알림
    if (window.innerWidth <= 768) {
        alert(message);
    } else {
        showCustomNotification(message);
    }
}

// 커스텀 알림 표시
function showCustomNotification(message) {
    // 기존 알림 제거
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-emoji">🍉</span>
            <p>${message}</p>
        </div>
    `;
    
    // 스타일 추가
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #e74c3c, #ff6b6b);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // 애니메이션
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 자동 제거
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// 레시피 카드 호버 효과
function setupRecipeCards() {
    const recipeCards = document.querySelectorAll('.recipe-card');
    
    recipeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 영양성분 카드 애니메이션
function animateNutritionCards() {
    const nutritionCards = document.querySelectorAll('.nutrition-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    nutritionCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// 수박 애니메이션 강화
function enhanceWatermelonAnimation() {
    const watermelonSlice = document.querySelector('.watermelon-slice');
    if (watermelonSlice) {
        // 마우스 움직임에 따른 애니메이션
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            watermelonSlice.style.transform = `translate(${x * 20}px, ${y * 20}px) rotate(${x * 10}deg)`;
        });
    }
}

// 스크롤 진행률 표시
function showScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(45deg, #e74c3c, #ff6b6b);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 스크롤 이벤트 리스너
    window.addEventListener('scroll', setActiveNavItem);
    
    // 햄버거 메뉴 이벤트
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // 갤러리 이벤트 설정
    setupGalleryEvents();
    
    // 레시피 카드 설정
    setupRecipeCards();
    
    // 영양성분 카드 애니메이션
    animateNutritionCards();
    
    // 수박 애니메이션 강화
    enhanceWatermelonAnimation();
    
    // 스크롤 진행률 표시
    showScrollProgress();
    
    // 네비게이션 링크 클릭 이벤트
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // 모바일에서 메뉴 닫기
            if (window.innerWidth <= 768) {
                const navMenu = document.querySelector('.nav-menu');
                const hamburger = document.querySelector('.hamburger');
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
    
    // 페이지 로드 애니메이션
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 페이지 로드 시 페이드인 효과
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// 윈도우 리사이즈 이벤트
window.addEventListener('resize', function() {
    // 모바일 메뉴가 열려있을 때 화면 크기가 변경되면 메뉴 닫기
    if (window.innerWidth > 768) {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        if (navMenu && hamburger) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// 키보드 접근성 개선
document.addEventListener('keydown', function(e) {
    // ESC 키로 모바일 메뉴 닫기
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        if (navMenu && hamburger) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
    
    // Enter 키로 갤러리 아이템 활성화
    if (e.key === 'Enter') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('gallery-item')) {
            focusedElement.click();
        }
    }
});