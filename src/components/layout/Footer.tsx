import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Shield, Award } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-gradient-hero flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">M</span>
              </div>
              <span className="font-heading font-bold text-xl text-primary">Mizoule SA™</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Votre partenaire de confiance pour tous vos besoins de stockage sécurisé. 
              Garages, box et solutions sur-mesure près de l'A89.
            </p>
            <div className="flex space-x-2">
              <div className="flex items-center space-x-1 text-xs text-success">
                <Shield className="h-3 w-3" />
                <span>Sécurisé 24h/24</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-accent">
                <Award className="h-3 w-3" />
                <span>Certifié</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Liens Rapides</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Nos Services
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                À Propos
              </Link>
              <Link to="/faq" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Questions Fréquentes
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Services</h3>
            <nav className="flex flex-col space-y-2">
              <span className="text-sm text-muted-foreground">Location de Garages</span>
              <span className="text-sm text-muted-foreground">Box de Stockage</span>
              <span className="text-sm text-muted-foreground">Self-Stockage</span>
              <span className="text-sm text-muted-foreground">Solutions Sur-Mesure</span>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+33 6 13 81 10 37</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>gestion.garages@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Zone d'Activité<br />Proche A89, Puy-de-Dôme</span>
              </div>
              <div className="flex items-start space-x-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 mt-0.5" />
                <span>Accès 24h/24<br />Bureau: Lun-Ven 8h-18h</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Mizoule SA™. Tous droits réservés.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/mentions-legales" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Mentions Légales
            </Link>
            <Link to="/confidentialite" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Confidentialité
            </Link>
            <Link to="/cgv" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              CGV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;