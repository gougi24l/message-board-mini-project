import MessageCard from "./messageCard";

export default function MessageList({ messages, handleDelete }) {
  return (
    <div>
      {messages.map((msg) => (
        <MessageCard
          key={msg.id}
          msg={msg}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
}