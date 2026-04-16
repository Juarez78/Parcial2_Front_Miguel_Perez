import api from '../../../utils/db/api'


const getProveedores = async () => {
    try {
        const response = await api.get('/proveedores');
        return response.data.data;
    } catch (error) {
        console.log(error.message);
    }
}

const crearProveedor = async (data) => {
    try {
        const response = await api.post('/proveedores', data);
        return response.data;
    } catch (error) {
        console.log(error.message);
    }
}

const actualizarProveedor = async (id, data) => {
    try {
        const response = await api.put('/proveedores/' + id, data);
        return response.data.data;
    } catch (error) {
        console.log(error.message);
    }
}

const eliminarProveedor = async (id) => {
    try {
        const response = await api.delete('/proveedores/' + id);
        return response.data.data;
    } catch (error) {
        console.log(error.message);
    }
}

export { getProveedores, crearProveedor, actualizarProveedor, eliminarProveedor}