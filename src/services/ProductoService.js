import axios from 'axios';

const API_URL = '/api/productos';

class ProductoService {

    //Busca el token guardado y crea la cabecera de autorización
    getAuthHeader() {
        const userStr = localStorage.getItem('usuario_sesion');
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.token) {
                return { headers: { Authorization: `Bearer ${user.token}` } };
            }
        }
        return {};
    }
    
    // GET es público, no necesita token 
    obtenerProductos() { 
        return axios.get(API_URL); 
    }

    // POST: Crear (Necesita Token)
    crearProducto(producto) { 
        return axios.post(API_URL, producto, this.getAuthHeader()); 
    }

    // DELETE: Eliminar (Necesita Token)
    eliminarProducto(id) { 
        return axios.delete(`${API_URL}/${id}`, this.getAuthHeader()); 
    }

    // PUT: Actualizar (Necesita Token)
    actualizarProducto(id, producto) {
        return axios.put(`${API_URL}/${id}`, producto, this.getAuthHeader());
    }
}

export default new ProductoService();