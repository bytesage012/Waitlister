import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  User, 
  Image, 
  FileText, 
  CreditCard, 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X,
  Search,
  Filter,
  Download,
  Upload,
  Star,
  Mail,
  Phone
} from 'lucide-react';

const App = () => {
  // Mock data for the application
  const initialClients = [
    {
      id: 1,
      name: 'Alex Johnson',
      email: 'alex.johnson@email.com',
      phone: '+1 (555) 123-4567',
      preferredStyle: 'Traditional',
      notes: 'Allergic to red ink',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      name: 'Sarah Miller',
      email: 'sarah.m@email.com',
      phone: '+1 (555) 987-6543',
      preferredStyle: 'Fine Line',
      notes: 'Wants matching tattoo with sister',
      createdAt: '2024-01-20'
    },
    {
      id: 3,
      name: 'Marcus Chen',
      email: 'marcus.chen@email.com',
      phone: '+1 (555) 456-7890',
      preferredStyle: 'Japanese',
      notes: 'Large back piece - 4 sessions',
      createdAt: '2024-02-05'
    }
  ];

  const initialAppointments = [
    {
      id: 1,
      clientId: 1,
      date: '2024-03-15',
      time: '14:00',
      duration: 120,
      type: 'Consultation',
      status: 'confirmed',
      deposit: 50,
      designNotes: 'Traditional rose with dagger',
      consentSigned: true
    },
    {
      id: 2,
      clientId: 2,
      date: '2024-03-16',
      time: '11:00',
      duration: 180,
      type: 'Tattoo Session',
      status: 'pending',
      deposit: 100,
      designNotes: 'Fine line floral wrist piece',
      consentSigned: false
    },
    {
      id: 3,
      clientId: 3,
      date: '2024-03-18',
      time: '13:30',
      duration: 240,
      type: 'Tattoo Session',
      status: 'confirmed',
      deposit: 200,
      designNotes: 'Japanese dragon back piece - session 2',
      consentSigned: true
    }
  ];

  const initialPortfolio = [
    {
      id: 1,
      title: 'Traditional Rose & Dagger',
      style: 'Traditional',
      placement: 'Forearm',
      hours: 4,
      clientName: 'Alex Johnson',
      imageUrl: 'https://images.unsplash.com/photo-1613981559653-8da0c813eb72?w=400',
      featured: true,
      createdAt: '2024-01-20'
    },
    {
      id: 2,
      title: 'Fine Line Floral Sleeve',
      style: 'Fine Line',
      placement: 'Arm',
      hours: 12,
      clientName: 'Sarah Miller',
      imageUrl: 'https://images.unsplash.com/photo-1609621838384-32b6013747e2?w=400',
      featured: true,
      createdAt: '2024-02-10'
    },
    {
      id: 3,
      title: 'Japanese Dragon Back Piece',
      style: 'Japanese',
      placement: 'Back',
      hours: 24,
      clientName: 'Marcus Chen',
      imageUrl: 'https://images.unsplash.com/photo-1577985057584-707d1a427f10?w=400',
      featured: false,
      createdAt: '2024-02-28'
    }
  ];

  const initialConsentForms = [
    {
      id: 1,
      clientId: 1,
      signed: true,
      signedAt: '2024-01-15',
      formType: 'Standard Tattoo Consent'
    },
    {
      id: 2,
      clientId: 3,
      signed: true,
      signedAt: '2024-02-05',
      formType: 'Large Scale Tattoo Consent'
    }
  ];

  // State management
  const [clients, setClients] = useState(initialClients);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [portfolio, setPortfolio] = useState(initialPortfolio);
  const [consentForms, setConsentForms] = useState(initialConsentForms);
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showClientModal, setShowClientModal] = useState(false);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  // Show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  // Client management
  const addClient = (client) => {
    const newClient = { ...client, id: clients.length + 1, createdAt: new Date().toISOString().split('T')[0] };
    setClients([...clients, newClient]);
    showNotification('Client added successfully');
  };

  const updateClient = (updatedClient) => {
    setClients(clients.map(client => client.id === updatedClient.id ? updatedClient : client));
    showNotification('Client updated successfully');
  };

  const deleteClient = (clientId) => {
    setClients(clients.filter(client => client.id !== clientId));
    setAppointments(appointments.filter(apt => apt.clientId !== clientId));
    showNotification('Client deleted successfully');
  };

  // Appointment management
  const addAppointment = (appointment) => {
    const newAppointment = { ...appointment, id: appointments.length + 1 };
    setAppointments([...appointments, newAppointment]);
    showNotification('Appointment scheduled successfully');
  };

  const updateAppointment = (updatedAppointment) => {
    setAppointments(appointments.map(apt => apt.id === updatedAppointment.id ? updatedAppointment : apt));
    showNotification('Appointment updated successfully');
  };

  const deleteAppointment = (appointmentId) => {
    setAppointments(appointments.filter(apt => apt.id !== appointmentId));
    showNotification('Appointment deleted successfully');
  };

  // Consent form management
  const addConsentForm = (form) => {
    const newForm = { ...form, id: consentForms.length + 1, signedAt: new Date().toISOString().split('T')[0] };
    setConsentForms([...consentForms, newForm]);
    showNotification('Consent form recorded successfully');
  };

  // Portfolio management
  const addPortfolioItem = (item) => {
    const newItem = { ...item, id: portfolio.length + 1, createdAt: new Date().toISOString().split('T')[0] };
    setPortfolio([...portfolio, newItem]);
    showNotification('Portfolio item added successfully');
  };

  const deletePortfolioItem = (itemId) => {
    setPortfolio(portfolio.filter(item => item.id !== itemId));
    showNotification('Portfolio item deleted successfully');
  };

  // Filter data based on search
  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAppointments = appointments.filter(apt => {
    const client = clients.find(c => c.id === apt.clientId);
    return client && client.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Dashboard stats
  const stats = {
    totalClients: clients.length,
    upcomingAppointments: appointments.filter(apt => apt.status === 'confirmed' || apt.status === 'pending').length,
    pendingConsents: appointments.filter(apt => !apt.consentSigned).length,
    monthlyRevenue: appointments
      .filter(apt => apt.status === 'confirmed')
      .reduce((total, apt) => total + apt.deposit, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navigation */}
      <nav className="bg-indigo-900 text-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Image className="h-8 w-8" />
              <span className="text-xl font-bold">InkFlow</span>
              <span className="text-xs bg-indigo-700 px-2 py-1 rounded-full">PRO</span>
            </div>
            
            <div className="hidden md:flex space-x-6">
              {['dashboard', 'clients', 'calendar', 'portfolio', 'consent', 'billing'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveView(item)}
                  className={`capitalize px-3 py-2 rounded-lg transition-colors ${
                    activeView === item ? 'bg-indigo-700' : 'hover:bg-indigo-800'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-full hover:bg-indigo-800 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <div className="w-8 h-8 bg-indigo-700 rounded-full flex items-center justify-center">
                <User className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="bg-white shadow-sm border-b md:hidden">
        <div className="flex overflow-x-auto px-4 py-2 space-x-4">
          {['dashboard', 'clients', 'calendar', 'portfolio', 'consent'].map((item) => (
            <button
              key={item}
              onClick={() => setActiveView(item)}
              className={`whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeView === item 
                  ? 'bg-indigo-100 text-indigo-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search clients, appointments..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Dashboard View */}
        {activeView === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-700">Total Clients</h3>
                  <User className="h-8 w-8 text-indigo-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalClients}</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-700">Upcoming Appointments</h3>
                  <Calendar className="h-8 w-8 text-green-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.upcomingAppointments}</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-700">Pending Consents</h3>
                  <FileText className="h-8 w-8 text-amber-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.pendingConsents}</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-700">Monthly Revenue</h3>
                  <CreditCard className="h-8 w-8 text-emerald-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mt-2">${stats.monthlyRevenue}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upcoming Appointments */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Upcoming Appointments</h2>
                  <button 
                    onClick={() => setShowAppointmentModal(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {appointments.slice(0, 5).map(apt => {
                    const client = clients.find(c => c.id === apt.clientId);
                    return (
                      <div key={apt.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-gray-800">{client?.name}</h3>
                            <p className="text-sm text-gray-600">{apt.date} at {apt.time}</p>
                            <p className="text-sm text-gray-500">{apt.type} • {apt.duration}min</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            apt.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {apt.status}
                          </span>
                        </div>
                        {!apt.consentSigned && (
                          <div className="mt-2 flex items-center space-x-2 text-amber-600 text-sm">
                            <FileText className="h-4 w-4" />
                            <span>Consent form pending</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Clients */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Recent Clients</h2>
                  <button 
                    onClick={() => setShowClientModal(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {clients.slice(0, 5).map(client => (
                    <div key={client.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-800">{client.name}</h3>
                          <p className="text-sm text-gray-600">{client.email}</p>
                          <p className="text-sm text-gray-500">{client.preferredStyle} • {client.phone}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => {
                              setSelectedClient(client);
                              setShowClientModal(true);
                            }}
                            className="p-1 text-gray-400 hover:text-indigo-600 transition-colors"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => deleteClient(client.id)}
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Clients View */}
        {activeView === 'clients' && (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Clients</h2>
              <button 
                onClick={() => setShowClientModal(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Add Client</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClients.map(client => (
                <div key={client.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          setSelectedClient(client);
                          setShowClientModal(true);
                        }}
                        className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => deleteClient(client.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-lg text-gray-800 mb-1">{client.name}</h3>
                  <p className="text-gray-600 mb-2">{client.email}</p>
                  <p className="text-gray-500 text-sm mb-4">{client.phone}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Preferred Style:</span>
                      <span className="font-medium">{client.preferredStyle}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Member Since:</span>
                      <span className="font-medium">{client.createdAt}</span>
                    </div>
                  </div>
                  
                  {client.notes && (
                    <div className="mt-4 p-3 bg-amber-50 rounded-lg">
                      <p className="text-sm text-amber-800">{client.notes}</p>
                    </div>
                  )}
                  
                  <div className="mt-6 flex space-x-2">
                    <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                      View Profile
                    </button>
                    <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                      Book Session
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Calendar View */}
        {activeView === 'calendar' && (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Appointment Calendar</h2>
              <button 
                onClick={() => setShowAppointmentModal(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>New Appointment</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {filteredAppointments.map(apt => {
                const client = clients.find(c => c.id === apt.clientId);
                return (
                  <div key={apt.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-lg text-gray-800">{client?.name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            apt.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {apt.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Date & Time:</span>
                            <p className="font-medium">{apt.date} at {apt.time}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Duration:</span>
                            <p className="font-medium">{apt.duration} minutes</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Type:</span>
                            <p className="font-medium">{apt.type}</p>
                          </div>
                        </div>
                        
                        {apt.designNotes && (
                          <div className="mt-3">
                            <span className="text-gray-500 text-sm">Design Notes:</span>
                            <p className="text-sm font-medium">{apt.designNotes}</p>
                          </div>
                        )}
                        
                        <div className="mt-3 flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <CreditCard className="h-4 w-4 text-gray-400" />
                            <span>Deposit: ${apt.deposit}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FileText className="h-4 w-4 text-gray-400" />
                            <span className={apt.consentSigned ? 'text-green-600' : 'text-amber-600'}>
                              {apt.consentSigned ? 'Consent Signed' : 'Consent Pending'}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 ml-4">
                        <button 
                          onClick={() => {
                            setSelectedAppointment(apt);
                            setShowAppointmentModal(true);
                          }}
                          className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => deleteAppointment(apt.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Portfolio View */}
        {activeView === 'portfolio' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Portfolio Gallery</h2>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition-colors">
                  <Upload className="h-4 w-4" />
                  <span>Upload Work</span>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portfolio.map(item => (
                  <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative">
                      <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        className="w-full h-64 object-cover"
                      />
                      {item.featured && (
                        <div className="absolute top-3 right-3 bg-amber-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                          <Star className="h-3 w-3" />
                          <span>Featured</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-gray-800 mb-2">{item.title}</h3>
                      
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between">
                          <span>Style:</span>
                          <span className="font-medium">{item.style}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Placement:</span>
                          <span className="font-medium">{item.placement}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hours:</span>
                          <span className="font-medium">{item.hours}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Client:</span>
                          <span className="font-medium">{item.clientName}</span>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex space-x-2">
                        <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                          Edit
                        </button>
                        <button 
                          onClick={() => deletePortfolioItem(item.id)}
                          className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Consent Forms View */}
        {activeView === 'consent' && (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Consent Forms</h2>
              <button 
                onClick={() => setShowConsentModal(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Record Consent</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {consentForms.map(form => {
                const client = clients.find(c => c.id === form.clientId);
                return (
                  <div key={form.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{client?.name}</h3>
                        <p className="text-sm text-gray-600">{form.formType}</p>
                        <p className="text-sm text-gray-500">Signed on {form.signedAt}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium flex items-center space-x-1">
                          <Check className="h-3 w-3" />
                          <span>Signed</span>
                        </span>
                        <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {/* Pending consents */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Pending Consent Forms</h3>
                {appointments.filter(apt => !apt.consentSigned).map(apt => {
                  const client = clients.find(c => c.id === apt.clientId);
                  return (
                    <div key={apt.id} className="border border-amber-200 rounded-lg p-4 bg-amber-50 hover:bg-amber-100 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-800">{client?.name}</h3>
                          <p className="text-sm text-gray-600">Upcoming appointment on {apt.date}</p>
                          <p className="text-sm text-gray-500">{apt.type} • {apt.duration}min</p>
                        </div>
                        <button 
                          onClick={() => {
                            setSelectedAppointment(apt);
                            setShowConsentModal(true);
                          }}
                          className="bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors"
                        >
                          Record Consent
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Notification Toast */}
      {notification.show && (
        <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`}>
          {notification.message}
        </div>
      )}

      {/* Client Modal */}
      {showClientModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  {selectedClient ? 'Edit Client' : 'Add New Client'}
                </h2>
                <button 
                  onClick={() => {
                    setShowClientModal(false);
                    setSelectedClient(null);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const clientData = {
                  id: selectedClient?.id,
                  name: formData.get('name'),
                  email: formData.get('email'),
                  phone: formData.get('phone'),
                  preferredStyle: formData.get('style'),
                  notes: formData.get('notes')
                };
                
                if (selectedClient) {
                  updateClient(clientData);
                } else {
                  addClient(clientData);
                }
                
                setShowClientModal(false);
                setSelectedClient(null);
              }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={selectedClient?.name}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      defaultValue={selectedClient?.email}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      defaultValue={selectedClient?.phone}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Style</label>
                    <select
                      name="style"
                      defaultValue={selectedClient?.preferredStyle}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="Traditional">Traditional</option>
                      <option value="Fine Line">Fine Line</option>
                      <option value="Japanese">Japanese</option>
                      <option value="Realism">Realism</option>
                      <option value="Geometric">Geometric</option>
                      <option value="Watercolor">Watercolor</option>
                      <option value="Blackwork">Blackwork</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                    <textarea
                      name="notes"
                      defaultValue={selectedClient?.notes}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowClientModal(false);
                      setSelectedClient(null);
                    }}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                  >
                    {selectedClient ? 'Update Client' : 'Add Client'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Appointment Modal */}
      {showAppointmentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  {selectedAppointment ? 'Edit Appointment' : 'Schedule Appointment'}
                </h2>
                <button 
                  onClick={() => {
                    setShowAppointmentModal(false);
                    setSelectedAppointment(null);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const appointmentData = {
                  id: selectedAppointment?.id,
                  clientId: parseInt(formData.get('clientId')),
                  date: formData.get('date'),
                  time: formData.get('time'),
                  duration: parseInt(formData.get('duration')),
                  type: formData.get('type'),
                  status: formData.get('status'),
                  deposit: parseInt(formData.get('deposit')),
                  designNotes: formData.get('designNotes'),
                  consentSigned: formData.get('consentSigned') === 'on'
                };
                
                if (selectedAppointment) {
                  updateAppointment(appointmentData);
                } else {
                  addAppointment(appointmentData);
                }
                
                setShowAppointmentModal(false);
                setSelectedAppointment(null);
              }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                    <select
                      name="clientId"
                      defaultValue={selectedAppointment?.clientId}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    >
                      <option value="">Select a client</option>
                      {clients.map(client => (
                        <option key={client.id} value={client.id}>{client.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                      <input
                        type="date"
                        name="date"
                        defaultValue={selectedAppointment?.date}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                      <input
                        type="time"
                        name="time"
                        defaultValue={selectedAppointment?.time}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                      <input
                        type="number"
                        name="duration"
                        defaultValue={selectedAppointment?.duration || 60}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Deposit ($)</label>
                      <input
                        type="number"
                        name="deposit"
                        defaultValue={selectedAppointment?.deposit || 0}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                      <select
                        name="type"
                        defaultValue={selectedAppointment?.type}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      >
                        <option value="Consultation">Consultation</option>
                        <option value="Tattoo Session">Tattoo Session</option>
                        <option value="Touch-up">Touch-up</option>
                        <option value="Design Review">Design Review</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        name="status"
                        defaultValue={selectedAppointment?.status || 'pending'}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Design Notes</label>
                    <textarea
                      name="designNotes"
                      defaultValue={selectedAppointment?.designNotes}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="consentSigned"
                      defaultChecked={selectedAppointment?.consentSigned}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label className="ml-2 text-sm text-gray-700">Consent form signed</label>
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAppointmentModal(false);
                      setSelectedAppointment(null);
                    }}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                  >
                    {selectedAppointment ? 'Update Appointment' : 'Schedule Appointment'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Consent Form Modal */}
      {showConsentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Record Consent Form</h2>
                <button 
                  onClick={() => {
                    setShowConsentModal(false);
                    setSelectedAppointment(null);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="prose max-w-none mb-6">
                <h3 className="text-lg font-semibold mb-4">Tattoo Consent Agreement</h3>
                <p className="text-sm text-gray-600 mb-4">
                  I, the undersigned, hereby consent to receiving a tattoo from the artist. 
                  I acknowledge that tattoos are permanent and that the process involves the 
                  insertion of ink into the dermis layer of the skin.
                </p>
                
                <div className="space-y-3 text-sm">
                  <p><strong>Health Considerations:</strong> I affirm that I am in good health, 
                  not pregnant or nursing, and do not have any medical conditions that would 
                  prevent me from receiving a tattoo.</p>
                  
                  <p><strong>Aftercare:</strong> I understand and will follow the aftercare 
                  instructions provided by the artist to ensure proper healing.</p>
                  
                  <p><strong>Risks:</strong> I understand the risks associated with tattooing 
                  including but not limited to infection, allergic reactions, and scarring.</p>
                  
                  <p><strong>Design:</strong> I approve of the design, placement, and size of 
                  the tattoo to be applied.</p>
                </div>
              </div>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const consentData = {
                  clientId: selectedAppointment ? selectedAppointment.clientId : parseInt(formData.get('clientId')),
                  formType: formData.get('formType')
                };
                
                addConsentForm(consentData);
                
                // Update appointment if we came from a specific one
                if (selectedAppointment) {
                  updateAppointment({ ...selectedAppointment, consentSigned: true });
                }
                
                setShowConsentModal(false);
                setSelectedAppointment(null);
              }}>
                <div className="space-y-4">
                  {!selectedAppointment && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                      <select
                        name="clientId"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      >
                        <option value="">Select a client</option>
                        {clients.map(client => (
                          <option key={client.id} value={client.id}>{client.name}</option>
                        ))}
                      </select>
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Form Type</label>
                    <select
                      name="formType"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    >
                      <option value="Standard Tattoo Consent">Standard Tattoo Consent</option>
                      <option value="Large Scale Tattoo Consent">Large Scale Tattoo Consent</option>
                      <option value="Cover-up Tattoo Consent">Cover-up Tattoo Consent</option>
                      <option value="Medical Condition Consent">Medical Condition Consent</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      required
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label className="ml-2 text-sm text-gray-700">
                      I confirm that the client has read and signed the consent form
                    </label>
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowConsentModal(false);
                      setSelectedAppointment(null);
                    }}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                  >
                    Record Consent
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
