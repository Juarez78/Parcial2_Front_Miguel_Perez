import api from '../../../utils/db/api'


const getProductos = async () => {
    try {
        const response = await api.get('/productos');
        return response.data.data;
    } catch (error) {
        console.log(error.message);
    }
}

const crearProducto = async (data) => {
    try {
        const response = await api.post('/productos', data);
        return response.data;
    } catch (error) {
        console.log(error.message);
    }
}

const actualizarProducto = async (id, data) => {
    try {
        const response = await api.put('/productos/' + id, data);
        return response.data.data;
    } catch (error) {
        console.log(error.message);
    }
}

const eliminarProducto = async (id) => {
    try {
        const response = await api.delete('/productos/' + id);
        return response.data.data;
    } catch (error) {
        console.log(error.message);
    }
}

export { getProductos, crearProducto, actualizarProducto, eliminarProducto}