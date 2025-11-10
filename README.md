# 🎯 Objectifs pédagogiques

- Manipuler l'objet `navigator` en JavaScript
- Détecter les informations du navigateur et du système
- Gérer les permissions et les API natives du navigateur
- Créer une interface utilisateur informative

---

## 📋 Contexte

Vous devez développer une page web **"InfoSystem"** qui affiche des informations détaillées sur le navigateur et le système de l'utilisateur, tout en testant les capacités disponibles.

---

## 🛠️ Partie 1 : Informations de base (20 min)

Consignes : Créez une page HTML/CSS/JS qui affiche les informations suivantes dans des cartes visuelles :

### Informations Navigateur

- Nom et version du navigateur
- User Agent complet
- Langue préférée
- Cookies activés (oui/non)
- Mode en ligne / hors-ligne

### Informations Système

- Plateforme (OS)
- Nombre de cœurs du processeur
- Mémoire disponible (si accessible)

---

## 🔧 Partie 2 : Détection des capacités (25 min)

Consignes : Ajoutez une section qui teste et affiche l'état des fonctionnalités suivantes :

### Géolocalisation

- Vérifier si disponible
- Bouton pour demander la position
- Afficher latitude / longitude si accordé

### Clipboard API

- Tester si l'API `Clipboard` est disponible
- Bouton pour copier un texte test
- Afficher un message de confirmation

### Connexion réseau

- Afficher le type de connexion (4G, wifi, etc.)
- Vitesse estimée
- Statut économie de données

### Exemple de structure (géolocalisation)

```javascript
// Exemple pour la géolocalisation
function checkGeolocation() {
    if ('geolocation' in navigator) {
        // Disponible
    } else {
        // Non disponible
    }
}

function getPosition() {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            // Succès
        },
        (error) => {
            // Erreur
        }
    );
}
```

---

## 🎨 Partie 3 : Vibration et Notifications (20 min)

Consignes : Créez une section interactive avec :

### API Vibration

- Vérifier si disponible
- 3 boutons : vibration courte (200 ms), longue (1000 ms), pattern (`[200, 100, 200]`)
- Afficher un message si non supporté

### Notifications

- Vérifier si disponible
- Demander la permission
- Bouton pour envoyer une notification test
- Afficher le statut de la permission

### Code exemple

```javascript
// Vibration
if ('vibrate' in navigator) {
    navigator.vibrate(200); // 200 ms
}

// Notification
if ('Notification' in window) {
    Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
            new Notification('Titre', {
                body: 'Message de la notification',
                icon: 'icon.png'
            });
        }
    });
}
```

---

## 📱 Partie 4 : Détection du type d'appareil (15 min)

Consignes : Créez une fonction qui détermine et affiche :

- Si l'utilisateur est sur mobile, tablette ou desktop
- La taille de l'écran
- L'orientation (portrait / paysage)
- Si l'écran est tactile

Utilisez le User Agent et les propriétés appropriées.

---

## 🏆 Bonus (10 min) — Pour les plus rapides

Ajoutez :

- Un test de vitesse de connexion estimée
- La détection du mode sombre / clair du système
- Une fonction qui exporte toutes les infos en JSON téléchargeable

---
