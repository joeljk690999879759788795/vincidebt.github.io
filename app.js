/**
 * VinciDebt App.js
 * Core application functionality including email notifications and session management
 */

// ═══════════════════════════════════════════════════════════════
// EMAIL NOTIFICATION SYSTEM (Simulated)
// ═══════════════════════════════════════════════════════════════

class EmailNotificationSystem {
  constructor() {
    this.emailQueue = [];
    this.sentEmails = [];
    this.initializeSystem();
  }

  initializeSystem() {
    console.log('VinciDebt Email Notification System Initialized');
  }

  /**
   * Send email notification
   * In een echte implementatie zou dit naar een backend gaan
   */
  async sendEmail(emailData) {
    const email = {
      id: this._generateId(),
      to: emailData.to,
      subject: emailData.subject,
      message: emailData.message,
      timestamp: new Date().toISOString(),
      status: 'queued'
    };

    this.emailQueue.push(email);
    
    // Simulate sending delay
    setTimeout(() => {
      this._processEmail(email);
    }, 500);

    return email;
  }

  _processEmail(email) {
    email.status = 'sent';
    this.sentEmails.push(email);
    
    // Remove from queue
    const index = this.emailQueue.indexOf(email);
    if (index > -1) {
      this.emailQueue.splice(index, 1);
    }

    console.log(`Email sent: "${email.subject}" to ${email.to}`);
    this._showEmailNotification(email);
    this._logEmailToStorage(email);
  }

  _showEmailNotification(email) {
    const notif = document.createElement('div');
    notif.className = 'notification success';
    notif.innerHTML = `
      <strong>Email Sent</strong><br>
      <small>${email.to}</small>
    `;
    document.body.appendChild(notif);
    
    setTimeout(() => notif.remove(), 4000);
  }

  _logEmailToStorage(email) {
    try {
      const logs = JSON.parse(localStorage.getItem('emailLogs')) || [];
      logs.push(email);
      
      // Keep only last 50 emails
      if (logs.length > 50) {
        logs.shift();
      }
      
      localStorage.setItem('emailLogs', JSON.stringify(logs));
    } catch (e) {
      console.error('Error saving email log:', e);
    }
  }

  _generateId() {
    return 'email_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Get email history
   */
  getEmailHistory(userEmail = null) {
    let logs = JSON.parse(localStorage.getItem('emailLogs')) || [];
    
    if (userEmail) {
      logs = logs.filter(log => log.to === userEmail);
    }
    
    return logs.reverse(); // Most recent first
  }

  /**
   * Resend email
   */
  resendEmail(emailId) {
    const sentEmail = this.sentEmails.find(e => e.id === emailId);
    if (sentEmail) {
      return this.sendEmail({
        to: sentEmail.to,
        subject: `[RESENT] ${sentEmail.subject}`,
        message: sentEmail.message
      });
    }
  }
}

// Initialize global email system
window.emailSystem = new EmailNotificationSystem();

// ═══════════════════════════════════════════════════════════════
// SESSION MANAGEMENT
// ═══════════════════════════════════════════════════════════════

class SessionManager {
  constructor() {
    this.user = null;
    this.loadSession();
  }

  loadSession() {
    try {
      const stored = localStorage.getItem('user');
      if (stored) {
        this.user = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error loading session:', e);
    }
  }

  saveSession(userData) {
    this.user = userData;
    localStorage.setItem('user', JSON.stringify(userData));
  }

  isLoggedIn() {
    return this.user !== null;
  }

  getCurrentUser() {
    return this.user;
  }

  logout() {
    this.user = null;
    localStorage.removeItem('user');
  }

  updateUserData(updates) {
    if (this.user) {
      this.user = { ...this.user, ...updates };
      this.saveSession(this.user);
    }
  }
}

window.sessionManager = new SessionManager();

// ═══════════════════════════════════════════════════════════════
// NOTIFICATION HELPERS
// ═══════════════════════════════════════════════════════════════

/**
 * Send email notification (wrapper for email system)
 */
function sendEmailNotification(data) {
  return window.emailSystem.sendEmail({
    to: data.to,
    subject: data.subject,
    message: data.message
  });
}

/**
 * Show toast notification
 */
function createNotification(config) {
  const notif = document.createElement('div');
  notif.className = `notification ${config.type || 'info'}`;
  
  if (config.title) {
    notif.innerHTML = `<strong>${config.title}:</strong> ${config.message}`;
  } else {
    notif.textContent = config.message;
  }
  
  document.body.appendChild(notif);
  
  const duration = config.duration || 5000;
  setTimeout(() => {
    notif.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notif.remove(), 300);
  }, duration);
  
