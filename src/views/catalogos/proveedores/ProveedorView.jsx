import React, { useState } from 'react'
import { FaPen, FaBan, FaCheck } from "react-icons/fa6";
import { TableComponent } from "../../../components/share/TableComponent";
import { crearProveedor, actualizarProveedor, eliminarProveedor } from "../../../services/catalogos/proveedores/proveedores.services";

export function ProveedorView({ data, respuesta }) {
    const [nombre, setNombre] = useState('')
    const [telefono, setTelefono] = useState('')
    const [editandoId, setEditandoId] = useState(null)

    const guardar = async (e) => {
        e.preventDefault()
        if (editandoId) {
            await actualizarProveedor(editandoId, { nombre, telefono })
        } else {
            await crearProveedor({ nombre, telefono })
        }
        cancelar()
        respuesta()
    }

    const prepararEdicion = (item) => {
        setNombre(item.nombre)
        setTelefono(item.telefono)
        setEditandoId(item.id)
    }

    const cancelar = () => {
        setNombre('')
        setTelefono('')
        setEditandoId(null)
    }

    const eliminar = async (item) => {
        await eliminarProveedor(item.id)
        respuesta()
    }

    const headers = [
        { label: 'ID', key: 'id' },
        { label: 'Nombre', key: 'nombre' },
        { label: 'Telefono', key: 'telefono' },
        {
            label: 'Estado', key: 'estado',
            render: (item) => (
                <span className={`px-2 py-1 rounded text-white text-sm ${item.estado ? 'bg-green-500' : 'bg-red-500'}`}>
                    {item.estado ? 'activo' : 'Inactivo'}
                </span>
            )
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
        <div>
            <form onSubmit={guardar} className='flex flex-wrap gap-3 mb-6'>
                <input
                    type='text'
                    placeholder='Nombre del proveedor'
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className='border border-gray-300 rounded px-3 py-2 w-64'
                    required
                />
                <input
                    type='text'
                    placeholder='Telefono'
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    className='border border-gray-300 rounded px-3 py-2 w-48'
                    required
                />
                <button
                    type='submit'
                    className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded'
                >
                    {editandoId ? 'Actualizar' : 'Guardar'}
                </button>
                {editandoId && (
                    <button
                        type='button'
                        onClick={cancelar}
                        className='bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded'
                    >
                        Cancelar
                    </button>
                )}
            </form>
            <TableComponent headers={headers} items={data} actions={actions} />
        </div>

    )
}
