import React, { useState } from 'react';
import { 
  Stethoscope, 
  Home, 
  Brain, 
  ChevronDown, 
  Search, 
  MessageCircle,
  Volume2
} from 'lucide-react';
import './RuralHealth.css';

const RuralHealth = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', tamil: 'அனைத்தும்', english: 'All' },
    { id: 'fever', tamil: 'காய்ச்சல்', english: 'Fever-related' },
    { id: 'respiratory', tamil: 'சளி', english: 'Respiratory' },
    { id: 'stomach', tamil: 'வயிறு', english: 'Stomach' },
    { id: 'vector', tamil: 'கொசு நோய்கள்', english: 'Vector-borne' },
    { id: 'skin', tamil: 'தோல்', english: 'Skin & Wounds' }
  ];

  const diseases = [
    {
      id: 'fever',
      tamilTitle: 'காய்ச்சல்',
      englishTitle: 'Fever',
      symptoms: [
        'உயர் வெப்பம் (High temperature)',
        'சளி / நடுக்கம் (Cold / Shivering)',
        'உடல் வலி (Body pain)',
        'தலைவலி (Headache)'
      ]
    },
    {
      id: 'cold',
      tamilTitle: 'சளி',
      englishTitle: 'Cold',
      symptoms: [
        'மூக்கடைப்பு (Nasal congestion)',
        'தும்மல் (Sneezing)',
        'கண் நீர் (Watery eyes)',
        'தொண்டை வலி (Sore throat)'
      ]
    }
  ];

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleChatBot = (diseaseId) => {
    // Handle chat bot functionality
    console.log(`Chat with bot for ${diseaseId}`);
  };

  const handleSpeakerClick = (diseaseId) => {
    // Handle text-to-speech functionality
    console.log(`Speak symptoms for ${diseaseId}`);
  };

  return (
    <div className="rural-health-page">
      {/* Header Section */}
      <header className="rural-header">
        <div className="header-container">
          <div className="header-brand">
            <Stethoscope className="header-icon" />
            <h1 className="header-title tamil-text">
              கிராமப்புற சுகாதார வழிகாட்டி
            </h1>
          </div>
          
          <nav className="header-nav">
            <a href="/" className="nav-item active">
              <Home className="nav-icon" />
              <span className="nav-text tamil-text">முகப்பு</span>
            </a>
            <a href="/quiz" className="nav-item">
              <Brain className="nav-icon" />
              <span className="nav-text tamil-text">விழிப்புணர்வு வினாடி வினா</span>
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Categories Section */}
        <section className="categories-section fade-in">
          <div className="categories-header">
            <h2 className="categories-title tamil-text">வகைகள் (Categories)</h2>
            <ChevronDown className="categories-icon" />
          </div>
          
          <div className="categories-grid">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category.id)}
              >
                <span className="category-text tamil-text">
                  {category.tamil} / {category.english}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Search Section */}
        <section className="search-section fade-in">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="நோய் பெயரை தேடவும்..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <Search className="search-icon" />
          </div>
        </section>

        {/* Symptom Checker Section */}
        <section className="symptom-checker-section fade-in">
          <div className="symptom-checker-card">
            <div className="symptom-checker-header">
              <h3 className="symptom-checker-title tamil-text">
                அறிகுறி சரிபார்ப்பு (Symptom Checker)
              </h3>
              <button className="symptom-checker-btn">
                திறக்க
              </button>
            </div>
          </div>
        </section>

        {/* Disease Cards Section */}
        <section className="disease-cards-section fade-in">
          <div className="disease-cards-grid">
            {diseases.map((disease) => (
              <div key={disease.id} className="disease-card slide-in">
                <div className="disease-card-header">
                  <h3 className="disease-card-title tamil-text">
                    {disease.tamilTitle} ({disease.englishTitle})
                  </h3>
                  <div className="disease-card-icons">
                    <Stethoscope className="disease-icon" />
                    <Volume2 
                      className="speaker-icon" 
                      onClick={() => handleSpeakerClick(disease.id)}
                    />
                  </div>
                </div>
                
                <div className="disease-symptoms">
                  <h4 className="symptoms-title tamil-text">அடையாளங்கள்</h4>
                  <ul className="symptoms-list">
                    {disease.symptoms.map((symptom, index) => (
                      <li key={index} className="symptom-item tamil-text">
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="disease-card-footer">
                  <button 
                    className="chat-bot-btn"
                    onClick={() => handleChatBot(disease.id)}
                  >
                    <MessageCircle className="chat-bot-icon" />
                    <span className="chat-bot-text tamil-text">பாட்டுடன் உரையாட</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default RuralHealth;
