class AcademyHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <nav class="navbar">
            <div class="nav-content liquid-glass">
                <div class="brand">
                    <a href="/" style="display: flex; align-items: center; text-decoration: none; color: inherit;">
                        <img src="/logo.png" alt="AfterPlot Logo" class="nav-logo">
                        <span>AfterPlot</span>
                    </a>
                </div>
                <div class="nav-links">
                    <a href="/#vision" class="nav-link">Vision</a>
                    <a href="/#programme" class="nav-link">Programme</a>
                    <a href="/about" class="nav-link">About</a>
                </div>
                <div class="nav-actions">
                    <a href="/onboarding" class="btn-enroll liquid-glass">Enroll Now</a>
                    <button class="mobile-toggle"><i data-lucide="menu"></i></button>
                </div>
            </div>
            <div class="mobile-menu-drawer liquid-glass">
                <button class="menu-close"><i data-lucide="x"></i></button>
                <div class="mobile-links">
                    <a href="/" class="mobile-link">Home</a>
                    <a href="/#vision" class="mobile-link">Vision</a>
                    <a href="/#programme" class="mobile-link">Programme</a>
                    <a href="/about" class="mobile-link">About Founders</a>
                    <a href="/onboarding" class="mobile-link accent">Enroll Now</a>
                </div>
            </div>
        </nav>
        `;
        // Re-initialize icons
        if (window.lucide) window.lucide.createIcons();
    }
}

class AcademyFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-brand">
                        <div class="brand">AfterPlot</div>
                        <p>The premier writing academy for young authors. Built by students, for students.</p>
                        <div class="social-links" style="margin-top: 24px; display: flex; gap: 16px;">
                            <a href="#" class="social-pill">Instagram</a>
                            <a href="#" class="social-pill">LinkedIn</a>
                        </div>
                    </div>
                    <div class="footer-links-group">
                        <div class="f-col">
                            <h5>Programmes</h5>
                            <a href="/mentorship">1-on-1 Mentorship</a>
                            <a href="/cohort">Author Cohort</a>
                            <a href="/lectures">Guest Lectures</a>
                            <a href="/authors">Author Collaboration</a>
                        </div>
                        <div class="f-col">
                            <h5>Academy</h5>
                            <a href="/about">About Founders</a>
                            <a href="/onboarding">Apply Now</a>
                            <a href="/terms">Terms of Service</a>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2026 AfterPlot. All Rights Reserved. Crafted with Plot and Ambition.</p>
                </div>
            </div>
        </footer>
        `;
    }
}

customElements.define('academy-header', AcademyHeader);
customElements.define('academy-footer', AcademyFooter);









