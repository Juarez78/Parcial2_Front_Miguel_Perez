import React from "react";

export function TableComponent({ headers = [], items = [], actions = [] }) {
    return (
        <table className='w-full border-collapse'>
            <thead>
                <tr className='bg-gray-100'>
                    {headers.map((header, i) => (
                        <th key={i} className='border px-4 py-2 text-left'>{header.label}</th>
                    ))}
                    {actions.length > 0 && <th className='border px-4 py-2'>Acciones</th>}
                </tr>
            </thead>
            <tbody>
                {items.map((item, i) => (
                    <tr key={i} className='hover:bg-gray-50'>
                        {headers.map((header, j) => (
                            <td key={j} className='border px-4 py-2'>
                                {header.render ? header.render(item) : item[header.key]}                                
                            </td>
                        ))}
                        {actions.length > 0 && (
                            <td className='border px-4 py-2'>
                                <div className='flex gap-2'>
                                    {actions.map((action, k) => (
                                        <button
                                            key={k}
                                            onClick={() => action.onClick(item)}
                                            className={typeof action.className === 'function' ? action.className(item) : action.className}
                                        >
                                            {typeof action.icon === 'function' ? action.icon(item) : action.icon}
                                        </button>
                                    ))}
                                </div>
                            </td>
                        )}
                        </tr>
                    ))}
                    {items.length === 0 && (
                        <tr>
                            <td colSpan={headers.length + 1} className='border px-4 py-2 text-center text-gray-400'>
                                No hay datos
                            </td>
                        </tr>
                    )}
            </tbody>
        </table>
    )
        
    
}







