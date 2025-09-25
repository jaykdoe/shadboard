import styled from '@emotion/styled';
import React, { useState, useEffect, useRef } from 'react';
import { LMStudioClient } from "@lmstudio/sdk";
const client = new LMStudioClient();

const model = await client.embedding.model("nomic-embed-text-v1.5");

const { embedding } = await model.embed("Hello, world!");

// Extend the Window interface to include hljs and MathJax
declare global {
  interface Window {
    hljs: {
      highlightAll: () => void;
      highlightElement: (element: HTMLElement) => void;
    };
    MathJax: {
      typesetPromise: (elements?: HTMLElement[]) => Promise<void>;
    };
    marked: {
      parse: (markdown: string) => string;
    };
  }
}

const ChatApp = () => {
  const chatContainerRef = useRef(null);
  const [serverUrl, setServerUrl] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('Disconnected');
  const [isConnected, setIsConnected] = useState(false);
  const [currentModel, setCurrentModel] = useState('');
  const [models, setModels] = useState([]);
  const [chats, setChats] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [pendingImage, setPendingImage] = useState(null);
  const [userInput, setUserInput] = useState('');

  useEffect(() => {
    // Initialize Highlight.js and MathJax
    if (window.hljs) {
      window.hljs.highlightAll();
    }
    if (window.MathJax) {
      window.MathJax.typesetPromise();
    }
  }, []);

  const attachCopyButtons = (container) => {
    container.querySelectorAll('pre').forEach(pre => {
      if (!pre.querySelector('.copy-btn')) {
        pre.style.position = 'relative';
        const button = document.createElement('button');
        button.className = 'copy-btn';
        button.innerHTML = '<i className="fas fa-copy"></i> Copy';
        button.addEventListener('click', () => {
          const codeText = pre.querySelector('code').innerText;
          navigator.clipboard.writeText(codeText)
            .then(() => {
              button.innerText = "Copied!";
              setTimeout(() => {
                button.innerHTML = '<i className="fas fa-copy"></i> Copy';
              }, 2000);
            })
            .catch(err => {
              console.error('Failed to copy code: ', err);
            });
        });
        pre.appendChild(button);
      }
    });
  };

  const addMessage = (content, isUser, metrics = null, store = true) => {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', isUser ? 'user-message' : 'assistant-message');
    
    const headerDiv = document.createElement('div');
    headerDiv.classList.add('message-header');
    headerDiv.textContent = isUser ? 'You' : 'Assistant';
    messageDiv.appendChild(headerDiv);
    
    if (!isUser && currentModel) {
      const modelDiv = document.createElement('div');
      modelDiv.classList.add('message-model');
      modelDiv.textContent = currentModel;
      messageDiv.appendChild(modelDiv);
    }
    
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.innerHTML = window.marked.parse(content);
    messageDiv.appendChild(contentDiv);
    
    if (metrics) {
      const metricsDiv = document.createElement('div');
      metricsDiv.classList.add('message-metrics');
      metricsDiv.textContent = metrics;
      messageDiv.appendChild(metricsDiv);
    }
    
    chatContainerRef.current.appendChild(messageDiv);
    chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    
    messageDiv.querySelectorAll('pre code').forEach(block => {
      window.hljs.highlightElement(block);
    });
    
    if (typeof window.MathJax !== 'undefined') {
      window.MathJax.typesetPromise([messageDiv]).catch(err => console.error('MathJax typeset failed:', err));
    }
    
    attachCopyButtons(messageDiv);
    
    if (store && currentChat) {
      const updatedChats = chats.map(chat => {
        if (chat.id === currentChat.id) {
          return { ...chat, messages: [...chat.messages, { content, isUser, metrics, isImage: false }] };
        }
        return chat;
      });
      setChats(updatedChats);
    }
  };

  const addImageMessage = (dataURL, promptText) => {
    addMessage(`<img src="${dataURL}" style="max-width:100%; border-radius: var(--border-radius);" />`, true);
    const updatedChats = chats.map(chat => {
      if (chat.id === currentChat.id) {
        const updatedMessages = chat.messages.map((msg, index) => {
          if (index === chat.messages.length - 1) {
            return { ...msg, isImage: true, imageData: dataURL, text: promptText };
          }
          return msg;
        });
        return { ...chat, messages: updatedMessages };
      }
      return chat;
    });
    setChats(updatedChats);
  };

  const createNewChat = () => {
    const chatId = Date.now();
    const newChat = { id: chatId, name: `Conversation ${chats.length + 1}`, messages: [] };
    setChats([...chats, newChat]);
    setCurrentChat(newChat);
    if (chatContainerRef.current) chatContainerRef.current.innerHTML = '';
  };

  const updateChatList = () => {
    // React will handle rendering the chat list in the UI
  };

  const loadChat = (chat) => {
    if (chatContainerRef.current) chatContainerRef.current.innerHTML = '';
    chat.messages.forEach(message => {
      addMessage(message.content, message.isUser, message.metrics, false);
    });
  };

  const showContextMenu = (x, y, chatId) => {
    // Implement context menu logic
  };

  const deleteChat = (chatId) => {
    const updatedChats = chats.filter(chat => chat.id !== chatId);
    setChats(updatedChats);
    if (currentChat && currentChat.id === chatId) {
      setCurrentChat(updatedChats.length > 0 ? updatedChats[0] : null);
      if (!updatedChats.length) createNewChat();
      else loadChat(updatedChats[0]);
    }
  };

  const ejectCurrentModel = async (oldModel) => {
    try {
      await fetch(`${serverUrl}/v1/model/eject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: oldModel })
      });
      console.log(`Model ${oldModel} ejected.`);
    } catch (error) {
      console.error("Error ejecting model:", error);
    }
  };

  const buildConversationHistory = () => {
    const systemPrompt = currentChat.messages.some(msg => msg.isImage)
      ? "You are an AI assistant that analyzes images."
      : "You are an intelligent assistant. You always provide well-reasoned answers that are both correct and helpful.";
    const history = [{ role: 'system', content: systemPrompt }];
    currentChat.messages.forEach(msg => {
      if (msg.isImage) {
        history.push({
          role: msg.isUser ? 'user' : 'assistant',
          content: [
            { type: "text", text: msg.text || "What's in this image?" },
            { type: "image_url", image_url: { url: msg.imageData } }
          ]
        });
      } else {
        history.push({ role: msg.isUser ? 'user' : 'assistant', content: msg.content });
      }
    });
    return history;
  };

  const connectToServer = async () => {
    if (!serverUrl) {
      setConnectionStatus('Please enter a valid server address');
      return;
    }
    try {
      setConnectionStatus('Connecting...');
      const response = await fetch(`${serverUrl}/v1/models`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error('Server response was not ok');
      const data = await response.json();
      if (data?.data?.length > 0) {
        setModels(data.data);
        setCurrentModel(data.data[0].id);
        setIsConnected(true);
        setConnectionStatus('Connected');
        if (!currentChat) createNewChat();
        addMessage('Connected to LM Studio server. You can start chatting now!', false, null, false);
      } else {
        throw new Error('No models available');
      }
    } catch (error) {
      console.error('Error:', error);
      setConnectionStatus('Failed to connect');
      addMessage('Error: Unable to connect to the LM Studio server. Please check the address and try again.', false);
    }
  };

  const sendMessage = async () => {
    if (!userInput && !pendingImage) return;
    if (pendingImage) {
      let promptText = userInput || "What's in this image?";
      addImageMessage(pendingImage, promptText);
      setPendingImage(null);
      setUserInput('');
    } else {
      addMessage(userInput, true);
    }

    const conversationHistory = buildConversationHistory();

    const assistantMessageElement = document.createElement('div');
    assistantMessageElement.classList.add('message', 'assistant-message');

    const headerDiv = document.createElement('div');
    headerDiv.classList.add('message-header');
    headerDiv.textContent = 'Assistant';
    assistantMessageElement.appendChild(headerDiv);

    if (currentModel) {
      const modelDiv = document.createElement('div');
      modelDiv.classList.add('message-model');
      modelDiv.textContent = currentModel;
      assistantMessageElement.appendChild(modelDiv);
    }

    const assistantContentDiv = document.createElement('div');
    assistantContentDiv.classList.add('message-content');
    assistantMessageElement.appendChild(assistantContentDiv);

    chatContainerRef.current.appendChild(assistantMessageElement);
    chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;

    setUserInput('');
    setIsConnected(false);

    try {
      const response = await fetch(`${serverUrl}/v1/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: currentModel,
          messages: conversationHistory,
          temperature: 0.7,
          max_tokens: -1,
          stream: true
        })
      });
      if (!response.ok) throw new Error('Server response was not ok');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let accumulatedText = '';
      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n').filter(line => line.trim() !== '');
          for (const line of lines) {
            if (line.startsWith("data:")) {
              const dataStr = line.slice(5).trim();
              if (dataStr === "[DONE]") { done = true; break; }
              try {
                const parsed = JSON.parse(dataStr);
                const delta = parsed.choices[0].delta;
                if (delta?.content) {
                  accumulatedText += delta.content;
                  assistantContentDiv.innerHTML = window.marked.parse(accumulatedText);
                  assistantMessageElement.querySelectorAll('pre code').forEach(block => {
                    window.hljs.highlightElement(block);
                  });
                  attachCopyButtons(assistantMessageElement);
                  if (typeof window.MathJax !== 'undefined') {
                    window.MathJax.typesetPromise([assistantMessageElement]).catch(err => console.error(err));
                  }
                }
              } catch (err) {
                console.error("Error parsing stream chunk", err);
              }
            }
          }
        }
      }
      if (currentChat) {
        const updatedChats = chats.map(chat => {
          if (chat.id === currentChat.id) {
            return { ...chat, messages: [...chat.messages, { content: accumulatedText, isUser: false, isImage: false }] };
          }
          return chat;
        });
        setChats(updatedChats);
      }
    } catch (error) {
      console.error('Error:', error);
      addMessage('Error: Unable to get a response from the server. Please try again.', false);
      setIsConnected(false);
      setConnectionStatus('Disconnected');
    } finally {
      setIsConnected(true);
    }
  };

  return (
    <StyledWrapper>
    <div id="app">
      <div id="server-url-container">
        <input
          type="text"
          value={serverUrl}
          onChange={(e) => setServerUrl(e.target.value)}
          placeholder="Enter LM Studio server address"
        />
        <select
          value={currentModel}
          onChange={(e) => setCurrentModel(e.target.value)}
          disabled={models.length === 0}
        >
          <option value="">Select a model</option>
          {models.map(model => (
            <option key={model.id} value={model.id}>{model.id}</option>
          ))}
        </select>
        <button
          onClick={() => isConnected ? setIsConnected(false) : connectToServer()}
        >
          {isConnected ? 'Disconnect' : 'Connect'}
        </button>
      </div>
      <div id="connection-status">{connectionStatus}</div>
      <div id="main-content">
        <div id="chat-sidebar">
          <button id="toggle-sidebar"><i className="fas fa-bars"></i></button>
          <div className="sidebar-content">
            <div id="chat-sidebar-header"><span>Chats</span></div>
            <button id="new-chat-button" onClick={createNewChat}><i className="fas fa-plus"></i> New Chat</button>
            <ul id="chat-list">
              {chats.map(chat => (
                <li
                  key={chat.id}
                  className={currentChat && chat.id === currentChat.id ? 'active' : ''}
                  onClick={() => {
                    if (!currentChat || chat.id !== currentChat.id) {
                      setCurrentChat(chat);
                      loadChat(chat);
                    }
                  }}
                >
                  {chat.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div id="chat-section">
          <div id="chat-container" ref={chatContainerRef}></div>
          <div id="input-container">
            <button id="upload-button" onClick={() => document.getElementById('image-upload').click()}><i className="fas fa-image"></i></button>
            <input type="file" id="image-upload" accept="image/*" style={{ display: 'none' }} onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = (e) => {
                setPendingImage(e.target.result);
                document.getElementById('image-preview').innerHTML = `<img src="${e.target.result}" style="max-width:100%; border-radius: var(--border-radius);" />`;
                document.getElementById('image-preview').style.display = "block";
              };
              reader.readAsDataURL(file);
              e.target.value = "";
            }} />
            <div id="image-preview"></div>
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type a message..."
              disabled={!isConnected}
              onKeyPress={(e) => { if (e.key === 'Enter') sendMessage(); }}
            />
            <button id="send-button" onClick={sendMessage} disabled={!isConnected}><i className="fas fa-paper-plane"></i></button>
          </div>
        </div>
      </div>
      <div id="context-menu">Delete Chat</div>
    </div>
    </StyledWrapper>
  );
};

export default ChatApp;


const StyledWrapper = styled.div`
    :root {
      /* Purple themed color scheme */
      --background-color: #1e0a3c;
      --text-color: #ffffff;
      --input-background: #2c0f4b;
      --user-message-color: #6c2d8c;
      --assistant-message-color: #442a6f;
      --button-color: #8e44ad;
      --accent-color: #bb86fc;
      --border-radius: 8px;
      --transition-speed: 0.3s;
      --shadow: 0 2px 8px rgba(0,0,0,0.3);
    }
    * { box-sizing: border-box; }
    body, html {
      font-family: 'Inter', sans-serif;
      margin: 0;
      padding: 0;
      height: 100%;
      background-color: var(--background-color);
      color: var(--text-color);
    }
    #app { display: flex; flex-direction: column; height: 100%; }
    /* Header: Server URL & Model Selection */
    #server-url-container {
      padding: 0.75rem;
      background-color: var(--input-background);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      box-shadow: var(--shadow);
    }
    #server-url {
      flex-grow: 1;
      padding: 0.5rem 0.75rem;
      margin-right: 0.5rem;
      margin-bottom: 0.5rem;
      border: none;
      border-radius: var(--border-radius);
      background-color: var(--background-color);
      color: var(--text-color);
      font-size: 0.95rem;
    }
    /* Model selection dropdown */
    #model-select {
      padding: 0.5rem;
      font-size: 0.95rem;
      margin-right: 0.5rem;
      border: none;
      border-radius: var(--border-radius);
      background-color: var(--background-color);
      color: var(--text-color);
    }
    #connect-button {
      padding: 0.55rem 1rem;
      background-color: var(--button-color);
      color: var(--text-color);
      border: none;
      border-radius: var(--border-radius);
      cursor: pointer;
      font-size: 0.95rem;
      transition: background-color var(--transition-speed);
    }
    #connect-button:hover { background-color: var(--accent-color); }
    #connection-status {
      width: 100%;
      text-align: center;
      padding: 0.5rem;
      font-size: 0.85rem;
      background-color: var(--input-background);
      color: #ddd;
    }
    /* Main content: sidebar + chat area */
    #main-content {
      display: flex;
      flex-grow: 1;
      overflow: hidden;
    }
    /* Chat sidebar */
    #chat-sidebar {
      width: 250px;
      background-color: var(--input-background);
      border-right: 1px solid #333;
      overflow: hidden;
      transition: width var(--transition-speed) ease;
      position: relative;
      flex-shrink: 0;
    }
    #chat-sidebar.collapsed { width: 40px; }
    /* Toggle sidebar button (right offset) */
    #toggle-sidebar {
      position: absolute;
      top: 10px;
      right: 10px;
      background-color: var(--button-color);
      border: none;
      border-radius: 50%;
      width: 30px;
      height: 30px;
      color: var(--text-color);
      cursor: pointer;
      transition: background-color var(--transition-speed);
      z-index: 10;
    }
    #toggle-sidebar:hover { background-color: var(--accent-color); }
    /* Sidebar content */
    .sidebar-content {
      padding: 1rem;
      transition: opacity var(--transition-speed) ease;
    }
    #chat-sidebar.collapsed .sidebar-content {
      opacity: 0;
      pointer-events: none;
    }
    #chat-sidebar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      font-size: 1.1rem;
      font-weight: 600;
    }
    #new-chat-button {
      width: 100%;
      padding: 0.5rem;
      border: none;
      border-radius: var(--border-radius);
      background-color: var(--button-color);
      color: var(--text-color);
      cursor: pointer;
      margin-bottom: 1rem;
      transition: background-color var(--transition-speed);
      font-size: 0.9rem;
    }
    #new-chat-button:hover { background-color: var(--accent-color); }
    #chat-list { list-style: none; padding: 0; margin: 0; }
    /* Chat titles */
    #chat-list li {
      padding: 0.75rem;
      border-radius: var(--border-radius);
      margin-bottom: 0.5rem;
      background-color: var(--background-color);
      cursor: pointer;
      transition: background-color var(--transition-speed);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-size: 0.9rem;
      position: relative;
    }
    #chat-list li:hover { background-color: var(--input-background); }
    #chat-list li.active { background-color: var(--button-color); font-weight: 600; }
    /* Custom context menu for deleting chats */
    #context-menu {
      display: none;
      position: absolute;
      background-color: var(--button-color);
      color: var(--text-color);
      padding: 0.5rem;
      border-radius: 4px;
      z-index: 1000;
      cursor: pointer;
      font-size: 0.9rem;
    }
    /* Chat section */
    #chat-section {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      background: linear-gradient(135deg, #2c0f4b, #1e0a3c);
      padding: 1rem;
      border-radius: 10px;
      margin: 1rem;
    }
    #chat-container {
      flex-grow: 1;
      overflow-y: auto;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      background: rgba(255,255,255,0.05);
      border-radius: 8px;
    }
    /* Message card styling */
    .message {
      max-width: 85%;
      padding: 0.75rem 1rem;
      border-radius: var(--border-radius);
      word-wrap: break-word;
      font-size: 0.95rem;
      line-height: 1.5;
      background-color: var(--assistant-message-color);
      box-shadow: var(--shadow);
      animation: fadeIn 0.3s ease;
    }
    .user-message { align-self: flex-end; background-color: var(--user-message-color); }
    .assistant-message { align-self: flex-start; background-color: var(--assistant-message-color); }
    .message-header {
      font-weight: 600;
      margin-bottom: 0.35rem;
      font-size: 0.85rem;
    }
    .message-model {
      font-size: 0.75rem;
      color: #ccc;
      margin-bottom: 0.35rem;
    }
    .message-content { margin-bottom: 0.5rem; }
    .message-metrics { font-size: 0.75rem; color: #ccc; text-align: right; }
    /* Enhanced Markdown styling */
    .message-content h1,
    .message-content h2,
    .message-content h3,
    .message-content h4,
    .message-content h5,
    .message-content h6 {
      margin: 0.5rem 0;
      font-weight: 600;
    }
    .message-content p { margin: 0.5rem 0; line-height: 1.6; }
    .message-content code {
      background-color: rgba(27,31,35,0.15);
      padding: 0.2em 0.4em;
      border-radius: 4px;
      font-family: Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace;
    }
    .message-content pre {
      background-color: #282c34;
      color: #abb2bf;
      padding: 0.8rem;
      overflow-x: auto;
      border-radius: 6px;
      margin: 0.5rem 0;
    }
    .message-content blockquote {
      border-left: 4px solid var(--button-color);
      margin: 1rem 0;
      padding: 0.5rem 1rem;
      color: #ccc;
      background: rgba(142,68,173,0.1);
    }
    /* Input container */
    #input-container {
      padding: 0.75rem;
      background-color: rgba(44,15,75,0.8);
      border-top: 1px solid #333;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      box-shadow: var(--shadow);
      border-radius: 10px;
    }
    /* Image upload button */
    #upload-button {
      background-color: var(--button-color);
      color: var(--text-color);
      border: none;
      border-radius: 50%;
      width: 2.75rem;
      height: 2.75rem;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: background-color var(--transition-speed);
    }
    #upload-button:hover { background-color: var(--accent-color); }
    /* Image preview */
    #image-preview { display: none; max-width: 50px; }
    #user-input {
      flex-grow: 1;
      padding: 0.6rem 0.75rem;
      border: none;
      border-radius: var(--border-radius);
      background-color: var(--background-color);
      color: var(--text-color);
      font-size: 0.95rem;
    }
    #user-input::placeholder { color: #bbb; }
    #send-button {
      background-color: var(--button-color);
      color: var(--text-color);
      border: none;
      border-radius: 50%;
      width: 2.75rem;
      height: 2.75rem;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: background-color var(--transition-speed);
    }
    #send-button:hover { background-color: var(--accent-color); }
    @media (max-width: 480px) {
      .message { max-width: 90%; }
      #server-url-container { flex-direction: column; align-items: stretch; }
      #server-url, #connect-button, #model-select { width: 100%; margin-right: 0; margin-bottom: 0.5rem; }
      #chat-sidebar { display: none; }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    /* Copy code button styles */
    .copy-btn {
      position: absolute;
      top: 5px;
      right: 5px;
      background-color: var(--accent-color);
      color: var(--text-color);
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.75rem;
      padding: 2px 6px;
      opacity: 0.8;
      transition: opacity 0.2s;
    }
    .copy-btn:hover { opacity: 1; }`