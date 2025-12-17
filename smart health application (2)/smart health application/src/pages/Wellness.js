import React, { useState } from 'react';
import { 
  Activity, 
  Apple, 
  Droplets, 
  Moon, 
  Sun,
  Heart,
  Brain,
  Zap,
  Target,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import './Wellness.css';

const Wellness = () => {
  const [activeTab, setActiveTab] = useState('diet');

  const wellnessTabs = [
    { id: 'diet', label: 'உணவு ஆலோசனை', labelEn: 'Diet Advice', icon: Apple },
    { id: 'exercise', label: 'உடற்பயிற்சி', labelEn: 'Exercise', icon: Activity },
    { id: 'mental', label: 'மன ஆரோக்கியம்', labelEn: 'Mental Health', icon: Brain },
    { id: 'sleep', label: 'உறக்கம்', labelEn: 'Sleep', icon: Moon },
    { id: 'hydration', label: 'நீர் உட்கொள்ளல்', labelEn: 'Hydration', icon: Droplets }
  ];

  const dietAdvice = [
    {
      category: 'பழங்கள்',
      items: ['வாழைப்பழம்', 'ஆப்பிள்', 'திராட்சை', 'ஆரஞ்சு', 'பப்பாளி'],
      benefits: 'வைட்டமின்கள் மற்றும் நார்ச்சத்து நிறைந்தது'
    },
    {
      category: 'காய்கறிகள்',
      items: ['கேரட்', 'ப்ரோக்கோலி', 'சுண்ணாம்பு', 'பீன்ஸ்', 'தக்காளி'],
      benefits: 'ஆன்டிஆக்ஸிடன்ட்கள் மற்றும் மினரல்கள் நிறைந்தது'
    },
    {
      category: 'முழு தானியங்கள்',
      items: ['கோதுமை', 'அரிசி', 'ஓட்ஸ்', 'கினோவா', 'பார்லி'],
      benefits: 'நார்ச்சத்து மற்றும் சிக்கலான கார்போஹைட்ரேட்டுகள்'
    },
    {
      category: 'மெல்லிய புரதங்கள்',
      items: ['மீன்', 'கோழி', 'டோஃபு', 'பீன்ஸ்', 'விதைகள்'],
      benefits: 'உடல் வளர்ச்சி மற்றும் பழுதுபார்ப்புக்கு தேவை'
    }
  ];

  const exerciseRoutines = [
    {
      name: 'காலை உடற்பயிற்சி',
      duration: '30 நிமிடங்கள்',
      exercises: ['நடைபயிற்சி', 'ஸ்ட்ரெச்சிங்', 'யோகா'],
      benefits: 'உடல் வெப்பமடைதல் மற்றும் மனநிலை மேம்பாடு'
    },
    {
      name: 'வாராந்திர ஓட்டம்',
      duration: '45 நிமிடங்கள்',
      exercises: ['ஓட்டம்', 'நடைபயிற்சி', 'குளிர்விப்பு'],
      benefits: 'இதய ஆரோக்கியம் மற்றும் எடை குறைப்பு'
    },
    {
      name: 'வலிமை பயிற்சி',
      duration: '60 நிமிடங்கள்',
      exercises: ['வெட் லிஃப்டிங்', 'புஷ்-அப்ஸ்', 'ச்க்வாட்ஸ்'],
      benefits: 'தசை வலிமை மற்றும் எலும்பு ஆரோக்கியம்'
    }
  ];

  const mentalHealthTips = [
    'ஒவ்வொரு நாளும் 10-15 நிமிடங்கள் மெடிடேஷன் செய்யுங்கள்',
    'போதுமான உறக்கம் எடுக்கவும் (7-9 மணி நேரம்)',
    'நண்பர்கள் மற்றும் குடும்பத்துடன் நேரம் செலவழிக்கவும்',
    'புதிய பொழுதுபோக்குகளை கற்றுக்கொள்ளுங்கள்',
    'மன அழுத்தத்தை குறைக்க நடைபயிற்சி செய்யுங்கள்',
    'நேர்மறை சிந்தனையை பயிற்சி செய்யுங்கள்',
    'தொழில்முறை உதவி தேவைப்பட்டால் மருத்துவரை அணுகவும்'
  ];

  const sleepTips = [
    'ஒவ்வொரு நாளும் ஒரே நேரத்தில் படுக்கைக்குச் செல்லுங்கள்',
    'படுக்கைக்குச் செல்வதற்கு 1 மணி நேரம் முன்பு திரைகளை அணைக்கவும்',
    'படுக்கையறையை குளிர்ச்சியாகவும் இருட்டாகவும் வைக்கவும்',
    'காபி மற்றும் கேஃபின் குறைவாக உட்கொள்ளுங்கள்',
    'படுக்கைக்கு முன் ஹெவி உணவு சாப்பிட வேண்டாம்',
    'படுக்கைக்கு முன் ரிலாக்ஸிங் செயல்பாடுகளை செய்யுங்கள்'
  ];

  const hydrationTips = [
    'ஒவ்வொரு நாளும் 8-10 கிளாஸ் தண்ணீர் குடியுங்கள்',
    'காலையில் எழுந்தவுடன் 1-2 கிளாஸ் தண்ணீர் குடியுங்கள்',
    'உடற்பயிற்சிக்கு முன்னும் பின்னும் தண்ணீர் குடியுங்கள்',
    'பழங்கள் மற்றும் காய்கறிகளில் இருந்து திரவம் பெறுங்கள்',
    'மது மற்றும் கேஃபின் குறைவாக உட்கொள்ளுங்கள்',
    'உங்கள் சிறுநீர் நிறத்தை கண்காணிக்கவும்'
  ];

  const wellnessGoals = [
    { id: 1, title: 'ஒவ்வொரு நாளும் 10,000 படிகள்', completed: false },
    { id: 2, title: '8 கிளாஸ் தண்ணீர் குடிக்கவும்', completed: true },
    { id: 3, title: '5 பழங்கள் மற்றும் காய்கறிகள்', completed: false },
    { id: 4, title: '7 மணி நேரம் உறக்கம்', completed: true },
    { id: 5, title: '30 நிமிடங்கள் உடற்பயிற்சி', completed: false }
  ];

  const renderDietContent = () => (
    <div className="wellness-content">
      <div className="content-header">
        <h3 className="tamil-title">ஆரோக்கியமான உணவு பரிந்துரைகள்</h3>
        <p className="tamil-text">உங்கள் ஆரோக்கியத்தை மேம்படுத்தும் உணவுகள்</p>
      </div>
      
      <div className="diet-categories">
        {dietAdvice.map((category, index) => (
          <div key={index} className="diet-category">
            <h4 className="category-title">{category.category}</h4>
            <div className="food-items">
              {category.items.map((item, itemIndex) => (
                <span key={itemIndex} className="food-item">{item}</span>
              ))}
            </div>
            <p className="category-benefits">{category.benefits}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderExerciseContent = () => (
    <div className="wellness-content">
      <div className="content-header">
        <h3 className="tamil-title">உடற்பயிற்சி வழிகாட்டுதல்</h3>
        <p className="tamil-text">உங்கள் உடல் ஆரோக்கியத்தை மேம்படுத்தும் பயிற்சிகள்</p>
      </div>
      
      <div className="exercise-routines">
        {exerciseRoutines.map((routine, index) => (
          <div key={index} className="exercise-routine">
            <div className="routine-header">
              <h4 className="routine-name">{routine.name}</h4>
              <div className="routine-duration">
                <Clock size={16} />
                <span>{routine.duration}</span>
              </div>
            </div>
            <div className="routine-exercises">
              {routine.exercises.map((exercise, exIndex) => (
                <span key={exIndex} className="exercise-item">{exercise}</span>
              ))}
            </div>
            <p className="routine-benefits">{routine.benefits}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMentalHealthContent = () => (
    <div className="wellness-content">
      <div className="content-header">
        <h3 className="tamil-title">மன ஆரோக்கிய குறிப்புகள்</h3>
        <p className="tamil-text">உங்கள் மன ஆரோக்கியத்தை பராமரிக்கும் வழிகள்</p>
      </div>
      
      <div className="tips-list">
        {mentalHealthTips.map((tip, index) => (
          <div key={index} className="tip-item">
            <div className="tip-number">{index + 1}</div>
            <p className="tamil-text">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSleepContent = () => (
    <div className="wellness-content">
      <div className="content-header">
        <h3 className="tamil-title">உறக்கம் குறிப்புகள்</h3>
        <p className="tamil-text">ஆரோக்கியமான உறக்கத்திற்கான வழிகாட்டுதல்</p>
      </div>
      
      <div className="tips-list">
        {sleepTips.map((tip, index) => (
          <div key={index} className="tip-item">
            <div className="tip-number">{index + 1}</div>
            <p className="tamil-text">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderHydrationContent = () => (
    <div className="wellness-content">
      <div className="content-header">
        <h3 className="tamil-title">நீர் உட்கொள்ளல் குறிப்புகள்</h3>
        <p className="tamil-text">உங்கள் உடலுக்கு போதுமான திரவம் வழங்குங்கள்</p>
      </div>
      
      <div className="tips-list">
        {hydrationTips.map((tip, index) => (
          <div key={index} className="tip-item">
            <div className="tip-number">{index + 1}</div>
            <p className="tamil-text">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'diet':
        return renderDietContent();
      case 'exercise':
        return renderExerciseContent();
      case 'mental':
        return renderMentalHealthContent();
      case 'sleep':
        return renderSleepContent();
      case 'hydration':
        return renderHydrationContent();
      default:
        return renderDietContent();
    }
  };

  return (
    <div className="wellness-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <span className="tamil-title">நல ஆலோசனை</span>
            <span className="page-title-en">Wellness Advice</span>
          </h1>
          <p className="page-description">
            <span className="tamil-text">ஆரோக்கியமான வாழ்க்கைக்கான வழிகாட்டுதல்</span>
            <span className="page-description-en">Guidance for healthy living</span>
          </p>
        </div>

        <div className="wellness-container">
          <div className="wellness-sidebar">
            <div className="wellness-tabs">
              {wellnessTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    className={`wellness-tab ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={20} />
                    <div className="tab-text">
                      <span className="tamil-text">{tab.label}</span>
                      <span className="tab-text-en">{tab.labelEn}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="wellness-goals">
              <h3 className="goals-title">
                <span className="tamil-title">ஆரோக்கிய இலக்குகள்</span>
                <span className="goals-title-en">Wellness Goals</span>
              </h3>
              <div className="goals-list">
                {wellnessGoals.map((goal) => (
                  <div key={goal.id} className={`goal-item ${goal.completed ? 'completed' : ''}`}>
                    <div className="goal-checkbox">
                      {goal.completed ? <CheckCircle size={16} /> : <div className="empty-circle" />}
                    </div>
                    <span className="goal-text">{goal.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="wellness-main">
            {renderContent()}
          </div>
        </div>

        {/* Wellness Stats */}
        <div className="wellness-stats">
          <h2 className="section-title">
            <span className="tamil-title">ஆரோக்கிய புள்ளிவிவரங்கள்</span>
            <span className="section-title-en">Wellness Statistics</span>
          </h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <Heart size={32} />
              </div>
              <div className="stat-info">
                <div className="stat-number">75%</div>
                <div className="stat-label">
                  <span className="tamil-text">ஆரோக்கிய உணவு</span>
                  <span className="stat-label-en">Healthy Diet</span>
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Activity size={32} />
              </div>
              <div className="stat-info">
                <div className="stat-number">60%</div>
                <div className="stat-label">
                  <span className="tamil-text">உடற்பயிற்சி</span>
                  <span className="stat-label-en">Exercise</span>
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Moon size={32} />
              </div>
              <div className="stat-info">
                <div className="stat-number">80%</div>
                <div className="stat-label">
                  <span className="tamil-text">உறக்கம்</span>
                  <span className="stat-label-en">Sleep</span>
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Droplets size={32} />
              </div>
              <div className="stat-info">
                <div className="stat-number">90%</div>
                <div className="stat-label">
                  <span className="tamil-text">நீர் உட்கொள்ளல்</span>
                  <span className="stat-label-en">Hydration</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Special Feature Button */}
        <div className="wellness-feature-section">
          <div className="feature-card">
            <div className="feature-content">
              <div className="feature-icon-wrapper">
                <Sparkles className="feature-icon" size={48} />
              </div>
              <div className="feature-text">
                <h3 className="feature-title">
                  <span className="tamil-title">ஆரோக்கிய நண்பனைக் கண்டுபிடிக்க</span>
                  <span className="feature-title-en">Discover Your Health Companion</span>
                </h3>
                <p className="feature-description">
                  <span className="tamil-text">வீட்டு வைத்தியம், நோய் தடுப்பு முறைகள் மற்றும் ஆரோக்கிய குறிப்புகளைப் பெறுங்கள்</span>
                  <span className="feature-description-en">Get home remedies, prevention tips, and health guidance in Tamil</span>
                </p>
              </div>
              <button 
                className="feature-button"
                onClick={() => {
                  // Redirect to the project with chatbot auto-open parameter
                  const projectUrl = process.env.REACT_APP_PROJECT_URL || 'http://localhost:5173';
                  window.location.href = `${projectUrl}?openChatbot=true`;
                }}
              >
                <span className="button-text">
                  <span className="tamil-text">ஆரம்பிக்க</span>
                  <span className="button-text-en">Explore Now</span>
                </span>
                <ArrowRight className="button-arrow" size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wellness;
