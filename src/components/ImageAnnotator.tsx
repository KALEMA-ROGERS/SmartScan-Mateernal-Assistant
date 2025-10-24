import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export const ImageAnnotator = ({ imageUrl, onSave }: { imageUrl: string, onSave: (annotation: string, notes: string) => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [notes, setNotes] = useState("");

  const handleMouseDown = (e: React.MouseEvent) => {
    setDrawing(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.beginPath();
        ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!drawing) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
        ctx.strokeStyle = "#2563eb";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  };

  const handleMouseUp = () => setDrawing(false);

  return (
    <div className="flex flex-col gap-4 items-center">
      <div className="border rounded shadow bg-white p-2">
        <canvas
          ref={canvasRef}
          width={400}
          height={300}
          style={{ background: `url(${imageUrl}) center/contain no-repeat`, cursor: "crosshair" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        />
      </div>
      <textarea
        className="input input-bordered w-full max-w-md"
        placeholder="Add notes about this scan..."
        value={notes}
        onChange={e => setNotes(e.target.value)}
        rows={3}
      />
      <Button variant="medical" onClick={() => {
        const annotation = canvasRef.current?.toDataURL() || "";
        onSave(annotation, notes);
      }}>Save Annotation & Notes</Button>
    </div>
  );
};
