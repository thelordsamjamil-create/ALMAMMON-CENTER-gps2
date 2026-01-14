// نظام المصادقة
class AuthSystem {
    constructor() {
        this.users = [
            {
                id: 'admin-1',
                username: 'admin',
                password: 'admin123',
                role: 'admin',
                name: 'سام جميل القدسي',
                title: 'أخصائي العلاقات العامة',
                department: 'قسم العلاقات العامة',
                phone: '+963-XXX-XXXX',
                email: 'admin@mamoonmedical.com'
            },
            {
                id: 'emp-1',
                username: 'employee',
                password: '123456',
                role: 'employee',
                name: 'أحمد محمد',
                title: 'مندوب ميداني',
                department: 'قسم العلاقات العامة',
                phone: '+963-XXX-XXXX',
                area: 'دمشق'
            }
        ];
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        // نموذج الدخول
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // زر الخروج
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    async handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const role = document.getElementById('role').value;
        
        const success = await this.login(username, password, role);
        
        if (success) {
            mamoonSystem.showNotification(`مرحباً ${mamoonSystem.currentUser.name}!
            `, 'success');
        }
    }

    async login(username, password, role) {
        try {
            // التحقق من بيانات الدخول
            const user = this.authenticateUser(username, password, role);
            
            if (user) {
                mamoonSystem.currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(user));
                
                // إعادة التوجيه للوحة المناسبة
                setTimeout(() => {
                    if (user.role === 'admin') {
                        window.location.href = 'admin.html';
                    } else {
                        window.location.href = 'employee.html';
                    }
                }, 1000);
                
                return true;
            } else {
                mamoonSystem.showNotification('بيانات الدخول غير صحيحة', 'error');
                return false;
            }
        } catch (error) {
            mamoonSystem.showNotification('حدث خطأ في النظام', 'error');
            console.error('Login error:', error);
            return false;
        }
    }

    authenticateUser(username, password, role) {
        return this.users.find(user => 
            user.username === username && 
            user.password === password && 
            user.role === role
        );
    }

    logout() {
        mamoonSystem.currentUser = null;
        localStorage.removeItem('currentUser');
        mamoonSystem.showNotification('تم تسجيل الخروج بنجاح', 'info');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }

    getCurrentUser() {
        return mamoonSystem.currentUser;
    }
}

// إنشاء نظام المصادقة
const authSystem = new AuthSystem();
window.authSystem = authSystem;