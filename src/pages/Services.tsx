import { CheckCircle, Car, Package, Warehouse, Shield, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import garageUnits from "@/assets/garage-units.jpg";
import storageBoxes from "@/assets/storage-boxes.jpg";

const Services = () => {
  const garageServices = [
    {
      size: "Garage Standard",
      dimensions: "3m x 6m (18m²)",
      price: "89€/mois",
      features: ["Porte automatique", "Éclairage LED", "Prise électrique", "Surveillance 24h/24"],
      ideal: "Voiture, moto, vélos"
    },
    {
      size: "Garage Large",
      dimensions: "4m x 8m (32m²)",
      price: "129€/mois",
      features: ["Double porte", "Ventilation", "Étagères incluses", "Accès véhicule utilitaire"],
      ideal: "Camping-car, matériel pro"
    },
    {
      size: "Garage XXL",
      dimensions: "5m x 10m (50m²)",
      price: "179€/mois",
      features: ["Hauteur 3,5m", "Quai de chargement", "Alarme dédiée", "Accès poids lourd"],
      ideal: "Entreprises, gros équipements"
    }
  ];

  const boxServices = [
    {
      size: "Box S",
      dimensions: "1m x 2m (2m²)",
      price: "45€/mois",
      features: ["Climatisé", "Étagères fournies", "Cadenas inclus", "Accès libre"],
      ideal: "Documents, objets personnels"
    },
    {
      size: "Box M",
      dimensions: "2m x 3m (6m²)",
      price: "69€/mois",
      features: ["Humidité contrôlée", "Éclairage automatique", "Prises électriques", "Détection incendie"],
      ideal: "Mobilier, électroménager"
    },
    {
      size: "Box L",
      dimensions: "3m x 4m (12m²)",
      price: "99€/mois",
      features: ["Température contrôlée", "Rayonnage professionnel", "Alarme individuelle", "Assurance incluse"],
      ideal: "Archive professionnelle, stock"
    }
  ];

  const additionalServices = [
    {
      icon: Wrench,
      title: "Installation Conteneur",
      description: "Nous installons votre conteneur sur mesure selon vos besoins spécifiques",
      price: "Sur devis"
    },
    {
      icon: Shield,
      title: "Assurance Premium",
      description: "Couverture complète de vos biens stockés jusqu'à 10 000€",
      price: "15€/mois"
    },
    {
      icon: Package,
      title: "Service de Déménagement",
      description: "Prise en charge complète de vos biens depuis votre domicile",
      price: "À partir de 150€"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-primary-foreground py-16 lg:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Nos Solutions de Stockage
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Découvrez toute notre gamme de services de stockage sécurisé, 
              des garages aux box climatisés, avec des solutions sur-mesure pour tous vos besoins.
            </p>
            <Button variant="secondary" size="lg">
              Demander un Devis Gratuit
            </Button>
          </div>
        </div>
      </section>

      {/* Garage Services */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="flex items-center mb-12">
            <Car className="h-8 w-8 text-primary mr-4" />
            <div>
              <h2 className="text-3xl font-bold font-heading">Location de Garages</h2>
              <p className="text-muted-foreground">Espaces sécurisés pour véhicules et équipements volumineux</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {garageServices.map((garage, index) => (
              <Card key={index} className="shadow-card hover:shadow-hero transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold font-heading">{garage.size}</h3>
                    <Badge variant="secondary" className="bg-gradient-hero text-primary-foreground">
                      {garage.price}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-4">{garage.dimensions}</p>
                  <div className="space-y-2 mb-6">
                    {garage.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-muted p-3 rounded-md mb-4">
                    <p className="text-sm text-muted-foreground">
                      <strong>Idéal pour :</strong> {garage.ideal}
                    </p>
                  </div>
                  <Button variant="trust" className="w-full">Réserver</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-muted p-8 rounded-lg">
            <img 
              src={garageUnits} 
              alt="Garages sécurisés"
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-bold font-heading mb-4">Avantages de nos Garages</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Accès 24h/24 avec badge personnel</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Surveillance vidéo HD continue</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Sol béton traité antidérapant</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Éclairage automatique à détection</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Box Services */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container">
          <div className="flex items-center mb-12">
            <Package className="h-8 w-8 text-secondary mr-4" />
            <div>
              <h2 className="text-3xl font-bold font-heading">Box de Stockage</h2>
              <p className="text-muted-foreground">Solutions modulables pour biens personnels et professionnels</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {boxServices.map((box, index) => (
              <Card key={index} className="shadow-card hover:shadow-hero transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold font-heading">{box.size}</h3>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      {box.price}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-4">{box.dimensions}</p>
                  <div className="space-y-2 mb-6">
                    {box.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-background p-3 rounded-md mb-4">
                    <p className="text-sm text-muted-foreground">
                      <strong>Idéal pour :</strong> {box.ideal}
                    </p>
                  </div>
                  <Button variant="accent" className="w-full">Réserver</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-background p-8 rounded-lg">
            <img 
              src={storageBoxes} 
              alt="Box de stockage"
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-bold font-heading mb-4">Sécurité et Confort</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Contrôle d'humidité et température</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Système d'alarme individuel</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Détection incendie et fumée</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span>Nettoyage régulier des espaces</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="flex items-center mb-12">
            <Warehouse className="h-8 w-8 text-accent mr-4" />
            <div>
              <h2 className="text-3xl font-bold font-heading">Services Complémentaires</h2>
              <p className="text-muted-foreground">Solutions sur-mesure et services additionnels</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <Card key={index} className="text-center shadow-card hover:shadow-hero transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Badge variant="outline" className="mb-4">{service.price}</Badge>
                  <div className="mt-4">
                    <Button variant="outline" className="w-full">En savoir plus</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-hero text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Besoin d'un devis personnalisé ?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Contactez nos experts pour une solution adaptée à vos besoins spécifiques
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              04 73 XX XX XX
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Demander un Devis
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;