import {useState} from 'react'
import type {Columna} from './types'
import ColumnaComponente from './components/Columna';
import { DndContext } from '@dnd-kit/core'
import Tarea from './components/Tarea';

const columnasIniciales: Columna[] = [
  {id: 'todo', titulo: 'Por Hacer', tareas: []},
  {id: 'progress', titulo: 'En Progreso', tareas: []},
  {id: 'done', titulo: 'Hecho', tareas: []}
]


function App() {
  const [columnas, setColumnas] = useState<Columna[]>(columnasIniciales)
  const agregarTarea = (columnaId: string, titulo: string) => {
  setColumnas(columnas.map(col => {
    if (col.id === columnaId) {
      return {
        ...col,
        tareas: [...col.tareas, {id: Date.now().toString(), titulo}]
      }
    }
    return col
  }))
}
const moverTarea = (tareaId: string, columnaDestinoId: string) => {
  let tareaMovida : Tarea | undefined

  const columnasActualizadas = columnas.map(col => {
    const tarea = col.tareas.find(t => t.id === tareaId)
    if (tarea) {
      tareaMovida = tarea
      return {...col, tareas: col.tareas.filter(t => t.id !== tareaId)}
    }
    return col
  })

  setColumnas(columnasActualizadas.map(col => {
    if (col.id === columnaDestinoId && tareaMovida) {
      return {...col, tareas: [...col.tareas, tareaMovida]}
    }
    return col
  }))
}
  return (
    <DndContext onDragEnd={({ active , over}) =>{
      if (over) moverTarea(active.id as string, over.id as string)
    }}>
    <div className="flex gap-4 p-6 bg-gray-100">
      {columnas.map(col => (
        <ColumnaComponente
          key={col.id}
          columna={col}
          onAgregarTarea={agregarTarea}
        />
      ))}
    </div>
    </DndContext>
  )
}

export default App