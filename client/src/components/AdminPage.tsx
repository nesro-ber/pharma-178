import React, { useState } from 'react';
import { Shield, Users, Building2, ArrowLeft, X, Mail, Lock, Phone, MapPin, HelpCircle } from 'lucide-react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { addDoc, collection } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

interface AdminPageProps {
  onBack: () => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ onBack }) => {
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    pharmacyName: '',
    address: '',
    phoneNumber: '',
    googleMapsUrl: '',
    accountType: 'pharmacy' as 'pharmacy' | 'grossiste' | 'labo',
    laboratoryName: 'Seidal' as 'Seidal' | 'Merinar' | 'Biopharm' | 'Sanofi' | 'Pfizer' | 'Novartis' | 'Autre'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;
      
      const collectionName = formData.accountType === 'grossiste' ? 'grossistes' : 
                            formData.accountType === 'labo' ? 'labos' : 'pharmacies';
      
      const documentData: any = {
        name: formData.pharmacyName,
        email: formData.email,
        address: formData.address,
        phoneNumber: formData.phoneNumber,
        googleMapsUrl: formData.googleMapsUrl,
        accountType: formData.accountType,
        userId: user.uid,
        createdAt: new Date().toISOString()
      };
      
      if (formData.accountType === 'labo') {
        documentData.laboratoryName = formData.laboratoryName;
      }
      
      await addDoc(collection(db, collectionName), documentData);
      
      console.log(`New ${formData.accountType} registered:`, formData.pharmacyName);
      setShowRegisterForm(false);
      setFormData({
        email: '',
        password: '',
        pharmacyName: '',
        address: '',
        phoneNumber: '',
        googleMapsUrl: '',
        accountType: 'pharmacy',
        laboratoryName: 'Seidal'
      });
    } catch (error: any) {
      console.error('Error registering:', error);
      if (error.code === 'auth/email-already-in-use') {
        setError('Cette adresse email est déjà utilisée');
      } else if (error.code === 'auth/invalid-email') {
        setError('Adresse email invalide');
      } else {
        setError(`Erreur d'inscription: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  if (showRegisterForm) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-semibold">Créer un compte</h2>
            <button onClick={() => setShowRegisterForm(false)} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
              <input
                type="text"
                name="pharmacyName"
                value={formData.pharmacyName}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                minLength={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type de compte</label>
              <select
                name="accountType"
                value={formData.accountType}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="pharmacy">Pharmacie</option>
                <option value="grossiste">Grossiste</option>
                <option value="labo">Laboratoire</option>
              </select>
            </div>

            {formData.accountType === 'labo' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Laboratoire</label>
                <select
                  name="laboratoryName"
                  value={formData.laboratoryName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Seidal">Seidal</option>
                  <option value="Merinar">Merinar</option>
                  <option value="Biopharm">Biopharm</option>
                  <option value="Sanofi">Sanofi</option>
                  <option value="Pfizer">Pfizer</option>
                  <option value="Novartis">Novartis</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Google Maps URL</label>
              <input
                type="url"
                name="googleMapsUrl"
                value={formData.googleMapsUrl}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setShowRegisterForm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Création...' : 'Créer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            Retour à l'accueil
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-xl">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Administration</h1>
              <p className="text-gray-600">Gestion des comptes pharmacies</p>
            </div>
          </div>
        </div>

        {/* Admin Dashboard */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Panneau d'Administration
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Créez et gérez les comptes pour les pharmacies, grossistes et laboratoires. 
                Seuls les administrateurs peuvent accéder à cette page.
              </p>
            </div>

            {/* Action Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <h3 className="text-xl font-semibold text-blue-900">Pharmacies</h3>
                </div>
                <p className="text-blue-700 text-sm mb-4">
                  Créer des comptes pour les pharmacies détaillantes
                </p>
                <button
                  onClick={() => setShowRegisterForm(true)}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Créer un compte pharmacie
                </button>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                  <h3 className="text-xl font-semibold text-green-900">Grossistes</h3>
                </div>
                <p className="text-green-700 text-sm mb-4">
                  Créer des comptes pour les grossistes et distributeurs
                </p>
                <button
                  onClick={() => setShowRegisterForm(true)}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Créer un compte grossiste
                </button>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-8 w-8 text-purple-600" />
                  <h3 className="text-xl font-semibold text-purple-900">Laboratoires</h3>
                </div>
                <p className="text-purple-700 text-sm mb-4">
                  Créer des comptes pour les laboratoires pharmaceutiques
                </p>
                <button
                  onClick={() => setShowRegisterForm(true)}
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Créer un compte laboratoire
                </button>
              </div>
            </div>

            {/* Info Section */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Informations importantes
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Les comptes pharmacies peuvent gérer leurs produits et voir tous les médicaments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Les grossistes ont accès aux filtres par laboratoire (Seidal, Merinar, etc.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Les laboratoires ne voient que leurs propres produits avec tableau de bord analytique</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>L'URL Google Maps est obligatoire pour les pharmacies (géolocalisation)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;