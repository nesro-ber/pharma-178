import React from 'react';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import PharmacyLogo from './PharmacyLogo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-green-800 to-green-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/10 p-3 rounded-xl">
                <PharmacyLogo className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Pharma Digital</h3>
                <p className="text-green-200 italic text-sm">La pharmacie à être numérique</p>
              </div>
            </div>
            <p className="text-green-100 text-sm leading-relaxed mb-4">
              Plateforme numérique connectant pharmacies et patients pour faciliter 
              l'accès aux médicaments et soutenir les pharmacies locales.
            </p>
            <div className="flex items-center gap-2 text-green-200">
              <Heart className="h-4 w-4 text-red-400" />
              <span className="text-xs">Fait avec passion pour la santé</span>
            </div>
          </div>

          {/* Our Values */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-100">Nos Valeurs</h4>
            <div className="space-y-3 text-green-200 text-sm">
              <div>
                <strong className="text-white text-sm">Vision:</strong>
                <p className="text-xs mt-1">Démocratiser l'accès aux médicaments</p>
              </div>
              <div>
                <strong className="text-white text-sm">Mission:</strong>
                <p className="text-xs mt-1">Connecter pharmacies et patients</p>
              </div>
              <div>
                <strong className="text-white text-sm">Valeurs:</strong>
                <p className="text-xs mt-1">Transparence, accessibilité, innovation</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-100">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-green-200">
                  <p className="font-medium text-white text-sm mb-1">Siège social</p>
                  <p>ANPT Incubateur El Rahmania<br />Sidi Abdallah - Alger, Algérie</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-green-400 flex-shrink-0" />
                <div className="text-xs">
                  <a href="tel:+213557978188" className="text-green-200 hover:text-white transition-colors">
                    +213 557 978 188
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-green-400 flex-shrink-0" />
                <div className="text-xs">
                  <a href="mailto:contact@pharmadigital.fr" className="text-green-200 hover:text-white transition-colors">
                    contact@pharmadigital.fr
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-green-200">
              © 2025 Pharma Digital. Tous droits réservés.
            </div>
            <div className="flex items-center gap-6 text-sm text-green-200">
              <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
              <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
              <a href="#" className="hover:text-white transition-colors">CGU</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;