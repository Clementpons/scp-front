import BlogRelativeArticles from "@/components/blog/blog-relative-article";
import TeamSection from "@/components/sections/TeamSection";
import Testimonial from "@/components/sections/TestimonySection";
import SliderPentesEcoles from "@/components/ui-self/sliders/SliderPentesEcoles";
import SliderSitesGrandVols from "@/components/ui-self/sliders/SliderSitesGrandVols";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ChevronRightIcon,
  LucideCalendar,
  LucideClock8,
  LucideCloudRainWind,
  LucideDumbbell,
  LucideFileQuestion,
  LucideInfo,
  LucideUsersRound,
} from "lucide-react";
import Image from "next/image";
import { StagePriceBadge } from "@/components/price/StagePriceBadge";
import StageCalendarWidget from "@/components/stages/StageCalendarWidget";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export async function generateMetadata() {
  return {
    title: `Stage Parapente Cross (5j) – Serre Chevalier Parapente`,
    description: `Vous êtes autonome, à l’aise en thermique et vous avez envie d’aller plus loin ? Le Stage Cross de Serre Chevalier Parapente vous accompagne pendant 5 jours pour développer votre autonomie et progresser en vol de distance. `,
    alternates: {
      canonical: `https://www.serre-chevalier-parapente.fr/nos-stages/cross`,
    },
  };
}

