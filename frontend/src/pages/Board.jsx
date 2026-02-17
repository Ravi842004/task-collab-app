import { useEffect } from "react";
import { socket } from "../socket/socket";

export default function Board() {

  useEffect(() => {
    socket.on("taskUpdated", (task) => {
      console.log("🔥 Real-time Task Updated:", task);
    });

    return () => {
      socket.off("taskUpdated");
    };
  }, []);

  return (
    <div>
      <h1>Board Page</h1>
    </div>
  );
}