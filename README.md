# CRUD API – Prodotti

API REST per la gestione di un catalogo **prodotti** con le quattro operazioni **CRUD** (Create, Read, Update, Delete), sviluppata con **Node.js**, **Express** e **MongoDB** (Mongoose).

📅 Progetto creato l'**11 agosto 2025**.

---

## Funzionalità

- Elenco di tutti i prodotti
- Lettura di un singolo prodotto tramite ID
- Creazione di un nuovo prodotto
- Aggiornamento di un prodotto esistente
- Eliminazione di un prodotto
- Date di creazione e modifica salvate automaticamente (`createdAt`, `updatedAt`)
- Accetta dati in formato **JSON** e **form URL-encoded**

## Tecnologie

| Tecnologia | Uso |
|---|---|
| [Node.js](https://nodejs.org/) | Ambiente di esecuzione |
| [Express 5](https://expressjs.com/) | Server HTTP e routing |
| [MongoDB Atlas](https://www.mongodb.com/atlas) | Database |
| [Mongoose 9](https://mongoosejs.com/) | Modelli e accesso al database |
| [dotenv](https://www.npmjs.com/package/dotenv) | Variabili d'ambiente |
| [nodemon](https://nodemon.io/) | Riavvio automatico in sviluppo |

---

## Requisiti

- Node.js 20 o superiore
- Un database MongoDB (locale oppure un cluster gratuito su MongoDB Atlas)

## Installazione

```bash
git clone https://github.com/bakloulmomo/CRUD_API.git
cd CRUD_API
npm install
```

### Configurazione

Copia il file di esempio e inserisci la tua stringa di connessione:

```bash
cp .env.example .env
```

```env
MONGO_URL=mongodb+srv://UTENTE:PASSWORD@CLUSTER.mongodb.net/NOME_DB
```

> ⚠️ Il file `.env` contiene la password del database: è escluso da Git tramite `.gitignore` e **non va mai pubblicato**.

### Avvio

```bash
npm run dev      # sviluppo, con riavvio automatico (nodemon)
# oppure
node index.js
```

Il server parte su **http://localhost:3000** dopo la connessione al database.

---

## Modello `Product`

| Campo | Tipo | Obbligatorio | Default |
|---|---|:-:|---|
| `name` | String | ✅ | — |
| `quantity` | Number | ✅ | `0` |
| `price` | Number | ✅ | `0` |
| `image` | String (URL) | | — |
| `createdAt` | Date | automatico | — |
| `updatedAt` | Date | automatico | — |

## Endpoint

URL base: `http://localhost:3000/api/products`

| Metodo | Endpoint | Descrizione | Risposta |
|---|---|---|---|
| GET | `/api/products` | Elenco di tutti i prodotti | `200` |
| GET | `/api/products/:id` | Un prodotto tramite ID | `200` |
| POST | `/api/products` | Crea un prodotto | `201` |
| PUT | `/api/products/:id` | Aggiorna un prodotto | `200` / `404` |
| DELETE | `/api/products/:id` | Elimina un prodotto | `200` / `404` |

In caso di errore la risposta è `500` con `{ "message": "..." }`.

### Esempi

**Creare un prodotto**

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Tastiera", "quantity": 10, "price": 29.99, "image": "https://esempio.it/tastiera.jpg"}'
```

Risposta:

```json
{
  "_id": "66b8c1f2a1b2c3d4e5f60718",
  "name": "Tastiera",
  "quantity": 10,
  "price": 29.99,
  "image": "https://esempio.it/tastiera.jpg",
  "createdAt": "2025-08-11T10:00:00.000Z",
  "updatedAt": "2025-08-11T10:00:00.000Z",
  "__v": 0
}
```

**Leggere tutti i prodotti**

```bash
curl http://localhost:3000/api/products
```

**Leggere un prodotto**

```bash
curl http://localhost:3000/api/products/66b8c1f2a1b2c3d4e5f60718
```

**Aggiornare un prodotto**

```bash
curl -X PUT http://localhost:3000/api/products/66b8c1f2a1b2c3d4e5f60718 \
  -H "Content-Type: application/json" \
  -d '{"quantity": 25}'
```

**Eliminare un prodotto**

```bash
curl -X DELETE http://localhost:3000/api/products/66b8c1f2a1b2c3d4e5f60718
```

Le richieste si possono provare anche con [Postman](https://www.postman.com/), [Insomnia](https://insomnia.rest/) o l'estensione *Thunder Client* di VS Code.

---

## Struttura del progetto

```
CRUD_API/
├── index.js                        # Avvio server, middleware, connessione a MongoDB
├── routes/
│   └── product_route.js            # Collega ogni URL alla funzione del controller
├── controllers/
│   └── product_controller.js       # Logica CRUD sui prodotti
├── modelli/
│   └── product_model.js            # Schema Mongoose del prodotto
├── Explains.txt                    # Appunti: middleware, routes e controller
├── .env.example                    # Modello della configurazione
└── package.json
```

### Come è organizzato

- **`index.js`** avvia Express, attiva i middleware per leggere JSON e form, collega le rotte e si connette al database.
- **Routes** indicano al server quale funzione eseguire per ogni URL e metodo HTTP.
- **Controller** contengono la logica delle operazioni, così `index.js` resta pulito.
- **Modello** definisce la struttura dei dati salvati in MongoDB.

---

## Possibili miglioramenti

- [ ] Restituire `404` quando il prodotto richiesto con `GET /:id` non esiste
- [ ] Validare l'ID (`ObjectId`) prima della query
- [ ] Porta configurabile tramite `PORT` nel file `.env`
- [ ] Paginazione e filtri sull'elenco prodotti
- [ ] Autenticazione per le operazioni di scrittura
