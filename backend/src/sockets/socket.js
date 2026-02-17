module.exports = (io) => {
  io.on("connection", (socket) => {
    socket.on("joinBoard", (boardId) => {
      socket.join(boardId);
    });

    socket.on("taskUpdate", ({ boardId, task }) => {
      io.to(boardId).emit("taskUpdated", task);
    });
  });
};