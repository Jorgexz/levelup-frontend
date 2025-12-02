import axios from 'axios';


const API_URL = '/api/auth';

class AuthService {
    
    login(credenciales) {
        return axios.post(`${API_URL}/login`, credenciales);
    }

    registro(usuario) {
        return axios.post(`${API_URL}/registro`, usuario);
    }
}

export default new AuthService();