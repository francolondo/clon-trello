export interface Tarea {
    id: string;
    titulo: string;
    descripcion?: string;
}

export interface Columna {
    id: string;
    titulo: string;
    tareas: Tarea[];
}