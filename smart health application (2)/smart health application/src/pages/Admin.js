import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Calendar, 
  FileText, 
  Activity,
  TrendingUp,
  Shield,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Download,
  BarChart3,
  PieChart,
  Clock
} from 'lucide-react';
import './Admin.css';

const Admin = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [records, setRecords] = useState([]);

  // Sample data
  useEffect(() => {
    // Sample users data
    const sampleUsers = [
      { id: 1, name: 'ராஜேஷ் குமார்', email: 'rajesh@example.com', type: 'patient', status: 'active', joinDate: '2024-01-01' },
      { id: 2, name: 'பிரியா ராமன்', email: 'priya@example.com', type: 'doctor', status: 'active', joinDate: '2024-01-02' },
      { id: 3, name: 'முரளி கிருஷ்ணன்', email: 'murali@example.com', type: 'patient', status: 'inactive', joinDate: '2024-01-03' },
      { id: 4, name: 'சுமிதா ராஜன்', email: 'sumitha@example.com', type: 'doctor', status: 'active', joinDate: '2024-01-04' },
      { id: 5, name: 'விஜய் சேதுராமன்', email: 'vijay@example.com', type: 'patient', status: 'active', joinDate: '2024-01-05' }
    ];

    // Sample appointments data
    const sampleAppointments = [
      { id: 1, patientName: 'ராஜேஷ் குமார்', doctorName: 'பிரியா ராமன்', date: '2024-01-15', time: '10:00', status: 'confirmed' },
      { id: 2, patientName: 'முரளி கிருஷ்ணன்', doctorName: 'சுமிதா ராஜன்', date: '2024-01-16', time: '14:30', status: 'pending' },
      { id: 3, patientName: 'விஜய் சேதுராமன்', doctorName: 'பிரியா ராமன்', date: '2024-01-17', time: '09:00', status: 'completed' }
    ];

    // Sample records data
    const sampleRecords = [
      { id: 1, patientName: 'ராஜேஷ் குமார்', doctorName: 'பிரியா ராமன்', date: '2024-01-10', diagnosis: 'உயர் இரத்த அழுத்தம்' },
      { id: 2, patientName: 'முரளி கிருஷ்ணன்', doctorName: 'சுமிதா ராஜன்', date: '2024-01-12', diagnosis: 'சாதாரண காய்ச்சல்' },
      { id: 3, patientName: 'விஜய் சேதுராமன்', doctorName: 'பிரியா ராமன்', date: '2024-01-14', diagnosis: 'இதய சோதனை' }
    ];

    setUsers(sampleUsers);
    setAppointments(sampleAppointments);
    setRecords(sampleRecords);
  }, []);

  const adminTabs = [
    { id: 'dashboard', label: 'டாஷ்போர்டு', labelEn: 'Dashboard', icon: BarChart3 },
    { id: 'users', label: 'பயனர்கள்', labelEn: 'Users', icon: Users },
    { id: 'appointments', label: 'அப்பாயிண்ட்மென்ட்கள்', labelEn: 'Appointments', icon: Calendar },
    { id: 'records', label: 'பதிவுகள்', labelEn: 'Records', icon: FileText },
    { id: 'analytics', label: 'பகுப்பாய்வு', labelEn: 'Analytics', icon: TrendingUp }
  ];

  const dashboardStats = [
    { title: 'மொத்த பயனர்கள்', titleEn: 'Total Users', value: users.length, icon: Users, color: 'green', change: '+12%' },
    { title: 'இன்றைய அப்பாயிண்ட்மென்ட்கள்', titleEn: 'Today\'s Appointments', value: appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length, icon: Calendar, color: 'blue', change: '+5%' },
    { title: 'மருத்துவ பதிவுகள்', titleEn: 'Medical Records', value: records.length, icon: FileText, color: 'purple', change: '+8%' },
    { title: 'செயலில் உள்ள மருத்துவர்கள்', titleEn: 'Active Doctors', value: users.filter(u => u.type === 'doctor' && u.status === 'active').length, icon: Shield, color: 'orange', change: '+3%' }
  ];

  const recentActivities = [
    { id: 1, action: 'புதிய பயனர் பதிவு', user: 'ராஜேஷ் குமார்', time: '2 மணி நேரம் முன்பு', type: 'user' },
    { id: 2, action: 'அப்பாயிண்ட்மென்ட் பதிவு', user: 'முரளி கிருஷ்ணன்', time: '4 மணி நேரம் முன்பு', type: 'appointment' },
    { id: 3, action: 'மருத்துவ பதிவு சேர்க்கப்பட்டது', user: 'விஜய் சேதுராமன்', time: '6 மணி நேரம் முன்பு', type: 'record' },
    { id: 4, action: 'மருத்துவர் பதிவு', user: 'சுமிதா ராஜன்', time: '1 நாள் முன்பு', type: 'user' }
  ];

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
  };

  const handleDeleteAppointment = (appointmentId) => {
    setAppointments(appointments.filter(apt => apt.id !== appointmentId));
  };

  const handleDeleteRecord = (recordId) => {
    setRecords(records.filter(record => record.id !== recordId));
  };

  const renderDashboard = () => (
    <div className="dashboard-content">
      {/* Welcome Section */}
      <div className="welcome-section">
        <h2 className="welcome-title">
          <span className="tamil-text">வரவேற்கிறோம், {user?.name || 'நிர்வாகி'}</span>
        </h2>
        <p className="welcome-subtitle tamil-text">
          இன்றைய மருத்துவ மையத்தின் செயல்பாட்டை கண்காணிக்கவும்
        </p>
      </div>

      <div className="dashboard-stats">
        {dashboardStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-header">
                <div className="stat-icon">
                  <Icon size={28} />
                </div>
                <div className="stat-change positive">
                  <TrendingUp size={16} />
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="stat-info">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-title">
                  <span className="tamil-text">{stat.title}</span>
                  <span className="stat-title-en">{stat.titleEn}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-charts">
        <div className="chart-card">
          <h3 className="chart-title">
            <span className="tamil-text">சமீபத்திய செயல்பாடுகள்</span>
            <span className="chart-title-en">Recent Activities</span>
          </h3>
          <div className="activities-list">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  {activity.type === 'user' && <Users size={16} />}
                  {activity.type === 'appointment' && <Calendar size={16} />}
                  {activity.type === 'record' && <FileText size={16} />}
                </div>
                <div className="activity-content">
                  <div className="activity-action">{activity.action}</div>
                  <div className="activity-user">{activity.user}</div>
                </div>
                <div className="activity-time">
                  <Clock size={14} />
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">
            <span className="tamil-text">பயனர் வகை பகுப்பாய்வு</span>
            <span className="chart-title-en">User Type Analysis</span>
          </h3>
          <div className="user-type-stats">
            <div className="type-stat">
              <div className="type-label">
                <span className="tamil-text">நோயாளிகள்</span>
                <span className="type-label-en">Patients</span>
              </div>
              <div className="type-count">
                {users.filter(u => u.type === 'patient').length}
              </div>
            </div>
            <div className="type-stat">
              <div className="type-label">
                <span className="tamil-text">மருத்துவர்கள்</span>
                <span className="type-label-en">Doctors</span>
              </div>
              <div className="type-count">
                {users.filter(u => u.type === 'doctor').length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-section">
        <h3 className="section-title">
          <span className="tamil-text">விரைவான செயல்கள்</span>
          <span className="section-title-en">Quick Actions</span>
        </h3>
        <div className="quick-actions-grid">
          <button className="quick-action-btn">
            <Plus size={20} />
            <span className="tamil-text">புதிய பயனர்</span>
          </button>
          <button className="quick-action-btn">
            <Calendar size={20} />
            <span className="tamil-text">அப்பாயிண்ட்மென்ட்</span>
          </button>
          <button className="quick-action-btn">
            <FileText size={20} />
            <span className="tamil-text">பதிவு சேர்க்க</span>
          </button>
          <button className="quick-action-btn">
            <Download size={20} />
            <span className="tamil-text">அறிக்கை</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="users-content">
      <div className="content-header">
        <h3 className="content-title">
          <span className="tamil-text">பயனர் மேலாண்மை</span>
          <span className="content-title-en">User Management</span>
        </h3>
        <button className="btn btn-primary">
          <Plus size={20} />
          <span className="tamil-text">புதிய பயனர்</span>
          <span className="btn-text-en">Add User</span>
        </button>
      </div>

      <div className="users-table">
        <div className="table-header">
          <div className="table-cell">பெயர்</div>
          <div className="table-cell">மின்னஞ்சல்</div>
          <div className="table-cell">வகை</div>
          <div className="table-cell">நிலை</div>
          <div className="table-cell">சேர்ந்த தேதி</div>
          <div className="table-cell">செயல்கள்</div>
        </div>
        {users.map((user) => (
          <div key={user.id} className="table-row">
            <div className="table-cell">{user.name}</div>
            <div className="table-cell">{user.email}</div>
            <div className="table-cell">
              <span className={`type-badge ${user.type}`}>
                {user.type === 'patient' ? 'நோயாளி' : 'மருத்துவர்'}
              </span>
            </div>
            <div className="table-cell">
              <span className={`status-badge ${user.status}`}>
                {user.status === 'active' ? 'செயலில்' : 'செயலற்ற'}
              </span>
            </div>
            <div className="table-cell">{new Date(user.joinDate).toLocaleDateString('ta-IN')}</div>
            <div className="table-cell">
              <div className="action-buttons">
                <button className="action-btn view" title="பார்க்க">
                  <Eye size={16} />
                </button>
                <button className="action-btn edit" title="திருத்தம்">
                  <Edit size={16} />
                </button>
                <button 
                  className="action-btn delete" 
                  title="நீக்கு"
                  onClick={() => handleDeleteUser(user.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="appointments-content">
      <div className="content-header">
        <h3 className="content-title">
          <span className="tamil-text">அப்பாயிண்ட்மென்ட் மேலாண்மை</span>
          <span className="content-title-en">Appointment Management</span>
        </h3>
        <div className="header-actions">
          <button className="btn btn-outline">
            <Download size={20} />
            <span className="tamil-text">ஏற்றுமதி</span>
            <span className="btn-text-en">Export</span>
          </button>
        </div>
      </div>

      <div className="appointments-table">
        <div className="table-header">
          <div className="table-cell">நோயாளி</div>
          <div className="table-cell">மருத்துவர்</div>
          <div className="table-cell">தேதி</div>
          <div className="table-cell">நேரம்</div>
          <div className="table-cell">நிலை</div>
          <div className="table-cell">செயல்கள்</div>
        </div>
        {appointments.map((appointment) => (
          <div key={appointment.id} className="table-row">
            <div className="table-cell">{appointment.patientName}</div>
            <div className="table-cell">{appointment.doctorName}</div>
            <div className="table-cell">{new Date(appointment.date).toLocaleDateString('ta-IN')}</div>
            <div className="table-cell">{appointment.time}</div>
            <div className="table-cell">
              <span className={`status-badge ${appointment.status}`}>
                {appointment.status === 'confirmed' ? 'உறுதிப்படுத்தப்பட்டது' : 
                 appointment.status === 'pending' ? 'நிலுவையில்' : 'முடிந்தது'}
              </span>
            </div>
            <div className="table-cell">
              <div className="action-buttons">
                <button className="action-btn view" title="பார்க்க">
                  <Eye size={16} />
                </button>
                <button className="action-btn edit" title="திருத்தம்">
                  <Edit size={16} />
                </button>
                <button 
                  className="action-btn delete" 
                  title="நீக்கு"
                  onClick={() => handleDeleteAppointment(appointment.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRecords = () => (
    <div className="records-content">
      <div className="content-header">
        <h3 className="content-title">
          <span className="tamil-text">மருத்துவ பதிவு மேலாண்மை</span>
          <span className="content-title-en">Medical Records Management</span>
        </h3>
        <div className="header-actions">
          <button className="btn btn-outline">
            <Search size={20} />
            <span className="tamil-text">தேடல்</span>
            <span className="btn-text-en">Search</span>
          </button>
          <button className="btn btn-outline">
            <Filter size={20} />
            <span className="tamil-text">வடிகட்டு</span>
            <span className="btn-text-en">Filter</span>
          </button>
        </div>
      </div>

      <div className="records-table">
        <div className="table-header">
          <div className="table-cell">நோயாளி</div>
          <div className="table-cell">மருத்துவர்</div>
          <div className="table-cell">தேதி</div>
          <div className="table-cell">நோய் நிலை</div>
          <div className="table-cell">செயல்கள்</div>
        </div>
        {records.map((record) => (
          <div key={record.id} className="table-row">
            <div className="table-cell">{record.patientName}</div>
            <div className="table-cell">{record.doctorName}</div>
            <div className="table-cell">{new Date(record.date).toLocaleDateString('ta-IN')}</div>
            <div className="table-cell">{record.diagnosis}</div>
            <div className="table-cell">
              <div className="action-buttons">
                <button className="action-btn view" title="பார்க்க">
                  <Eye size={16} />
                </button>
                <button className="action-btn edit" title="திருத்தம்">
                  <Edit size={16} />
                </button>
                <button 
                  className="action-btn delete" 
                  title="நீக்கு"
                  onClick={() => handleDeleteRecord(record.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="analytics-content">
      <div className="analytics-grid">
        <div className="analytics-card">
          <h3 className="analytics-title">
            <span className="tamil-text">மாதாந்திர புள்ளிவிவரங்கள்</span>
            <span className="analytics-title-en">Monthly Statistics</span>
          </h3>
          <div className="analytics-stats">
            <div className="analytics-stat">
              <div className="stat-label">புதிய பயனர்கள்</div>
              <div className="stat-value">45</div>
            </div>
            <div className="analytics-stat">
              <div className="stat-label">அப்பாயிண்ட்மென்ட்கள்</div>
              <div className="stat-value">120</div>
            </div>
            <div className="analytics-stat">
              <div className="stat-label">மருத்துவ பதிவுகள்</div>
              <div className="stat-value">85</div>
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <h3 className="analytics-title">
            <span className="tamil-text">பயனர் வளர்ச்சி</span>
            <span className="analytics-title-en">User Growth</span>
          </h3>
          <div className="growth-chart">
            <div className="chart-placeholder">
              <BarChart3 size={48} />
              <p className="tamil-text">வளர்ச்சி விளக்கப்படம்</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'users':
        return renderUsers();
      case 'appointments':
        return renderAppointments();
      case 'records':
        return renderRecords();
      case 'analytics':
        return renderAnalytics();
      default:
        return renderDashboard();
    }
  };

  if (!user || user.userType !== 'admin') {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="access-denied">
            <Shield size={64} className="access-icon" />
            <h2 className="tamil-title">அணுகல் மறுக்கப்பட்டது</h2>
            <p className="tamil-text">நிர்வாக பகுதிக்கு அணுக அனுமதி இல்லை</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <span className="tamil-title">நிர்வாகப் பகுதி</span>
            <span className="page-title-en">Admin Panel</span>
          </h1>
          <p className="page-description">
            <span className="tamil-text">பயனர் மேலாண்மை மற்றும் தரவு கண்காணிப்பு</span>
            <span className="page-description-en">User management and data monitoring</span>
          </p>
        </div>

        <div className="admin-container">
          <div className="admin-sidebar">
            <div className="admin-tabs">
              {adminTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    className={`admin-tab ${activeTab === tab.id ? 'active' : ''}`}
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
          </div>

          <div className="admin-main">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
