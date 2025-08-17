import { ArrowRight, Shield, Clock, MapPin, Users, CheckCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-storage.jpg";
import storageBoxes from "@/assets/storage-boxes.jpg";
import garageUnits from "@/assets/garage-units.jpg";

const Home = () => {
  const services = [
    {
      title: "Location de Garages",
      description: "Garages sécurisés de différentes tailles pour véhicules, motos et équipements",
      image: garageUnits,
      features: ["Accès 24h/24", "Sécurité renforcée", "Différentes tailles"],
      price: "À partir de 89€/mois"
    },
    {
      title: "Box de Stockage",
      description: "Espaces de stockage modulables pour vos biens personnels et professionnels",
      image: storageBoxes,
      features: ["Climatisés", "Surveillance vidéo", "Accès individuel"],
      price: "À partir de 45€/mois"
    }
  ];

  const advantages = [
    {
      icon: Shield,
      title: "Sécurité 24h/24",
      description: "Surveillance vidéo, alarmes et contrôle d'accès pour une sécurité maximale"
    },
    {
      icon: MapPin,
      title: "Emplacement Idéal",
      description: "Situé près de l'A89, facilement accessible depuis tout le Puy-de-Dôme"
    },
    {
      icon: Clock,
      title: "Accès Flexible",
      description: "Accédez à vos biens 24h/24 et 7j/7 selon vos besoins"
    },
    {
      icon: Users,
      title: "Service Client",
      description: "Équipe dédiée pour vous accompagner et répondre à toutes vos questions"
    }
  ];

  const testimonials = [
    {
      name: "Marie L.",
      location: "Clermont-Ferrand",
      content: "Service parfait ! Mon garage est sécurisé et l'accès est très pratique. Je recommande.",
      rating: 5
    },
    {
      name: "Pierre M.",
      location: "Riom",
      content: "Excellent rapport qualité-prix. L'équipe est professionnelle et disponible.",
      rating: 5
    },
    {
      name: "Sophie R.",
      location: "Thiers",
      content: "Idéal pour stocker mes affaires professionnelles. Très propre et bien organisé.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-primary-foreground">
        <div className="absolute inset-0 bg-black/40" />
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative container py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
              Louez votre garage sécurisé dès aujourd'hui
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
              Solutions de stockage flexibles et sécurisées près de l'A89. 
              Garages, box et self-stockage avec accès 24h/24.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="secondary" size="lg" className="text-lg">
                <Phone className="mr-2 h-5 w-5" />
                +33 6 13 81 10 37
              </Button>
              <Button variant="outline" size="lg" className="text-lg border-white text-white hover:bg-white hover:text-primary">
                Devis Gratuit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="flex items-center space-x-6 mt-8 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span>Accès 24h/24</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span>Surveillance vidéo</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span>Tarifs compétitifs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Nos Solutions de Stockage
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Découvrez nos différentes options de location adaptées à tous vos besoins de stockage
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden shadow-card hover:shadow-hero transition-all duration-300">
                <div className="aspect-video relative">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-hero text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    {service.price}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold font-heading mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="trust" className="w-full">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Pourquoi Choisir Mizoule SA™ ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Nos avantages qui font la différence pour votre tranquillité d'esprit
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="text-center p-6 shadow-card hover:shadow-hero transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <advantage.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-3">{advantage.title}</h3>
                <p className="text-muted-foreground text-sm">{advantage.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              La satisfaction de nos clients est notre priorité
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 shadow-card">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-warning text-lg">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                <div className="text-sm">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-muted-foreground">{testimonial.location}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-hero text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Prêt à louer votre espace de stockage ?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Contactez-nous dès maintenant pour une visite gratuite et un devis personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="text-lg">
              <Phone className="mr-2 h-5 w-5" />
              Appeler Maintenant
            </Button>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="text-lg border-white text-white hover:bg-white hover:text-primary">
                Demander un Devis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;