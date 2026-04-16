import api from '../../../utils/db/api'


const getMarcas = async () => {
    try {
        const response = await api.get('/marcas');
        return response.data.data;
    } catch (error) {
        console.log(error.message);
    }
}

const crearMarca = async (data) => {
    try {
        const response = await api.post('/marcas', data);
        return response.data;
    } catch (error) {
        console.log(error.message);
    }
}

const actualizarMarca = async (id, data) => {
    try {
        const response = await api.put('/marcas/' + id, data);
        return response.data.data;
    } catch (error) {
        console.log(error.message);
    }
}

const eliminarMarca = async (id) => {
    try {
        const response = await api.delete('/marcas/' + id);
        return response.data;
    } catch (error) {
        console.log(error.message);
    }
}

export { getMarcas, crearMarca, actualizarMarca, eliminarMarca}