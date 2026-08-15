# Angular + MySQL CRUD (Full Stack)

One repository with two folders:
- angular-mysql-api  → Backend (Node.js + Express + MySQL)
- angular-crud-ui    → Frontend (Angular)

## Requirements
Node.js, MySQL, Angular CLI, Git

## 1. Database
Import database.sql into MySQL (Workbench or: mysql -u root -p < database.sql)

## 2. Backend
cd angular-mysql-api
copy mukhsin.env to your .env (leave DB_PASSWORD blank if your MySQL has no password)
npm install
npm run dev                 → http://localhost:3000

## 3. Frontend (new terminal)
cd angular-crud-ui
npm install
ng serve                    → http://localhost:59696

## 4. Work structure
angular-mysql-crud/
├── .gitignore              
├── README.md               
├── database.sql
├── angular-mysql-api/
│   ├── .gitignore        
│   ├── .env.example
│   ├── .env                
│   ├── server.js
│   └── package.json
└── angular-crud-ui/
    ├── .gitignore         
    ├── src/
    └── package.json
