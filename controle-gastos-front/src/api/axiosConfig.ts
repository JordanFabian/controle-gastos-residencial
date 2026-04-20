import axios from 'axios';

// Cria uma instância do axios com a URL base da nossa API em .NET
export const api = axios.create({
    baseURL: 'https://localhost:7207/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor: Antes de qualquer requisição sair do React para a API, ele roda esse código
api.interceptors.request.use(
    (config) => {
        // Busca o token que salvaremos no localStorage após o login
        const token = localStorage.getItem('token');

        // Se o token existir, injeta no cabeçalho de Autorização
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);