  return notif;
}

// ═══════════════════════════════════════════════════════════════
// EVENT LOGGING SYSTEM
// ═══════════════════════════════════════════════════════════════

class EventLogger {
  constructor() {
    this.events = [];
  }

  log(eventType, data) {
    const event = {
      id: 'event_' + Date.now(),
      type: eventType,
      data: data,
      timestamp: new Date().toISOString(),
      user: window.sessionManager.getCurrentUser()?.email || 'anonymous'
    };

    this.events.push(event);
    console.log(`Event: ${eventType}`, data);
    
    // Store in localStorage
    this._storeEvent(event);
  }

  _storeEvent(event) {
    try {
      const stored = JSON.parse(localStorage.getItem('userEvents')) || [];
      stored.push(event);
      
      // Keep only last 100 events
      if (stored.length > 100) {
        stored.shift();
      }
      
      localStorage.setItem('userEvents', JSON.stringify(stored));
    } catch (e) {
      console.error('Error storing event:', e);
    }
  }

  getEvents(type = null) {
    let events = JSON.parse(localStorage.getItem('userEvents')) || [];
    
    if (type) {
      events = events.filter(e => e.type === type);
    }
    
    return events.reverse(); // Most recent first
  }
}

window.eventLogger = new EventLogger();

// ═══════════════════════════════════════════════════════════════
// DEBT MANAGEMENT
// ═══════════════════════════════════════════════════════════════

class DebtManager {
  constructor() {
    this.debts = [];
    this.loadDebts();
  }

  loadDebts() {
    try {
      const stored = localStorage.getItem('userDebts');
      if (stored) {
        this.debts = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error loading debts:', e);
    }
  }

  addDebt(debtData) {
    const debt = {
      id: 'debt_' + Date.now(),
      ...debtData,
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    this.debts.push(debt);
    this.saveDebts();

    // Log event
    window.eventLogger.log('debt_added', debt);

    // Send email notification
    const user = window.sessionManager.getCurrentUser();
    if (user) {
      sendEmailNotification({
        to: user.email,
        subject: 'Schuld Toegevoegd - VinciDebt',
        message: `Uw schuld bij ${debt.creditor} voor €${debt.amount} is geregistreerd.`
      });
    }

    return debt;
  }

  removeDebt(debtId) {
    const index = this.debts.findIndex(d => d.id === debtId);
    if (index > -1) {
      const removed = this.debts.splice(index, 1)[0];
      this.saveDebts();
      window.eventLogger.log('debt_removed', removed);
      return true;
    }
    return false;
  }

  updateDebt(debtId, updates) {
    const debt = this.debts.find(d => d.id === debtId);
    if (debt) {
      Object.assign(debt, updates);
      this.saveDebts();
      window.eventLogger.log('debt_updated', debt);
      return debt;
    }
    return null;
  }

  getDebts() {
    return this.debts;
  }

  getTotalDebt() {
    return this.debts.reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);
  }

  saveDebts() {
    try {
      localStorage.setItem('userDebts', JSON.stringify(this.debts));
    } catch (e) {
      console.error('Error saving debts:', e);
    }
  }
}

window.debtManager = new DebtManager();

// ═══════════════════════════════════════════════════════════════
// PAYMENT PROCESSING
// ═══════════════════════════════════════════════════════════════

class PaymentProcessor {
  constructor() {
    this.payments = [];
    this.loadPayments();
  }

  loadPayments() {
    try {
      const stored = localStorage.getItem('userPayments');
      if (stored) {
        this.payments = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error loading payments:', e);
    }
  }

  processPayment(paymentData) {
    const payment = {
      id: 'payment_' + Date.now(),
      ...paymentData,
      timestamp: new Date().toISOString(),
      status: 'processing'
    };

    this.payments.push(payment);

    // Simulate processing
    setTimeout(() => {
      payment.status = 'processed';
      this.savePayments();
      
      window.eventLogger.log('payment_processed', payment);

      const user = window.sessionManager.getCurrentUser();
      if (user) {
        sendEmailNotification({
          to: user.email,
          subject: 'Betaling Verwerkt - VinciDebt',
          message: `Uw betaling van €${payment.amount} is in behandeling. U ontvangt een bevestiging binnen 3 werkdagen.`
        });
      }
    }, 1000);

    this.savePayments();
    return payment;
  }

  getPayments() {
    return this.payments;
  }

  getPaymentHistory(limit = 10) {
    return this.payments
      .filter(p => p.status === 'processed')
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);
  }

