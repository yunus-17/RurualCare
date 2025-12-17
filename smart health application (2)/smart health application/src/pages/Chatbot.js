 import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Mic, 
  MicOff,
  Phone,
  AlertCircle,
  Heart,
  Activity,
  FileText
} from 'lucide-react';
import './Chatbot.css';

const Chatbot = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'வணக்கம்! நான் உங்கள் AI மருத்துவ உதவியாளர். உங்களுக்கு எந்த உதவி தேவை?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    'தலைவலி எப்படி குறைக்கலாம்?',
    'காய்ச்சல் அறிகுறிகள் என்ன?',
    'உயர் இரத்த அழுத்தம் குறித்து தெரிந்து கொள்ளுங்கள்',
    'உணவு வழிமுறைகள்',
    'உடற்பயிற்சி பரிந்துரைகள்'
  ];

  const emergencyKeywords = ['அவசரம்', 'வேகமாக', 'உடனடி', 'தீவிரம்', 'ஆபத்து'];
  const emergencyResponse = 'இது அவசரகால சூழ்நிலையாகத் தெரிகிறது. உடனடியாக 108 அழைக்கவும் அல்லது அருகிலுள்ள மருத்துவமனைக்குச் செல்லவும்.';

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Emergency detection
    if (emergencyKeywords.some(keyword => message.includes(keyword))) {
      return emergencyResponse;
    }

    // Symptom-based responses
    if (message.includes('தலைவலி') || message.includes('headache')) {
      return 'தலைவலிக்கு பல காரணங்கள் இருக்கலாம். போதுமான தண்ணீர் குடியுங்கள், ஓய்வு எடுக்கவும். தீவிரமான தலைவலி இருந்தால் மருத்துவரை அணுகவும்.';
    }
    
    if (message.includes('காய்ச்சல்') || message.includes('fever')) {
      return 'காய்ச்சல் உடலின் இயற்கையான பாதுகாப்பு வழிமுறை. போதுமான திரவம் குடியுங்கள், ஓய்வு எடுக்கவும். 102°F க்கு மேல் இருந்தால் மருத்துவரை அணுகவும்.';
    }
    
    if (message.includes('இரத்த அழுத்தம்') || message.includes('blood pressure')) {
      return 'உயர் இரத்த அழுத்தத்தை கட்டுப்படுத்த உப்பு குறைவாக உண்ணுங்கள், வழக்கமான உடற்பயிற்சி செய்யுங்கள், மன அழுத்தத்தை குறைக்கவும்.';
    }
    
    if (message.includes('உணவு') || message.includes('food') || message.includes('diet')) {
      return 'ஆரோக்கியமான உணவு: பழங்கள், காய்கறிகள், முழு தானியங்கள், மெல்லிய புரதங்கள். பதப்படுத்தப்பட்ட உணவுகள், சர்க்கரை, உப்பு குறைவாக உண்ணுங்கள்.';
    }
    
    if (message.includes('உடற்பயிற்சி') || message.includes('exercise')) {
      return 'வாரத்திற்கு குறைந்தது 150 நிமிடங்கள் மிதமான உடற்பயிற்சி செய்யுங்கள். நடைபயிற்சி, ஓட்டம், நீச்சல், சைக்கிள் ஓட்டுதல் போன்றவை நல்லது.';
    }
    
    if (message.includes('மருந்து') || message.includes('medicine')) {
      return 'மருந்துகளை மருத்துவரின் ஆலோசனையுடன் மட்டுமே எடுத்துக்கொள்ளுங்கள். சுய மருந்து சிகிச்சை தவிர்க்கவும்.';
    }

    // Default responses
    const defaultResponses = [
      'நான் உங்களுக்கு அடிப்படை மருத்துவ தகவல்களை மட்டுமே வழங்க முடியும். தீவிர அறிகுறிகள் இருந்தால் மருத்துவரை அணுகவும்.',
      'இது ஒரு பொது மருத்துவ தகவல் மட்டுமே. தனிப்பட்ட மருத்துவ ஆலோசனைக்கு மருத்துவரை அணுகவும்.',
      'உங்கள் அறிகுறிகள் தொடர்ந்து இருந்தால் அல்லது மோசமாகினால் உடனடியாக மருத்துவ உதவி பெறவும்.',
      'நான் AI உதவியாளன். தீவிர மருத்துவ சிக்கல்களுக்கு மருத்துவரின் ஆலோசனை தேவை.'
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: generateBotResponse(inputMessage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question) => {
    setInputMessage(question);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const emergencyActions = [
    {
      icon: Phone,
      title: '108 அழைப்பு',
      description: 'அவசரகால சேவை',
      action: () => window.open('tel:108')
    },
    {
      icon: AlertCircle,
      title: 'அவசர மருத்துவமனை',
      description: 'அருகிலுள்ள மருத்துவமனை',
      action: () => window.open('https://maps.google.com/?q=emergency+hospital')
    }
  ];

  if (!user) {
    return (
      <div className="chatbot-page">
        <div className="container">
          <div className="auth-required">
            <h2 className="tamil-title">உள்நுழைவு தேவை</h2>
            <p className="tamil-text">AI சாட்பாட் பயன்படுத்த உள்நுழைய வேண்டும்</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chatbot-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <span className="tamil-title">AI சாட்பாட்</span>
            <span className="page-title-en">AI Medical Assistant</span>
          </h1>
          <p className="page-description">
            <span className="tamil-text">உடனடி மருத்துவ ஆலோசனை மற்றும் கேள்வி-பதில்</span>
            <span className="page-description-en">Instant medical advice and Q&A</span>
          </p>
        </div>

        <div className="chatbot-container">
          <div className="chatbot-sidebar">
            <div className="sidebar-section">
              <h3 className="sidebar-title">
                <span className="tamil-text">விரைவான கேள்விகள்</span>
                <span className="sidebar-title-en">Quick Questions</span>
              </h3>
              <div className="quick-questions">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="quick-question-btn"
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-title">
                <span className="tamil-text">அவசர சேவைகள்</span>
                <span className="sidebar-title-en">Emergency Services</span>
              </h3>
              <div className="emergency-actions">
                {emergencyActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={index}
                      className="emergency-action-btn"
                      onClick={action.action}
                    >
                      <Icon size={20} />
                      <div>
                        <div className="action-title">{action.title}</div>
                        <div className="action-description">{action.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sidebar-section">
              <div className="disclaimer">
                <AlertCircle size={20} />
                <div>
                  <h4 className="tamil-text">முக்கிய குறிப்பு</h4>
                  <p className="tamil-text">
                    இது AI உதவியாளன் மட்டுமே. தீவிர அறிகுறிகள் இருந்தால் மருத்துவரை அணுகவும்.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="chatbot-main">
            <div className="chat-header">
              <div className="bot-info">
                <Bot className="bot-avatar" />
                <div>
                  <h3 className="tamil-text">AI மருத்துவ உதவியாளர்</h3>
                  <p className="status-text">ஆன்லைன்</p>
                </div>
              </div>
            </div>

            <div className="chat-messages">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`message ${message.type === 'user' ? 'user-message' : 'bot-message'}`}
                >
                  <div className="message-avatar">
                    {message.type === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className="message-content">
                    <div className="message-text">
                      {message.content}
                    </div>
                    <div className="message-time">
                      {message.timestamp.toLocaleTimeString('ta-IN', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="message bot-message typing">
                  <div className="message-avatar">
                    <Bot size={20} />
                  </div>
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input">
              <div className="input-container">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்..."
                  className="message-input"
                  rows="1"
                />
                <div className="input-actions">
                  <button
                    className={`voice-button ${isListening ? 'listening' : ''}`}
                    onClick={() => setIsListening(!isListening)}
                  >
                    {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                  </button>
                  <button
                    className="send-button"
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