export default function NosStagesPage() {
  return (
    <>
      {/* Hero Header with H1 */}
      <section>
        <div className="bg-slate-900 h-[80svh] overflow-hidden relative flex items-end pb-24 md:pb-16 px-4 lg:px-36 xl:px-48">
          <Image
            src="/placeholder/hero.webp"
            alt="Vol en parapente au dessus de la Valée de Serre Chevalier Briançon"
            width={1920}
            height={1080}
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
          <Image
            src="/logo/serreche.webp"
            alt="Logo de la Vallée de Serre Chevalier Briançon"
            width={676}
            height={572}
            className="absolute bottom-0 right-1/2 md:right-24 translate-x-1/2 md:translate-x-0 w-1/4 sm:w-1/6 lg:w-1/12 object-contain"
          />
          <div className="relative z-20 text-center md:text-left w-full">
            <h1 className="z-10 text-slate-50 font-semibold md:w-1/2 xl:w-2/3 text-xl md:text-3xl lg:text-4xl xl:text-5xl">
              Stage de Parapente Cross à Serre Chevalier
            </h1>
            <div className="flex flex-wrap lg:flex-nowrap justify-center lg:justify-normal gap-4 lg:gap-2 items-center mt-4">
              <p className="text-slate-700 bg-slate-200 border border-slate-500 rounded-full py-1 px-4 inline-flex items-center">
                <LucideCalendar className="size-4 mr-2" />Du 18 au 24 oct.
              </p>
              <p className="text-slate-700 bg-slate-200 border border-slate-500 rounded-full py-1 px-4 inline-flex items-center">
                <LucideCalendar className="size-4 mr-2" />5 jours de stage
              </p>
              <TooltipProvider>
                <Tooltip>
                  <p className="text-blue-800 text-sm bg-blue-300 border border-blue-800 rounded-full inline-block py-1 px-4 flex items-center gap-2">
                    Niveau Bleu requis
                    <TooltipTrigger>
                      <LucideInfo className="size-3 cursor-help" />
                    </TooltipTrigger>
                  </p>
                  <TooltipContent className="bg-white/80 border-white border-2 backdrop-blur-sm text-slate-950 text-sm max-w-sm p-3 shadow-xl">
                    Le niveau bleu en parapente correspond au Brevet de Pilote (BP) délivré par la Fédération Française de Vol Libre (FFVL). Il valide la fin du deuxième cycle d'apprentissage et atteste d'une autonomie réelle pour voler seul sur des sites variés et dans des conditions aérologiques modérées.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <StagePriceBadge stageType="CROSS" />
            </div>
            <div className="items-center mt-8 justify-center space-y-6 md:justify-start md:flex md:gap-6 md:space-y-0">
              <div className="items-center md:flex md:gap-4">
                <Image
                  src={"/logo/logoffvl.webp"}
                  alt="École de parapente certifié FFVL à Serre Chevalier Briançon"
                  width={40}
                  height={40}
                  className="mx-auto"
                />
                <p className="text-slate-50 text-sm md:text-base mt-2 md:mt-0">
                  École certifiée
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mobile calendar (between hero and content, hidden on desktop) ── */}
      <div className="block lg:hidden px-4 mt-8">
        <StageCalendarWidget stageType="CROSS" />
      </div>

      {/* ── Two-column layout: content left / calendar sticky right ── */}
      {/* The parent div is the sticky boundary — sticky stops when this div ends (before TeamSection) */}
      <div className="px-4 lg:px-8 xl:px-48 mt-8 lg:mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-32">

          {/* Left column: page content */}
          <div className="min-w-0">

            {/* Blocs infos */}
            <div className="flex flex-col lg:flex-row mb-8 gap-4 lg:gap-8 flex-wrap">
              <div className="inline-flex lg:flex items-center gap-2 justify-center lg:justify-start bg-slate-100 hover:bg-slate-200 hover:cursor-pointer transition rounded-lg p-3 lg:p-4">
                <LucideUsersRound className="text-slate-900 size-4 lg:size-6" />
                <p className="text-balance text-center text-sm lg:text-normal">
                  À partir de 12 ans
                </p>
              </div>
              <div className="inline-flex lg:flex items-center gap-2 justify-center lg:justify-start bg-slate-100 hover:bg-slate-200 hover:cursor-pointer transition rounded-lg p-3 lg:p-4">
                <LucideDumbbell className="text-slate-900 size-4 lg:size-6" />
                <p className="text-balance text-center text-sm lg:text-normal">
                  Jusqu&apos;à 105kg
                </p>
              </div>
              <div className="inline-flex lg:flex items-center gap-2 justify-center lg:justify-start bg-slate-100 hover:bg-slate-200 hover:cursor-pointer transition rounded-lg p-3 lg:p-4">
                <LucideClock8 className="text-slate-900 size-4 lg:size-6" />
                <p className="text-balance text-center text-sm lg:text-normal">
                  5 jours : du Dimanche au Samedi
                </p>
              </div>
              <div className="inline-flex lg:flex items-center gap-2 justify-center lg:justify-start bg-slate-100 hover:bg-slate-200 hover:cursor-pointer transition rounded-lg p-3 lg:p-4">
                <LucideCloudRainWind className="text-slate-900 size-4 lg:size-6" />
                <p className="text-balance text-center text-sm lg:text-normal">
                  Extension / Report en cas de mauvais temps
                </p>
              </div>
            </div>
            <h2 className="font-bold text-2xl text-slate-800">
              Passez du thermique au vol de distance
            </h2>
            <p className="text-slate-800 mt-4">
              Vous êtes autonome, à l’aise en thermique et vous avez envie d’aller plus loin ? Le <strong>Stage Cross de Serre Chevalier Parapente</strong> vous accompagne pendant 5 jours pour développer votre autonomie et progresser en vol de distance.
            </p>
            <p className="text-slate-800 mt-4">
              Au cœur des Alpes du Sud, le Briançonnais offre un terrain exceptionnel pour apprendre à <strong>construire un itinéraire, optimiser son vol et prendre les bonnes décisions</strong>.
            </p>

            {/* Préparer et construire son cross   */}
            <section className="mt-12 lg:mt-16">
              <h2 className="font-bold text-2xl text-slate-800">
                Préparer et construire son cross
              </h2>
              <p className="text-slate-800 mt-4">
                Un cross commence bien avant le décollage.
              </p>
              <p className="text-slate-800 mt-4">
                Chaque journée débute par une préparation collective : analyse météo et aérologie, plafonds, vent et brises, choix du secteur, espaces aériens, construction des itinéraires et identification des zones sensibles.
              </p>
              <p className="text-slate-800 mt-4">
                L’objectif est d’apprendre à choisir <span className="font-semibold">le bon vol, au bon endroit, au bon moment</span>, en fonction des conditions et de votre niveau.
              </p>
            </section>

            {/* Progresser en vol  */}
            <section className="mt-12 lg:mt-16">
              <h2 className="font-bold text-2xl text-slate-800">
                Progresser en vol
              </h2>
              <div className="border-l-2 border-slate-950 space-y-4 pl-4 mt-4">
                <p className="text-slate-800 font-semibold">
                  En l’air, nous travaillerons notamment :
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li className="text-slate-800">
                    Exploitation et optimisation des thermiques
                  </li>
                  <li className="text-slate-800">
                    Choix des cheminements et des transitions 
                  </li>
                  <li className="text-slate-800">
                    Lecture du relief et de la masse d’air
                  </li>
                  <li className="text-slate-800">
                    Utilisation de l’accélérateur et des instruments
                  </li>
                  <li className="text-slate-800">
                    Choix des zones d’atterrissage
                  </li>
                  <li className="text-slate-800">
                    Stratégie et prise de décision
                  </li>
                  <li className="text-slate-800">
                    Gestion de l’attention, du stress et de la fatigue
                  </li>
                </ul>
              </div>
              <p className="text-slate-800 mt-4">
                Selon votre niveau et les conditions, l’objectif pourra être de réaliser vos <span className="font-semibold">premiers kilomètres</span>, changer de vallée, boucler un parcours ou améliorer votre efficacité sur des cross plus ambitieux. 
              </p>
            </section>

            {/* Analyser pour progresser */}
            <section className="mt-12 lg:mt-16">
              <h2 className="font-bold text-2xl text-slate-800">
                Analyser pour progresser
              </h2>
              <p className="text-slate-800 mt-4">
                Briefings et débriefings occupent une place importante dans le stage. L’analyse des traces GPS et des décisions prises en vol permet de comprendre ses réussites, ses erreurs et les stratégies possibles.
              </p>
              <p className="text-slate-800 mt-4">
                Les kilomètres ne sont pas une fin en soi : <span className="font-semibold">le but est d’acquérir des outils qui vous permettront de le faire par la suite !</span>
              </p>
            </section>

            {/* Un terrain de jeu exceptionnel */}
            <section className="mt-12 lg:mt-16">
              <h2 className="font-bold text-2xl text-slate-800">
                Un terrain de jeu exceptionnel
              </h2>
              <p className="text-slate-800 mt-4">
                Serre Chevalier, le Briançonnais, le Queyras, les Ecrins et les vallées environnantes offrent de nombreuses possibilités de cross.
              </p>
              <p className="text-slate-800 mt-4">
                Le programme reste volontairement mobile : <span className="font-semibold">nous allons là où les conditions sont les plus intéressantes</span>, afin de profiter au mieux des cinq jours de stage.
              </p>
            </section>
            
            {/* Parapente et montagne  */}
            <section className="mt-12 lg:mt-16">
              <h2 className="font-bold text-2xl text-slate-800">
                Encadrement
              </h2>
              <p className="text-slate-800 mt-4">
                Le stage est encadré par <span className="font-semibold">Vincent Giorgetti et Thomas De Fleurian</span>, tous deux moniteurs de parapente.
              </p>
              <p className="text-slate-800 mt-4">
                Petit groupe, analyse collective, accompagnement personnalisé et sécurité sont au cœur de notre pédagogie. 
              </p>
            </section>

            {/* Informations pratiques */}
            <section className="mt-12 lg:mt-16">
              <h2 className="font-bold text-2xl text-slate-800">
                Informations pratiques
              </h2>
              <p className="text-slate-800 mt-4">
                <span className="font-bold">Durée :</span> 5 jours de stage pour 7 jours de présence (pour s’adapter aux conditions)
              </p>
              <p className="text-slate-800 mt-4">
                <span className="font-bold">Tarif :</span> 750 €
              </p>
              <p className="text-slate-800 mt-4">
                <span className="font-bold">Groupe :</span> 7 pilotes maximum
              </p>
              <p className="text-slate-800 mt-4">
                <span className="font-bold">Niveau minimum :</span> Niveau Bleu / Équivalent brevet de pilote (BP)
              </p>
              <p className="text-slate-800 mt-4">
                <span className="font-bold">Encadrement :</span> 2 moniteurs
              </p>
              <p className="text-slate-800 mt-4">
                <span className="font-bold">Secteur :</span> Serre Chevalier, Briançonnais et massifs environnants
              </p>
              <p className="text-slate-800 mt-4">
                <span className="font-bold">Matériel :</span> Matériel personnel adapté au vol de distance, secours replié, casque homologué parapente
              </p>
            </section>

            {/* Prêt à élargir votre terrain de jeu ?  */}
            <section className="mt-12 lg:mt-16">
              <h2 className="font-bold text-2xl text-slate-800">
                Prêt à élargir votre terrain de jeu ?
              </h2>
              <p className="text-slate-800 mt-4">
                Apprenez à construire vos vols, prendre vos décisions et relier les montagnes entre elles.
              </p>
            </section>

          </div>{/* end left column */}

          {/* Right column: sticky calendar — stops sticking when parent div ends (before TeamSection) */}
          <div className="hidden lg:block">
            <div className="sticky top-[10vh]">
              <StageCalendarWidget stageType="RANDOVOL" />
            </div>
          </div>

        </div>
      </div>{/* end two-column wrapper / sticky boundary */}

      {/* NOS MONITEURS — full width, outside the two-column layout */}
      <TeamSection title="Nos Moniteurs" />

      {/*  Pourquoi faire votre stage initiation chez Serre Chevalier Parapente ?  */}
      <section className="mx-4 mt-16 lg:mx-36 xl:mx-48 lg:mt-24">
        <h2 className="font-bold text-2xl text-slate-800">
          Pourquoi faire votre Stage Initiation chez Serre Chevalier Parapente ?
        </h2>
        <p className="text-slate-800 mt-4">
          Choisir <strong>Serre Chevalier Parapente</strong> pour votre{" "}
          <strong>Stage Initiation</strong>, c'est vivre une première expérience
          de vol libre dans un cadre exceptionnel, au cœur de paysage magnifique
          avec la vue sur le dôme des écrins. Avec notre approche basée sur{" "}
          <span className="font-bold">la sécurité</span>,{" "}
          <span className="font-bold">la pédagogie</span> et{" "}
          <span className="font-bold">le plaisir</span>, nous vous garantissons
          une progression en douceur et des sensations inoubliables dès vos
          premiers décollages. On organise nos stages avec un maximum de 6
          stagiaires par moniteur pour garantir un stage qualitatif et
          personnalisé.
        </p>
        <p className="text-slate-800 mt-2">
          Notre équipe de moniteurs diplômés d&apos;État vous accompagne à
          chaque étape, depuis la maîtrise de la voile au sol jusqu&apos;à vos
          premiers grands vols, encadrés par radio. Grâce à des{" "}
          <span className="font-bold">
            sites de pratique variés et sécurisés
          </span>
          , comme nos pentes écoles à Villard Saint Pancrace et nos grands vols
          au Puy Chalvin ou au Col du Granon, vous évoluez dans des conditions
          idéales pour apprendre et prendre confiance. La météo du site garantit
          un maximum de chance de réaliser le stage, avec 300 jours de soleil
          par an Briançon fait partie des villes les plus ensoleillées de
          France.
        </p>
        <p className="text-slate-800 mt-2">
          Enfin, faire votre stage chez nous, c&apos;est rejoindre une école à
          taille humaine, passionnée et bienveillante, où l&apos;on prend le
          temps de vous transmettre les bases du parapente tout en vous faisant
          vivre une aventure unique et accessible à tous.
        </p>
        <div className="block w-full space-y-4 mt-8 md:flex md:space-y-0 md:gap-8 lg:max-h-[50vh]">
          <div className="w-full rounded-lg overflow-hidden h-[60vh] md:h-[40vh] lg:h-auto box-border self-stretch">
            <SliderPentesEcoles />
          </div>
          <div className="w-full rounded-lg overflow-hidden h-[60vh] md:h-[40vh] lg:h-auto box-border self-stretch">
            <SliderSitesGrandVols />
          </div>
        </div>
      </section>

      {/*  Est-ce que la pédagogie et la sécurité sont importantes ? */}
      <section className="mx-4 my-16 lg:mx-36 xl:mx-48 lg:my-24">
        <h2 className="font-bold text-2xl text-slate-800">
          Est-ce que la pédagogie et la sécurité sont importantes pour Serre
          Chevalier Parapente, dans le cadre d'un stage initiation ?
        </h2>
        <p className="text-slate-800 mt-4">
          Absolument. Chez <strong>Serre Chevalier Parapente</strong>,{" "}
          <span className="font-bold">la sécurité</span> et{" "}
          <span className="font-bold">la pédagogie</span> sont les fondations de
          notre <strong>Stage Initiation</strong>. Nous savons qu&apos;apprendre
          à voler pour la première fois est une expérience à la fois excitante
          et impressionnante. C&apos;est pourquoi nous mettons en place{" "}
          <span className="font-bold">
            un accompagnement progressif et rassurant
          </span>
          , pour que chaque élève puisse découvrir le parapente en toute
          confiance.
        </p>
        <p className="text-slate-800 mt-2">
          Dès les premiers exercices au sol en pente école, nos moniteurs
          diplômés vous apprennent à maîtriser votre voile et à comprendre
          l'aérologie, tout en vous guidant à chaque étape. Lors des premiers
          petits vols et des grands vols encadrés par radio, nous assurons une
          <span className="font-bold">
            surveillance permanente pour garantir votre sécurité
          </span>
          , tout en vous laissant la liberté de ressentir vos premières
          sensations de vol libre.
        </p>
        <p className="text-slate-800 mt-2">
          Notre pédagogie repose sur l'écoute, l'adaptation au rythme de chacun
          et la transmission de l'essentiel pour voler en toute sérénité.
          L'objectif est de vous permettre de prendre du plaisir dès vos
          premiers décollages, tout en posant des bases solides pour votre
          progression future.
        </p>
        <div className="block w-full space-y-4 mt-8 md:flex md:flex-row-reverse md:space-y-0 md:gap-8">
          <Dialog>
            <DialogTrigger asChild>
              <button
                className="flex w-full rounded-lg overflow-hidden h-[40vh] lg:w-[40%] box-border relative cursor-pointer"
                aria-haspopup="dialog"
                aria-expanded={false}
                aria-controls="radix-:R1gsv9tkq:"
              >
                <Image
                  src="/placeholder/bento_materiel.webp"
                  width={1080}
                  height={1920}
                  alt="Image du matériel pour les stages de parapentes dans la vallée de Serre chevalier Briançon"
                  className="block w-full h-full object-cover object-center"
                />
                <div className="absolute z-20 text-slate-50 left-0 top-0 p-4 xl:p-8 flex flex-col items-start justify-between h-full">
                  <h3 className="text-lg font-bold lg:text-xl text-left">
                    Du matériel homologué, neuf et de qualité
                  </h3>
                  <div className="flex items-center gap-1">
                    <ChevronRightIcon size={16} className="text-slate-50" />
                    <p className="underline text-base text-slate-50">
                      Voir le matériel
                    </p>
                  </div>
                </div>
                <div className="h-full w-full bg-gradient-to-br from-slate-900/80 to-slate-900/0 block absolute top-0 left-0 z-10"></div>
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] xl:max-w-[750px] 3xl:max-w-[1000px] 2xl:p-16">
              <DialogHeader>
                <DialogTitle className="text-slate-900 text-left xl:text-2xl 3xl:text-3xl">
                  Du matériel homologué, neuf et de qualité
                </DialogTitle>
              </DialogHeader>
              <DialogDescription className="text-sm xl:text-lg 3xl:text-xl text-slate-600">
                <p className="mt-2">
                  -{" "}
                  <span className="font-semibold">
                    Voiles Davinci Classic 2
                  </span>
                  , une solide réputation d'ailes sécurisantes et performantes
                </p>
                <p className="mt-2">
                  -{" "}
                  <span className="font-semibold">
                    Sellettes Duo Réversibles
                  </span>
                  , confortables et légères
                </p>
                <p className="mt-2">
                  - <span className="font-semibold">Portique sellette</span> :
                  pour apprendre les bons gestes de pilotage tout en restant au
                  sol ; permet de régler la sellette à votre morphologie pour un
                  confort optimal
                </p>
              </DialogDescription>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild className="cursor-pointer">
              <div className="w-full rounded-lg overflow-hidden h-auto md:h-[40vh] box-border border border-slate-900 flex flex-col lg:flex-row">
                <div className="w-full h-full md:h-1/3 lg:h-full">
                  <Image
                    src={"/placeholder/serreche-parapente-bento-equipe.webp"}
                    width={1920}
                    height={1080}
                    alt="Photo de l'équipe de moniteurs de parapente de Serre Chevalier Briançon."
                    className="block w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full h-auto md:h-full text-slate-900 p-4 xl:p-8 lg:flex lg:flex-col lg:justify-between">
                  <div>
                    <h3 className="text-lg font-bold lg:text-xl">
                      Notre équipe de professionnels rassurants et enthousiastes
                      !
                    </h3>
                    <p className="my-2 mb-4">
                      Expérience, pédagogie et bonne ambiance
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <ChevronRightIcon size={16} className="text-slate-900" />
                    <p className="underline text-base">Nos points forts</p>
                  </div>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] xl:max-w-[750px] 3xl:max-w-[1000px] 2xl:p-16">
              <DialogHeader>
                <DialogTitle className="text-slate-900 text-left xl:text-2xl 3xl:text-3xl">
                  Nos points forts
                </DialogTitle>
              </DialogHeader>
              <DialogDescription className="text-sm xl:text-lg 3xl:text-xl text-slate-600">
                <ul className="mt-2 pl-6">
                  <li className="list-disc">
                    <span className="font-semibold">École certifiée FFVL</span>{" "}
                    - Fédération Française de Vol Libre
                  </li>
                  <li className="list-disc">
                    Clément Pons, moniteur principal, possède{" "}
                    <span className="font-semibold">
                      16 années d'expérience en parapente
                    </span>
                  </li>
                  <li className="list-disc">
                    <span className="font-semibold">Biplace pédagogique :</span>{" "}
                    décollez avec le moniteur pour tester directement ses
                    conseils en vol, et lui laisser les commandes en cas
                    d'inquiétude !
                  </li>
                  <li className="list-disc">
                    <span className="font-semibold">
                      Sécurité, progression et proximité :
                    </span>{" "}
                    un moniteur encadre 6 élèves au maximum
                  </li>
                  <li className="list-disc">
                    <span className="font-semibold">Matériel vidéo</span> pour
                    filmer vos actions et débrief en fin de journée
                  </li>
                  <li className="list-disc">
                    <span className="font-semibold">
                      2 moniteurs certifiés pour les grands vols,
                    </span>{" "}
                    en liaison radio permanente avec vous : un au décollage et à
                    un l'atterrissage
                  </li>
                  <li className="list-disc">
                    <span className="font-semibold">
                      Pédagogie efficace et adaptative :
                    </span>{" "}
                    pas de blabla inutile, nous sommes à l'écoute des souhaits
                    et objectifs de chacun de vous
                  </li>
                  <li className="list-disc">
                    <span className="font-semibold">
                      Très affûtés en météorologie,
                    </span>{" "}
                    nous faisons le maximum pour aller chercher à tout moment
                    les meilleures conditions de vol (calmes et faciles)
                  </li>
                  <li className="list-disc">
                    <span className="font-semibold">
                      L'ambiance est toujours très bonne
                    </span>
                    , élèves et moniteurs mangent ensemble la plupart du temps.
                    C'est une aventure humaine qui se partage !
                  </li>
                </ul>
              </DialogDescription>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* TESTIMONY */}
      <Testimonial />

      {/* BLOG */}
      <section className="mx-4 my-16 lg:mx-36 xl:mx-48 lg:my-24">
        <p className="mb-8 font-bold text-2xl relative before:content-[''] before:block before:w-1 pl-4 before:h-full before:bg-blue-600 before:absolute before:left-0 before:top-0">
          Nos derniers articles
        </p>
        <BlogRelativeArticles slugToExclude={""} />
      </section>
    </>
  );
}
