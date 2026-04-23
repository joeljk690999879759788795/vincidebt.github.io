# VinciDebt – Professioneel Schuldbeheer Platform

## 📋 Overzicht

VinciDebt is een volledig multi-page web-applicatie voor professioneel schuldbeheer. Het platform biedt gebruikers de mogelijkheid om hun schuldsituatie in kaart te brengen, betalingsplannen op te stellen, en hun voortgang bij te houden via een interactief dashboard.

## 🏗️ Projectstructuur

```
vincideb/
├── index.html                 # Landingspagina (homepage)
├── login.html                 # Inlogpagina
├── register.html              # Registratiepagina
├── dashboard.html             # Gebruikersdashboard (ingelogd)
├── profile.html               # Gebruikersprofielpagina
├── pricing.html               # Prijspagina met calculator
├── services-detail.html       # Gedetailleerde dienstbeschrijvingen
├── contact-help.html          # Contact- en hulppagina
├── styles.css                 # Centrale stylesheet
├── app.js                     # Applicatielogica & email-systeem
└── vincidebt.html             # (Origineel bestand - vervangen)
```

## ✨ Belangrijkste Features

### 1. **Multi-Page Structuur**
- **Homepage**: Landingspagina met hero-sectie, diensten, prijzen
- **Inloggen/Registreren**: Authentificatiesysteem (demo: test@vincidebt.nl / demo123)
- **Dashboard**: Persoonlijk controlpaneel met schulden, betalingen, voortgang
- **Profiel**: Account-instellingen, beveiliging, facturering, meldingen
- **Prijzen**: Transparante prijscalculator met handmatige invoer
- **Diensten**: Gedetailleerde informatie per dienst
- **Contact**: Formulier voor vragen en FAQ

### 2. **Inlogsysteem**
```
Demo Credentials:
- E-mail: test@vincidebt.nl
- Wachtwoord: demo123
```

- Lokale sessiemanagement via localStorage
- Automatische redirects voor niet-ingelogde gebruikers
- Wachtwoord-reset simulatie

### 3. **Email Notificatiesysteem** 📧
Het systeem simuleert professioneel e-mailverkeer:

**Triggers:**
- Gebruiker registreert → Welkomstmail
- Gebruiker logt in → Inlog-bevestiging
- Schuld toevoegen → Notificatie
- Betaling verwerken → Bevestigingsmail
- Plan wijzigen → Wijzigingsbevestiging
- Account bijwerken → Updatemail

**Features:**
- Realtime e-mail log met timestamp
- Lokale opslag van alle verzonden e-mails
- E-mail-geschiedenis per gebruiker
- Resend-functionaliteit

### 4. **Dashboard met Schuldbeheer**
- **Schulden**: Toevoegen, verwijderen, bijwerken van schulden
- **Betalingen**: Handmatige betalingsinvoer per schuldeiser
- **Voortgang**: Real-time grafieken en statistieken
- **Live Modals**: Pop-ups voor schuld toevoegen, betaling doen, documenten
- **Realtime Stats**: Totale schuld, restanten, maandelijks bedrag, voortgang

### 5. **Prijspagina met Calculator**
- **3 Prijsniveaus**:
  - Basis: €49/maand
  - Premium: €149/maand (aanbevolen)
  - Enterprise: €299/maand
- **Handmatige Prijscalculator**:
  - Voer schuldbedrag in
  - Kies aantal schuldeisers
  - Selecteer serviceniveau
  - Optioneel: juridische ondersteuning toevoegen
  - Zie realtime prijsbreakdown

### 6. **Uitgebreide Diensten**
6 professionele diensten met:
- Volledig beschrijving per dienst
- Voordelen en procesflow
- Prisinformatie
- Doorlooptijd
- Personaliseerde details

### 7. **Gebruikersprofielmanagement**
- **Account**: Persoonlijke gegevens bijwerken
- **Beveiliging**: Wachtwoord wijzigen, sessiebeheer
- **Facturering**: Abonnementsbeheer, factuurgeschiedenis
- **Meldingen**: E-mail- en SMS-voorkeureninstelling

## 🔧 Technische Details

### Gebruikte Technologieën
- **HTML5**: Semantische markup
- **CSS3**: Advanced styling (Grid, Flexbox, Gradients)
- **JavaScript (ES6+)**: Applicatielogica
- **LocalStorage API**: Gegevenspersistentie

### Styleguide
```css
--navy: #0A1628         /* Donker blauw - achtergrond */
--deep: #0D1F3C         /* Diep blauw - accenten */
--gold: #C9A84C         /* Goud - primaire kleur */
--gold-light: #E8C97A   /* Licht goud - hover */
--ivory: #F5F0E8        /* Ivoor - text */
--muted: #8A9BB5        /* Grijs - secondary text */
```

### Klassen en Componenten

#### Buttons
```html
<button class="btn-primary">Primaire actie</button>
<button class="btn-ghost">Secundaire actie</button>
<button class="btn-secondary">Tertiaire actie</button>
<button class="btn-danger">Gevaarlijke actie</button>
```

