import { useState, useEffect } from 'react'
import './utils/css/app.css'

import { getMarcas } from './services/catalogos/marcas/marcas.services'
import { getProveedores} from './services/catalogos/proveedores/proveedores.services'
import { getProductos } from './services/catalogos/productos/productos.services'
import { MarcaView } from './views/catalogos/marcas/MarcaView'
import { ProveedorView } from './views/catalogos/proveedores/ProveedorView'
import { ProductoView } from './views/catalogos/productos/ProductoView'

function App() {
  const [listaMarcas, setListaMarcas] = useState([])
  const [listaProveedores, setListaProveedores] = useState([])
  const [listaProductos, setProductos] = useState([])

  const respuesta = async () => {
    const marcas = await getMarcas()
    const proveedores = await getProveedores()
    const productos = await getProductos()
    setListaMarcas(marcas || [])
    setListaProveedores(proveedores || [])
    setProductos(productos || [])
  }

  useEffect(() => {
    const cargar = async () => {
      await respuesta()
    }
    cargar()
  }, [])

  return (
    <div className='max-w-7x1 mx-auto px-6 py-8'>
      <h1 className='text-center text-4x1 font-bold mb-8'>Panel de Administracion</h1>

      <section className='mb-10'>
        <h2 className='text-2x1 font-semibold mb-4'>Marcas</h2>
        <MarcaView data={listaMarcas} respuesta={respuesta}/>
      </section>

      <section className='mb-10'>
        <h2 className='text-2x1 font-semibold mb-4'>Proveedores</h2>
        <ProveedorView data={listaProveedores} respuesta={respuesta}/>
      </section>

      <section className='mb-10'>
        <h2 className='text-2x1 font-semibold mb-4'>Productos</h2>
        <ProductoView
          data={listaProductos}
          respuesta={respuesta}
          marcas={listaMarcas}
          proveedores={listaProveedores}
          />
      </section>
    </div>
  )
}

export default App
