import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import apiRoutes from './routes/pokemonRoutes.js';  // ✅ FIXED
import viewRoutes from './routes/index.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '../public')));

app.use('/', viewRoutes);
app.use('/api', apiRoutes);

app.use((req, res) => {
    res.status(404).render('error', { message: 'Page not found' });
});

export default app;