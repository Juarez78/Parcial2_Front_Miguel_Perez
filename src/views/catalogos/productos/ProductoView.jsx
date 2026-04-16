import React, { useState } from 'react'
import { FaPen, FaBan, FaCheck } from "react-icons/fa6";
import { TableComponent } from "../../../components/share/TableComponent";
import { crearProducto, actualizarProducto, eliminarProducto } from "../../../services/catalogos/productos/productos.services";

export function ProductoView({ data, respuesta, marcas, proveedores }) {
    const [form, setForm] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        marca_id: '',
        proveedor_id: '',
    })
    const [editandoId, setEditandoId] = useState(null)

    const guardar = async (e) => {
        e.preventDefault()
        if (editandoId) {
            await actualizarProducto(editandoId, form)
        } else {
            await crearProducto(form)
        }
        cancelar()
        respuesta()
    }

    const prepararEdicion = (item) => {
        setForm({
            nombre: item.nombre,
            descripcion: item.descripcion || '',
            precio: item.precio,
            marca_id: item.marca_id || '',
            proveedor_id: item.proveedor_id || '',
        })
        setEditandoId(item.id)
    }

    const cancelar = () => {
        setForm({  nombre: '', descripcion: '', precio: '', marca_id: '', proveedor_id: '', })
        setEditandoId(null)
    }

    const eliminar = async (item) => {
        const response = await eliminarProducto(item.id)
        console.log(response)
        respuesta()
    }

    const headers = [
        { label: 'ID', key: 'id' },
        { label: 'Nombre', key: 'nombre' },
        { label: 'Descripcion', key: 'descripcion' },
        { label: 'Precio', key: 'precio' },
        { label: 'Estado', key: 'estado',
            render: (item) => (
                <span className={`px-2 py-1 rounded text-white text-sm ${
                    item.estado ? 'bg-green-500' : 'bg-red-500'}`}>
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
            <div>
                <form onSubmit={guardar} className='flex flex-wrap gap-3 mb-6'>
                    <input 
                        type='text' 
                        placeholder='Nombre del producto'
                        value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        className='border border-gray-300 rounded px-3 py-2 w-52'
                        required
                    />
                    <input 
                        type='text' 
                        placeholder='Descripcion'
                        value={form.descripcion}
                        onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                        className='border border-gray-300 rounded px-3 py-2 w-52'
                        required
                    />
                    <input 
                        type='text' 
                        placeholder='Precio'
                        value={form.precio}
                        onChange={(e) => setForm({ ...form, precio: e.target.value })}
                        className='border border-gray-300 rounded px-3 py-2 w-52'
                        required
                    />
                    <select
                        value={form.marca_id}
                        onChange={(e) => setForm({ ...form, marca_id: e.target.value })}
                        className='border border-gray-300 rounded px-3 py-2'
                        required
                    >
                        <option value=''>-- Marca --</option>
                        {marcas.map((m) => (
                            <option key={m.id} value={m.id}>{m.nombre}</option>
                        ))}
                    </select>
                    <select
                        value={form.proveedor_id}
                        onChange={(e) => setForm({ ...form, proveedor_id: e.target.value })}
                        className='border border-gray-300 rounded px-3 py-2'
                        required
                    >
                        <option value=''>-- Proveedor --</option>
                        {proveedores.map((p) => (
                            <option key={p.id} value={p.id}>{p.nombre}</option>
                        ))}
                    </select>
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
