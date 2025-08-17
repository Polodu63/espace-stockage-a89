import { MapPin, Heart, Award, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen py-16 lg:py-24">
      <div className="container">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">
            Notre Histoire
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Une aventure familiale née d'une passion pour l'entrepreneuriat et l'envie d'aider notre communauté
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="p-8 shadow-card">
            <CardContent className="p-0">
              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Tout a commencé en 2019, lorsque j'ai repris l'entreprise familiale après le départ à la retraite de mon père. 
                  Ingénieur de formation, j'avais toujours rêvé de créer quelque chose d'utile pour ma région, le Puy-de-Dôme.
                </p>
                
                <p>
                  C'est en observant les difficultés de mes voisins et amis à trouver des solutions de stockage abordables et sécurisées 
                  que l'idée de <strong className="text-primary font-semibold">Mizoule SA™</strong> a germé. Mon épouse, comptable de métier, 
                  m'a encouragé à transformer cette vision en réalité.
                </p>
                
                <p>
                  Nous avons investi nos économies familiales pour acquérir ce terrain stratégiquement situé près de l'A89. 
                  L'emplacement était parfait : facilement accessible depuis Clermont-Ferrand, Riom, Thiers et toute la région.
                </p>
                
                <p>
                  Avec l'aide de notre fils aîné, étudiant en commerce, nous avons développé une approche client centrée sur la simplicité et la confiance. 
                  Pas de contrats compliqués, pas de frais cachés, juste un service honnête et transparent.
                </p>
                
                <p>
                  Aujourd'hui, cinq ans plus tard, nous sommes fiers d'avoir aidé plus de 200 familles et entreprises locales. 
                  Chaque nouveau client devient un membre de notre grande famille <strong className="text-primary font-semibold">Mizoule SA™</strong>.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-12">
            Nos Valeurs
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 shadow-card hover:shadow-hero transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Proximité</h3>
              <p className="text-muted-foreground text-sm">
                Une entreprise familiale à l'écoute de chaque client
              </p>
            </Card>

            <Card className="text-center p-6 shadow-card hover:shadow-hero transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Qualité</h3>
              <p className="text-muted-foreground text-sm">
                Des installations modernes et sécurisées
              </p>
            </Card>

            <Card className="text-center p-6 shadow-card hover:shadow-hero transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Confiance</h3>
              <p className="text-muted-foreground text-sm">
                Transparence et honnêteté dans toutes nos relations
              </p>
            </Card>

            <Card className="text-center p-6 shadow-card hover:shadow-hero transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Local</h3>
              <p className="text-muted-foreground text-sm">
                Ancrés dans le territoire du Puy-de-Dôme
              </p>
            </Card>
          </div>
        </div>

        {/* Location Section */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">
            Notre Emplacement Stratégique
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Situés dans la zone d'activité près de l'A89, nous bénéficions d'un accès privilégié 
            pour desservir tout le Puy-de-Dôme et les départements voisins.
          </p>
          
          <Card className="p-8 shadow-card max-w-2xl mx-auto">
            <CardContent className="p-0">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">5 min</div>
                  <div className="text-sm text-muted-foreground">de l'A89</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">15 min</div>
                  <div className="text-sm text-muted-foreground">de Clermont-Ferrand</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">200+</div>
                  <div className="text-sm text-muted-foreground">clients satisfaits</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">24h/24</div>
                  <div className="text-sm text-muted-foreground">accès sécurisé</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;