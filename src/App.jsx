import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import EngineStatus from './components/EngineStatus';
import ThemeToggle from './components/ThemeToggle';
import HomeScreen from './screens/HomeScreen';
import ChatScreen from './screens/ChatScreen';
import SearchScreen from './screens/SearchScreen';
import { COMING_SOON, useToast } from './components/Toast';
import { INITIAL_CONVERSATION } from './data/mock';
import styles from './App.module.css';

let nextId = 1;

const THEME_KEY = 'theme';
/** Last theme the user picked with the toggle; Light (the Figma default) otherwise. */
function readTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [theme, setTheme] = useState(readTheme);
  const [messages, setMessages] = useState(INITIAL_CONVERSATION);
  const [domain, setDomain] = useState('all');
  const composer = { domain, onDomainChange: setDomain };
  const notify = useToast();

  const navigate = (id) => {
    if (id === 'guide') notify(COMING_SOON); // no guide screen in Figma (decision 5-5)
    else setScreen(id);
  };

  useEffect(() => {
    // tokens.css switches every variable on :root[data-theme='dark'].
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage blocked — theme still works for this visit */
    }
  }, [theme]);

  const send = ({ text }) => {
    const id = nextId++;
    setMessages((prev) => [
      ...prev,
      { id: `sent-u${id}`, role: 'user', text },
      {
        id: `sent-a${id}`,
        role: 'assistant',
        time: new Date().toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' }),
        step: '분석 완료 · 데모 응답',
        paragraphs: ['데모 화면이라 분석 엔진에 연결되어 있지 않아요. 실제 응답은 API 연결 후 표시됩니다.'],
      },
    ]);
    setScreen('chat');
  };

  return (
    <div className={styles.app}>
      <Sidebar current={screen} onNavigate={navigate} />
      <main className={styles.main}>
        <div className={styles.systemControls}>
          <EngineStatus connected />
          <ThemeToggle mode={theme} onChange={setTheme} />
        </div>
        {screen === 'home' && <HomeScreen onSubmit={send} composer={composer} />}
        {screen === 'chat' && <ChatScreen messages={messages} onSubmit={send} composer={composer} />}
        {screen === 'search' && <SearchScreen />}
      </main>
    </div>
  );
}
