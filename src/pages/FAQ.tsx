import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const FAQ = () => {
  const faqData = [
    {
      question: "Quelles sont les conditions d'entrée ?",
      answer: "Pour la première prise de rendez-vous, vous devez nous fournir :\n• Pièce d'identité\n• Versement d'1 mois de caution\n• Versement du 1er mois en cours (chèque ou espèces)\n• Mois suivants : virement bancaire\n\nNous établirons ensemble le dossier et vous remettrons la clef ainsi que votre code personnel afin d'accéder librement sur le site."
    },
    {
      question: "Comment fonctionne la facturation ?",
      answer: "La facturation s'établit uniquement le 1er lundi de chaque mois et son prélèvement le 3. Elle sera transmise sur demande. Tout mois commencé sera facturé et donc à régler dans son intégralité."
    },
    {
      question: "Comment fonctionne la sortie du box ?",
      answer: "Pour quitter votre box de stockage, il vous suffit de nous prévenir 15 jours avant la fin du mois par email ou téléphone. Vous devez vider entièrement votre espace et rendre la clef. La caution vous sera restituée après vérification de l'état du box."
    },
    {
      question: "Quels sont les horaires d'accès ?",
      answer: "Vous pouvez accéder à votre box 7j/7 de 7h à 22h grâce à votre digicode personnel. Vous avez un accès direct avec votre véhicule et une clef vous permettant d'ouvrir et fermer votre box en toute autonomie."
    },
    {
      question: "Quelles tailles de box proposez-vous ?",
      answer: "Nous proposons plusieurs tailles :\n• 3 mètres (6.60 m² soit 14.65 m³) : 65€/mois\n• 4 mètres (8.80 m² soit 19.50 m³) : 85€/mois\n• 6 mètres (13.20 m² soit 29.30 m³) : 119€/mois\n\nTous nos prix incluent les charges."
    },
    {
      question: "Mes biens sont-ils assurés ?",
      answer: "Nous recommandons fortement de vérifier auprès de votre assurance habitation si vos biens stockés sont couverts. Dans le cas contraire, nous pouvons vous orienter vers des solutions d'assurance spécialisées pour le stockage."
    },
    {
      question: "Le site est-il sécurisé ?",
      answer: "Oui, notre site est entièrement clos avec alarme, vidéosurveillance, gestion du contrôle d'accès et éclairage. Seuls les locataires peuvent accéder au site grâce à leur code personnel."
    },
    {
      question: "Puis-je stocker n'importe quoi ?",
      answer: "Vous pouvez stocker la plupart de vos biens personnels ou professionnels. Sont interdits : les matières dangereuses, inflammables, périssables, les animaux vivants, et tout ce qui est illégal. Nos box sont ventilés et étanches."
    },
    {
      question: "Y a-t-il des frais cachés ?",
      answer: "Non, nous garantissons une tarification simple, transparente et claire. Pas de frais d'entrée ni de dossier. Le prix annoncé inclut toutes les charges (électricité, entretien, sécurité)."
    },
    {
      question: "Puis-je changer de taille de box ?",
      answer: "Oui, si la disponibilité le permet, vous pouvez changer pour un box plus grand ou plus petit. Il suffit de nous prévenir et nous étudierons ensemble les possibilités selon nos disponibilités."
    },
    {
      question: "Comment puis-je visiter avant de louer ?",
      answer: "Nous proposons des visites gratuites et sans engagement. Contactez-nous par téléphone au +33 6 13 81 10 37 ou par email à gestion.garages@gmail.com pour convenir d'un rendez-vous."
    },
    {
      question: "Proposez-vous des tarifs dégressifs ?",
      answer: "Oui, nous étudions des tarifs préférentiels pour les locations longue durée (plus de 12 mois) et pour les professionnels qui louent plusieurs boxes. N'hésitez pas à nous consulter."
    }
  ];

  return (
    <div className="min-h-screen py-16 lg:py-24">
      <div className="container max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">
            Questions Fréquentes
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Retrouvez toutes les réponses à vos interrogations sur notre fonctionnement
          </p>
        </div>

        {/* FAQ Accordion */}
        <Card className="shadow-card mb-12">
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    <div className="whitespace-pre-line">{faq.answer}</div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Additional Info Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold font-heading mb-4">Notre Engagement</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Transparence totale sur nos tarifs
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Sécurité maximale de vos biens
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Service client disponible et réactif
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Flexibilité dans la durée de location
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold font-heading mb-4">Conseils Pratiques</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>• Prévoyez un inventaire de vos biens stockés</li>
                <li>• Utilisez des housses de protection pour vos meubles</li>
                <li>• Laissez un espace de circulation dans votre box</li>
                <li>• Étiquetez vos cartons pour un accès plus facile</li>
                <li>• Placez les objets lourds au fond et légers devant</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Contact CTA */}
        <Card className="shadow-card bg-gradient-hero text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold font-heading mb-4">
              Vous ne trouvez pas votre réponse ?
            </h3>
            <p className="mb-6 text-primary-foreground/90">
              Notre équipe est là pour répondre à toutes vos questions spécifiques
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                <Phone className="mr-2 h-5 w-5" />
                +33 6 13 81 10 37
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                <Mail className="mr-2 h-5 w-5" />
                Nous écrire
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FAQ;