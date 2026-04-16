import React, { useState } from 'react'
import { TableComponent } from "../../../components/share/TableComponent";
import { crearMarca, actualizarMarca, eliminarMarca } from "../../../services/catalogos/marcas/marcas.services";
import { FaPen, FaBan, FaCheck } from "react-icons/fa6";

export function MarcaView({ data, respuesta}) {
    const [nombre, setNombre] = useState('')
    const [editandoId, setEditandoId] = useState(null)

    const guardar = async (e) => {
        e.preventDefault()
        const marcaData = { nombre }
        if (editandoId) {
            await actualizarMarca(editandoId, marcaData)
        } else {
            await crearMarca(marcaData)
        }
        cancelar()
        respuesta()
    }

    const prepararEdicion = (item) => {
        setNombre(item.nombre)
        setEditandoId(item.id)
    }

    const cancelar = () => {
        setNombre('')
        setEditandoId(null)
    }

    const eliminar = async (item) => {
        const response = await eliminarMarca(item.id)
        console.log(response)
        respuesta()
    }

    const headers = [
        { label: 'ID', key: 'id' },
        { label: 'Nombre', key: 'nombre' },
        { label: 'Estado', key: 'estado',
            render: (item) => (
                <span className={`px-3 py-1 rounded-full text-xs font-simibold ${
                    item.estado ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                    {item.estado ? 'activo': 'Inactivo'}
                </span>
            ),
        },
    ]

    const actions = [
        {
            label: 'Editar',
            icon: <FaPen />,
            className: 'bg-yellow-400 hover:bg-yelow-500 text-white px-3 py-1 rounded',
            onClick: (item) => prepararEdicion(item),
        },
        {
            label: (item) => item.estado ? 'Desactivar' : 'Activar',
            icon: (item) => item.estado ? <FaBan /> : <FaCheck />,
            className: (item) => item.estado
                ? 'bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded'
                : 'bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded',
            onClick: (item) => eliminar(item),
        },
    ]

    return (
        <>
            <form onSubmit={guardar} className='flex gap-2 mb-4'>
                <input type='text' value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder='Nombre de la marca' required
                    className='border border-gray-300 rounded px-3 py-2 text-sm flex-1' />
                <button type='submit'
                className={`px-4 py-2 rounded text-white text-sm font-medium ${
                    editandoId ? "bg-orange-500 hover:bg-orange-600" : "bg-blue-500 hover:bg-blue-600"
                }`}>
                    {editandoId ? 'Actualizar' : 'Agregar '}{}
                </button>
                {editandoId && (
                    <button type='button' onClick={cancelar}
                    className='px-4 py-2 rounded border tect-sm text-gray-600 hover:bg-gray-100'>
                        Cancelar
                    </button>
                )}
            </form>
            <div className='overflow-x-auto shadow.md sm:rounded-lg'>
                <TableComponent headers={headers} items={data} actions={actions} />
            </div>
        </>
    )
}