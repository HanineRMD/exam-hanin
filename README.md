Partie I : Front-end (Angular)
bash
# 1. Créer le projet Angular
ng new exam-hanin
cd exam-hanin

# 2. Installer Bootstrap
npm install bootstrap

# 3-5. Créer les composants et services (via Angular CLI)
ng generate interface models/post
ng generate service services/post
ng generate component components/post-list
ng generate component components/post-item
ng generate component components/login

# 6. Initialisation Git et premier commit
git init
git add .
git commit -m "Partie I: Frontend Angular avec Bootstrap - Composants et services CRUD"

# 7. Créer branche version2
git branch version2
git checkout version2
# OU en une ligne: git checkout -b version2
Partie II : Back-end (Node.js/Express)
bash
# 8-9. Installer Express et créer le serveur
npm install express cors

# 10. Après création de server.js, commit Partie II
git add server.js package.json package-lock.json
git commit -m "Partie II: Backend Node.js/Express avec API REST GET /postList"

# Associer le dépôt GitHub (remplacez par votre URL)
git remote add origin https://github.com/HanineRMD/exam-hanin.git
Partie III : Liaison Front-end/Back-end
bash
# 11. Modifier le service post pour utiliser HttpClient
# 12. Générer l'application Angular
ng build --output-path backend/www

# 13. Commit final et push
git add .
git commit -m "Partie III: Liaison Frontend/Backend avec HttpClient - Build Angular dans /backend/www"
git push -u origin version2