#### Status Badges
```html
<span class="status-badge status-completed">✓ Afbetaald</span>
<span class="status-badge status-processing">⏳ In Behandeling</span>
<span class="status-badge status-pending">⌛ Wacht</span>
```

#### Alerts
```html
<div class="alert alert-success">Succesbericht</div>
<div class="alert alert-error">Foutbericht</div>
```

## 📊 Applicatie-Architectuur

### App.js Modules

#### 1. **EmailNotificationSystem**
```javascript
window.emailSystem.sendEmail({
  to: 'user@example.com',
  subject: 'Subject',
  message: 'Message text'
});
```

#### 2. **SessionManager**
```javascript
window.sessionManager.isLoggedIn()
window.sessionManager.getCurrentUser()
window.sessionManager.logout()
```

#### 3. **DebtManager**
```javascript
window.debtManager.addDebt({creditor, amount, category})
window.debtManager.removeDebt(debtId)
window.debtManager.getTotalDebt()
```

#### 4. **PaymentProcessor**
```javascript
window.paymentProcessor.processPayment({
  creditor, amount, method, date
})
```

#### 5. **EventLogger**
```javascript
window.eventLogger.log('event_type', data)
```

## 📱 Responsief Design

Het platform is volledig responsief:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobiel (< 768px)

## 🔐 Veiligheid & Privacy

- Lokale opslag (geen server-upload)
- Geen persoonsgegevens naar externe servers
- Demo-modus met testgegevens
- Wachtwoord-validatie (min. 8 karakters)

## 📈 Gebruikersstroom

```
1. Bezoeker → Homepage (index.html)
        ↓
2. Klik "Gratis Consult" → Register (register.html)
        ↓
3. Vul gegevens in → Email ontvangen
        ↓
4. Login (login.html) → Dashboard (dashboard.html)
        ↓
5. Voeg schulden toe → Volg voortgang
        ↓
6. Maak betalingen → Ontvang bevestigingen
        ↓
7. Profiel beheren → Settings & facturering
```

## 🎯 Handmatige Prijsinvoer

De prijspagina bevat een geavanceerde calculator:

1. **Schuldbedrag**: Voer uw totale schuld in (€)
2. **Schuldeisers**: Selecteer aantal krediteuren (1-50)
3. **Serviceniveau**: Kies Basis, Premium of Enterprise
4. **Juridische Hulp**: Optioneel toevoegen (+€50/mnd)
5. **Realtime Berekening**: Zie de totale maandkosten

Voorbeeld:
- Schuldbedrag: €50.000
- Schuldeisers: 5
- Plan: Premium
- Juridische Hulp: Ja
- **Totaal: €199/maand**

## 📧 Email Notificatiesysteem (Gesimuleerd)

### Verzonden E-mails

Het systeem houdt al verzonden e-mails bij:

```javascript
// View email logs
window.emailSystem.getEmailHistory();
window.emailSystem.getEmailHistory('user@example.com');
```

### Voorbeelden

**1. Registratie:**
```
Onderwerp: Welkom bij VinciDebt - Account Geactiveerd
Naar: user@example.com
Inhoud: Welkoming + instrukties
```

**2. Schuld Toevoegen:**
```
Onderwerp: Schuld Toegevoegd - VinciDebt
Naar: user@example.com
Inhoud: Bevestiging van toegevoegde schuld
```

**3. Betaling Verwerken:**
```
Onderwerp: Betaling Verwerkt - VinciDebt
Naar: user@example.com
Inhoud: Betalingsbevestiging (1-3 werkdagen)
```

## 🎨 Branding

- **Logo**: VinciDebt (Vinci in wit, Debt in goud)
- **Tagline**: "Schulden Oplossen, Toekomst Herstellen"
- **Kernwaarden**: Transparant, Betrouwbaar, Resultaatgericht

## 📝 Gegevensobjecten

### User Object
```javascript
{
  email: "jan@voorbeeld.nl",
  name: "Jan Jansen",
  avatar: "J",
  phone: "+31 6 12345678",
  debtAmount: "50000"
}
```

### Debt Object
```javascript
{
  id: "debt_1234567890",
  creditor: "Rabobank",
  amount: 5000,
  category: "Bank/Lening",
  status: "active",
  createdAt: "2026-04-22T10:30:00Z"
}
```

### Payment Object
```javascript
{
  id: "payment_1234567890",
  creditor: "Rabobank",
  amount: 450,
  method: "Creditcard",
  status: "processed",
  timestamp: "2026-04-15T08:00:00Z"
}
```

## 🚀 Starten

1. Open `index.html` in een webbrowser
2. Navigeer door de site
3. Registreer een account (of gebruik demo)
4. Log in met credentials
5. Verkennen het dashboard

## 📞 Support

Contact: info@vincidebt.nl
Telefoon: +31 (0)20 123 4567
Chat: Beschikbaar op weekdagen 09:00-18:00

## 📄 Licentie

© 2026 VinciDebt B.V. - Alle rechten voorbehouden

---

**Versie**: 1.0  
**Laatst bijgewerkt**: April 2026  
**Status**: Volledig functioneel
