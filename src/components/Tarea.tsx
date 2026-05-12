import type { Tarea as TareaType } from "../types";
import { useDraggable } from "@dnd-kit/core";

interface props {
  tarea: TareaType;
}

function Tarea({ tarea }: props) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: tarea.id,
  });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white p-3 rounded shadow mb-2 cursor-grab"
    >
      <p>{tarea.titulo}</p>
    </div>
  );
}

export default Tarea;
