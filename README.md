# Feladatkezelő

A webalkalmazás tartalmaz felhasználói regisztrációt, bejelentkezést, JWT alapú hitelesítést, feladatkezelést, statisztikai összegzést, PostgreSQL adatbázist, Dockeres futtatást és automatizált teszteket.

## Technológiák

- Frontend: React, Vite, Tailwind CSS
- Backend: Python, FastAPI
- Adatbázis: SQLite lokálisan, PostgreSQL Dockerben
- ORM: SQLAlchemy
- Hitelesítés: JWT
- Tesztelés: pytest
- Konténerizáció: Docker, Docker Compose

## Projektstruktúra

```text
HRHA5F_KovácsKrisztián_Beadandó/
├── backend/
├── frontend/
├── database/
├── .env.example
├── docker-compose.yml
└── README.md
```
## Letöltés

git clone https://github.com/kristian10036/HRHA5F_Feladatkezelo_Beadando.git
 
## Lokális futtatás VS Code-ból

A projekt **Python 3.13** verzióval lett ellenőrizve.

### 1. Függőségek telepítése

A projekt gyökeréből vagy a `backend` mappából futtasd:

```bash
py -3.13 -m pip install -r backend/requirements.txt
```

Ha már a `backend` mappában vagy:

```bash
py -3.13 -m pip install -r requirements.txt
```

### 2. Környezeti változók

A `backend/.env` fájl már tartalmaz lokális fejlesztéshez megfelelő alapértékeket:

```env
DATABASE_URL=sqlite+aiosqlite:///./app.db
SECRET_KEY=dev-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080
```

### 3. Backend és Frontend indítása

```bash
cd backend
py -3.13 -m uvicorn app.main:app --reload
```
másik terminálban frontend könyvtárból

```bash
cd frontend
npm install
npm run dev
```

### 4. Tesztek futtatása

```bash
cd backend
py -3.13 -m pytest -v
```

## Dockeres futtatás

A Docker Compose PostgreSQL-t használ.

### Indítás

```bash
docker compose up --build
```

### Elérhetőségek

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- Swagger: `http://localhost:8000/docs`

## Fontos környezeti változók

- `DATABASE_URL`
- `SECRET_KEY`
- `ALGORITHM`
- `ACCESS_TOKEN_EXPIRE_MINUTES`

A gyökérben és a backend mappában is van minta `.env.example`, hogy lokálisan és Dockerrel is könnyen induljon.

## API végpontok

### Azonosítás
- `POST /azonositas/regisztracio`
- `POST /azonositas/bejelentkezes`
- `GET /azonositas/profil`

### Feladatok
- `GET /feladatok`
- `POST /feladatok`
- `GET /feladatok/{id}`
- `PUT /feladatok/{id}`
- `PATCH /feladatok/{id}/allapot`
- `DELETE /feladatok/{id}`

### Statisztika
- `GET /statisztika/osszefoglalo`
- `GET /statisztika/legutobbi`