  savePayments() {
    try {
      localStorage.setItem('userPayments', JSON.stringify(this.payments));
    } catch (e) {
      console.error('Error saving payments:', e);
    }
  }
}

window.paymentProcessor = new PaymentProcessor();

// ═══════════════════════════════════════════════════════════════
// DASHBOARD STATS
// ═══════════════════════════════════════════════════════════════

class DashboardStats {
  constructor() {
    this.recalculateStats();
  }

  recalculateStats() {
    const user = window.sessionManager.getCurrentUser();
    if (!user) return null;

    const totalDebt = window.debtManager.getTotalDebt();
    const payments = window.paymentProcessor.getPaymentHistory();
    const totalPaid = payments.reduce((sum, p) => sum + parseFloat(p.amount), 0);
    const remaining = totalDebt - totalPaid;
    const percentComplete = totalDebt > 0 ? (totalPaid / totalDebt) * 100 : 0;

    return {
      totalDebt,
      totalPaid,
      remaining,
      percentComplete,
      paymentCount: payments.length,
      lastPayment: payments[0] || null
    };
  }

  getStats() {
    return this.recalculateStats();
  }
}

window.dashboardStats = new DashboardStats();

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION & HELPERS
// ═══════════════════════════════════════════════════════════════

// Initialize app on page load
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 VinciDebt Application Started');
  
  // Log page view
  window.eventLogger.log('page_view', {
    page: window.location.pathname,
    title: document.title
  });
});

// Log when user leaves page
window.addEventListener('beforeunload', function() {
  window.eventLogger.log('page_exit', {
    page: window.location.pathname
  });
});

// ═══════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════

/**
 * Format currency
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2
  }).format(amount);
}

/**
 * Format date
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('nl-NL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

/**
 * Validate email
 */
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Store user preference
 */
function setUserPreference(key, value) {
  try {
    const prefs = JSON.parse(localStorage.getItem('userPrefs')) || {};
    prefs[key] = value;
    localStorage.setItem('userPrefs', JSON.stringify(prefs));
  } catch (e) {
    console.error('Error saving preference:', e);
  }
}

/**
 * Get user preference
 */
function getUserPreference(key) {
  try {
    const prefs = JSON.parse(localStorage.getItem('userPrefs')) || {};
    return prefs[key];
  } catch (e) {
    console.error('Error loading preference:', e);
    return null;
  }
}

// Scroll Animation Observer (global)
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in', 'visible');
      }
    });
  }, observerOptions);

  // Observe all animate elements on page
  document.querySelectorAll('.animate, .step, .dienst-card, .stat, .testi, .pricing-card, .dashboard-card').forEach(el => {
    observer.observe(el);
  });

  // Floating logos glow
  document.querySelectorAll('.logo-float').forEach(el => {
    el.classList.add('gold-glow');
  });

  // Team dots enhanced
  const teamVisual = document.getElementById('teamVisual');
  if (teamVisual) {
    setInterval(() => {
      const dots = teamVisual.querySelectorAll('.member-dot');
      const idx = Math.floor(Math.random() * dots.length);
      dots[idx].classList.toggle('active');
    }, 600);
  }
}

// Init on DOM load
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 VinciDebt Application Started');
  initScrollAnimations();
  
  // Log page view
  window.eventLogger.log('page_view', {
    page: window.location.pathname,
    title: document.title
  });
});

// Console info
console.log('%c🎯 VinciDebt System Ready with Scroll Anims', 'color: #C9A84C; font-size: 16px; font-weight: bold;');
console.log('%c📧 Email System: Active', 'color: #27AE60; font-size: 12px;');
console.log('%c👤 Session Manager: Active', 'color: #27AE60; font-size: 12px;');
console.log('%c💾 Local Storage: Available', 'color: #27AE60; font-size: 12px;');
