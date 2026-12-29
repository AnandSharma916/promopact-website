"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./mockups.module.css";

type Message = { from: "bot" | "user"; text: string };

const QUESTIONS = [
  {
    ask: "What can you do?",
    reply: "I answer questions, collect leads and book appointments, any time of day. 🤖",
  },
  {
    ask: "Hindi mein baat karoge?",
    reply: "Bilkul! Main Hindi, English aur Hinglish, teeno mein baat kar sakta hoon. 🙏",
  },
  {
    ask: "Book a demo",
    reply: "Sure! Use the “Get a Free Demo” button on this page and our team will contact you. 📅",
  },
];

/** Small scripted chat that visitors can try; it does not send anything anywhere. */
export function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hi! 👋 Tap a question below to try me." },
  ]);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const ask = ({ ask, reply }: (typeof QUESTIONS)[number]) => {
    setMessages((all) => [...all, { from: "user", text: ask }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((all) => [...all, { from: "bot", text: reply }]);
      setTyping(false);
    }, 1100);
  };

  return (
    <div className={styles.chat}>
      <div className={styles.chatHead}>
        <span className={styles.botFace}>
          <i className="fa-solid fa-robot" aria-hidden="true"></i>
        </span>
        <span>
          <strong>Promo Assistant</strong>
          <small>Interactive demo</small>
        </span>
      </div>
      <div className={styles.chatList} ref={list} aria-live="polite">
        {messages.map((message, i) => (
          <p key={i} className={message.from === "bot" ? styles.fromBot : styles.fromUser}>
            {message.text}
          </p>
        ))}
        {typing && (
          <p className={`${styles.fromBot} ${styles.typing}`} aria-label="Typing">
            <span></span>
            <span></span>
            <span></span>
          </p>
        )}
      </div>
      <div className={styles.chatAsk}>
        {QUESTIONS.map((question) => (
          <button key={question.ask} disabled={typing} onClick={() => ask(question)}>
            {question.ask}
          </button>
        ))}
      </div>
    </div>
  );
}
