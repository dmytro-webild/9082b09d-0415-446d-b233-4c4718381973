"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Award, Flame, Sparkles, Users, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="inset"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Inicio",
          id: "hero",
        },
        {
          name: "Nosotros",
          id: "about",
        },
        {
          name: "Servicios",
          id: "features",
        },
        {
          name: "Menú",
          id: "menu",
        },
        {
          name: "Opiniones",
          id: "testimonials",
        },
        {
          name: "Preguntas",
          id: "faq",
        },
        {
          name: "Contacto",
          id: "contact",
        },
      ]}
      brandName="El Tocom RD"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      title="El Tocom RD: Sabores Auténticos, Experiencia Inolvidable"
      description="Disfruta de la mejor cocina dominicana con platos exquisitos y un ambiente acogedor. Perfecto para reuniones familiares, celebraciones y momentos especiales."
      kpis={[
        {
          value: "4.5",
          label: "Estrellas",
        },
        {
          value: "337",
          label: "Opiniones",
        },
        {
          value: "$500-2K",
          label: "Por Persona",
        },
      ]}
      enableKpiAnimation={true}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/front-view-spectacular-woman-laughing-front_197531-19644.jpg",
          alt: "Cliente Satisfecho 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-cool-young-black-man-with-curly-hair-has-cheerful-expression_273609-8605.jpg",
          alt: "Cliente Satisfecho 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/japanese-business-concept-with-business-person_23-2149268017.jpg",
          alt: "Cliente Satisfecho 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-woman-relaxing-home_23-2150307065.jpg",
          alt: "Cliente Satisfecho 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
          alt: "Cliente Satisfecho 5",
        },
      ]}
      avatarText="Más de 300 clientes satisfechos nos avalan"
      imageSrc="http://img.b2bpic.net/free-photo/several-candles-stand-wooden-shelf_8353-9660.jpg"
      imageAlt="Interior acogedor del restaurante El Tocom RD"
      mediaAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Cocina Dominicana",
          icon: Utensils,
        },
        {
          type: "text-icon",
          text: "Ambiente Familiar",
          icon: Users,
        },
        {
          type: "text-icon",
          text: "Calidad Premium",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "Sabor Auténtico",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Chef Expertos",
          icon: Flame,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Nuestro Legado Culinario y Ambiente Familiar"
      description="Desde hace más de 4 años, El Tocom RD se ha dedicado a ofrecer una experiencia gastronómica única en Santo Domingo. Nos enorgullece ser un lugar donde las familias y amigos se reúnen para celebrar y disfrutar de la auténtica comida dominicana en un ambiente súper chulo con excelentes atenciones."
      imageSrc="http://img.b2bpic.net/free-photo/chef-showing-his-fine-cuisine-professional-food-decoration_482257-10348.jpg"
      imageAlt="Chef preparando platos en la cocina de El Tocom RD"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "Consumo en el Lugar",
          description: "Disfruta de nuestro ambiente acogedor y amigable con LGBTQ+ para una experiencia inolvidable. Abierto hasta la 1 a.m.",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-pizza-medium-shot_23-2149872402.jpg",
          imageAlt: "Personas cenando en el restaurante",
        },
        {
          title: "Para Llevar",
          description: "Lleva la experiencia de El Tocom RD a casa. Recoge tus platos favoritos y disfrútalos donde quieras.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-food-restaurant_23-2149269158.jpg",
          imageAlt: "Bolsa de comida para llevar",
        },
        {
          title: "Entrega a Domicilio",
          description: "Comodidad en tu puerta. Haz tu pedido y recibe la deliciosa comida de El Tocom RD directamente en tu casa u oficina.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-male-courier-bike-mask-with-food-box-yellow_179666-38135.jpg",
          imageAlt: "Servicio de entrega de comida a domicilio",
        },
      ]}
      title="Nuestra Experiencia Gastronómica"
      description="En El Tocom RD, te ofrecemos opciones para cada momento, garantizando siempre la mejor calidad y servicio."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "El Tocom RD",
          name: "Parrillada Mixta",
          price: "$1,500",
          rating: 5,
          reviewCount: "200+",
          imageSrc: "http://img.b2bpic.net/free-photo/traditional-chicken-lavangi-wooden-board-rice-onion-walnuts-cheery-plum-side-view_141793-4208.jpg",
          imageAlt: "Parrillada mixta",
        },
        {
          id: "p2",
          brand: "El Tocom RD",
          name: "Salmón a la Plancha",
          price: "$800",
          rating: 5,
          reviewCount: "150+",
          imageSrc: "http://img.b2bpic.net/free-photo/barramundi-pangasius-fish-meat-steak_74190-5958.jpg",
          imageAlt: "Salmón a la plancha",
        },
        {
          id: "p3",
          brand: "El Tocom RD",
          name: "Palitos de Mozzarella",
          price: "$500",
          rating: 4,
          reviewCount: "90+",
          imageSrc: "http://img.b2bpic.net/free-photo/mashed-potato-cheese-balls-roasted-served-with-green-salad-inside-square-granite-plate_114579-1841.jpg",
          imageAlt: "Palitos de Mozzarella",
        },
        {
          id: "p4",
          brand: "El Tocom RD",
          name: "Sangría Artesanal",
          price: "$700",
          rating: 5,
          reviewCount: "120+",
          imageSrc: "http://img.b2bpic.net/free-photo/jar-with-fruity-drink_23-2148667953.jpg",
          imageAlt: "Jarra de Sangría",
        },
        {
          id: "p5",
          brand: "El Tocom RD",
          name: "Tostones y Plátanos Maduros",
          price: "$300",
          rating: 4,
          reviewCount: "80+",
          imageSrc: "http://img.b2bpic.net/free-photo/slices-grilled-zucchini-aluminum-dish-sunny-day_23-2148253385.jpg",
          imageAlt: "Plátanos fritos",
        },
        {
          id: "p6",
          brand: "El Tocom RD",
          name: "Churrasco al Carbón",
          price: "$1,200",
          rating: 5,
          reviewCount: "110+",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-fried-meat-asparagus-with-mashed-potatoes-herbs-plate_141793-6110.jpg",
          imageAlt: "Churrasco a la parrilla",
        },
      ]}
      title="Descubre Nuestro Menú Exquisito"
      description="Una selección de platos que deleitarán tu paladar, desde nuestras famosas parrilladas hasta los más frescos mariscos y acompañamientos."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Excelente Experiencia Familiar",
          quote: "Tengo 4 años asistiendo al establecimiento y siempre quedó complacida, por eso siempre lo recomiendo a mis amigos y ellos también asisten, hemos realizado varios cumpleañeros y fiestas de graduación. El lugar es súper chulo y con buenas atenciones. Postdata la parrillada es mi favorita por siempre.",
          name: "Maria Mercedes Tolentino",
          role: "Clienta Fiel",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-businessman-smiling_107420-84734.jpg",
          imageAlt: "Maria Mercedes Tolentino",
        },
        {
          id: "t2",
          title: "Calidad de Comida Sobresaliente",
          quote: "Visité El Tocom y en general la experiencia fue muy buena, especialmente por la calidad de la comida. Quiero resaltar el salmón, que fue lo mejor de la noche: muy bien preparado, con excelente sabor y en su punto.",
          name: "Tommy Ortiz",
          role: "Guía Local",
          imageSrc: "http://img.b2bpic.net/free-photo/shy-bearded-redhead-guy-posing-against-white-wall_176420-33203.jpg",
          imageAlt: "Tommy Ortiz",
        },
        {
          id: "t3",
          title: "Descubrimiento de Parrillada",
          quote: "Nuevo rinconcito para comer carne a la parrilla desbloqueado. ¡Hola, hola! ¿Cómo están? Sin duda, un lugar que vale la pena visitar por su excelente carne y ambiente.",
          name: "Rossely Cortorreal",
          role: "Guía Local",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-smiling-middle-aged-woman_169016-26118.jpg",
          imageAlt: "Rossely Cortorreal",
        },
        {
          id: "t4",
          title: "El Mejor Lugar para Celebraciones",
          quote: "Hemos celebrado aquí varios cumpleaños y graduaciones. Siempre un éxito. La comida es consistentemente deliciosa y el servicio es impecable. ¡Altamente recomendado!",
          name: "Laura Vásquez",
          role: "Organizadora de Eventos",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-having-video-call_53876-96883.jpg",
          imageAlt: "Laura Vásquez",
        },
        {
          id: "t5",
          title: "Ambiente Vibrante y Platos Deliciosos",
          quote: "Me encanta la energía de El Tocom RD. Cada plato es una obra de arte y el ambiente te invita a quedarte por horas. Es mi lugar favorito para desconectar.",
          name: "Carlos Mena",
          role: "Crítico Gastronómico",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-beautiful-smiling-brunette-model-dressed-summer-hipster-clothes-trendy-girl-posing-street-background-funny-positive-woman-having-fun_158538-16144.jpg",
          imageAlt: "Carlos Mena",
        },
      ]}
      title="Lo que Dicen Nuestros Clientes"
      description="La satisfacción de nuestros comensales es nuestra mayor recompensa. Lee algunas de las opiniones que nos inspiran a seguir mejorando."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "¿Cuál es el horario de atención de El Tocom RD?",
          content: "Estamos abiertos desde la mañana hasta la 1 a.m. todos los días. Consulta nuestro perfil de Google Maps para horarios específicos en días festivos.",
        },
        {
          id: "f2",
          title: "¿Se aceptan reservas?",
          content: "Sí, aceptamos reservas para grupos grandes o eventos especiales. Te recomendamos llamar con antelación al (809) 620-1275 para asegurar tu mesa.",
        },
        {
          id: "f3",
          title: "¿Hay opciones vegetarianas o veganas en el menú?",
          content: "Ofrecemos algunas opciones vegetarianas y estamos dispuestos a adaptar platos para satisfacer necesidades dietéticas. Por favor, consulta a nuestro personal al llegar.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/lifestyle-people-learning-make-sushi_23-2149865362.jpg"
      imageAlt="Equipo de cocina de El Tocom RD"
      mediaAnimation="slide-up"
      mediaPosition="left"
      title="¿Tienes Preguntas? Nosotros Tenemos las Respuestas"
      description="Encuentra información útil sobre horarios, reservas, métodos de pago y otras consultas comunes."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Visítanos o Contáctanos"
      title="Estamos Aquí para Servirte"
      description="Encuéntranos en Av 27 de Febrero, Santo Domingo. Abiertos hasta la 1 a.m. o llámanos para hacer un pedido. ¡Te esperamos!"
      inputPlaceholder="Tu correo electrónico"
      buttonText="Hacer un Pedido"
      termsText="Al hacer clic en 'Hacer un Pedido', confirmas que estás de acuerdo con nuestros Términos y Condiciones."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="El Tocom RD"
      columns={[
        {
          title: "Navegación",
          items: [
            {
              label: "Inicio",
              href: "#hero",
            },
            {
              label: "Nosotros",
              href: "#about",
            },
            {
              label: "Menú",
              href: "#menu",
            },
          ],
        },
        {
          title: "Servicios",
          items: [
            {
              label: "Consumo en Lugar",
              href: "#features",
            },
            {
              label: "Para Llevar",
              href: "#features",
            },
            {
              label: "Entrega",
              href: "#features",
            },
          ],
        },
        {
          title: "Contacto",
          items: [
            {
              label: "Av 27 de Febrero, Santo Domingo",
              href: "#contact",
            },
            {
              label: "(809) 620-1275",
              href: "tel:+18096201275",
            },
            {
              label: "Horario: Hasta 1 a.m.",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 El Tocom RD. Todos los derechos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
