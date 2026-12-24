import React, { useState } from 'react';
import styles from '../ChatSection/chatSection.module.scss';
import { ChatMessage } from '../../../data/trek';
import { INITIAL_MESSAGES } from '../../../data/demoData';

interface ChatSectionProps {
  chatRoomId?: string;
  organizerName?: string;
  meetingPoint?: string;
  dateLabel?: string;
  crewCount?: number;
}

const ChatSection: React.FC<ChatSectionProps> = ({
  chatRoomId = 'default',
  organizerName = 'Organizer',
  meetingPoint = 'Base camp',
  dateLabel = 'Upcoming',
  crewCount = 4,
}) => {
  const [rooms, setRooms] = useState<Record<string, ChatMessage[]>>({});
  const [inputText, setInputText] = useState('');

  const messages = rooms[chatRoomId] ?? [
    {
      id: `${chatRoomId}-pinned`,
      author: organizerName.toUpperCase(),
      time: dateLabel,
      text: meetingPoint,
      systemTag: `POWERED BY ${organizerName.toUpperCase()}`,
    },
    ...(chatRoomId.startsWith('dep-') ? [] : INITIAL_MESSAGES.slice(1)),
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      author: 'You',
      time: 'Just now',
      text: inputText.trim(),
    };

    setRooms((prev) => ({
      ...prev,
      [chatRoomId]: [...messages, newMessage],
    }));
    setInputText('');
  };

  return (
    <aside className={styles.chatSidebar}>
      <div className={styles.chatHeader}>
        <h3 className={styles.chatTitle}>Crew chat</h3>
        <span className={styles.liveIndicator}>LIVE · {crewCount} MEMBERS</span>
      </div>

      <div className={styles.chatMessagesContainer}>
        {messages.map((msg) => (
          <div key={msg.id} className={styles.chatBubble}>
            <div className={styles.bubbleMeta}>
              <strong>{msg.systemTag || msg.author}</strong>
              <span>{msg.time}</span>
            </div>
            <p className={styles.bubbleText}>{msg.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.chatInputArea}>
        <form onSubmit={handleSendMessage} className={styles.chatInputRow}>
          <input
            type="text"
            placeholder="Message your crew..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button type="submit" className={styles.sendBtn} aria-label="Send message">
            ↑
          </button>
        </form>
        <div className={styles.chatDisclaimer}>
          Room: {chatRoomId} · Only expedition members can read this chat
        </div>
      </div>
    </aside>
  );
};

export default ChatSection;
