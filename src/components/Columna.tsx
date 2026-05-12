import type { Columna as ColumnaType } from '../types';
import Tarea from './Tarea';
import {useState} from 'react';
import { useDroppable } from '@dnd-kit/core'

interface props {
    columna: ColumnaType;
    onAgregarTarea: (columnaId: string, titulo: string) => void;
}

function Columna({ columna, onAgregarTarea }: props) {
    const [nuevoTitulo, setNuevoTitulo] = useState('')
    const { setNodeRef } = useDroppable({
        id: columna.id,
    })
    return (
        <div ref={setNodeRef} className="bg-gray-100 rounded p-4 w-80">
            <h2>{columna.titulo}</h2>
            {columna.tareas.map(tarea => (
                <Tarea key={tarea.id} tarea={tarea} />
            ))}
            <div className="flex items-center mt-2">
                <input
                    type="text"
                    placeholder="Nuevo título"
                    value={nuevoTitulo}
                    onChange={(e) => setNuevoTitulo(e.target.value)}
                    className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ml-2"
                    onClick={() => {
                        if (nuevoTitulo.trim()) {
                            onAgregarTarea(columna.id, nuevoTitulo);
                            setNuevoTitulo('');
                        }
                    }}
                >
                    Agregar Tarea
                </button>
            </div>
        </div>
    )
}

export default Columna;