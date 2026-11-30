import axios from 'axios';

// Déclarée UNE SEULE fois : toutes les pages réutilisent cette instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export default api;