import { Flower2, Waves, Sparkles, Leaf, Wind, Music2, LucideIcon  } from "lucide-react";

export type Sesion = {
  title: string;
  desc: string;
  alt: string;
  Icon: LucideIcon;
  detalle: string[];
};

export const sesionesData: Sesion[] = [
  {
    title: "Reiki",
    desc: "Armonización energética para equilibrar cuerpo y mente.",
    alt: "Sesión de Reiki: imposición de manos para armonizar centros energéticos y aliviar tensiones.",
    Icon: Flower2,
    detalle: [
      "Restablece el flujo energético y promueve relax profundo.",
      "Acompaña procesos de ansiedad, insomnio y estrés.",
      "Se realiza con ropa, sin contacto invasivo.",
      "Duración: 50–60 minutos.",
    ],
  },
  {
    title: "Sonoterapia",
    desc: "Vibraciones que calman el sistema nervioso y sueltan tensiones.",
    alt: "Sesión de Sonoterapia con cuencos y frecuencias suaves para relajar cuerpo y mente.",
    Icon: Waves,
    detalle: [
      "Uso de cuencos, diapasones y sonidos armónicos.",
      "Facilita la liberación de tensiones musculares.",
      "Ideal para mente inquieta y nerviosismo.",
      "Duración: 45–60 minutos.",
    ],
  },
  {
    title: "Flores de Bach",
    desc: "Esencias para acompañar procesos emocionales con suavidad.",
    alt: "Consulta de Flores de Bach para equilibrar emociones con fórmulas personalizadas.",
    Icon: Sparkles,
    detalle: [
      "Entrevista breve para conocer tu momento emocional.",
      "Preparado personalizado de esencias florales.",
      "Apta para todas las edades, complemento no farmacológico.",
      "Duración: 30–40 minutos.",
    ],
  },
  {
    title: "Meditación guiada",
    desc: "Prácticas respiratorias y visualizaciones para habitar el presente.",
    alt: "Meditación guiada con respiración consciente y visualizaciones para serenidad.",
    Icon: Leaf,
    detalle: [
      "Enfoque en respiración, presencia y autoescucha.",
      "Guía amorosa y progresiva para principiantes.",
      "Puede incluir body-scan y visualizaciones suaves.",
      "Duración: 30–45 minutos.",
    ],
  },
  {
    title: "Respiración consciente",
    desc: "Secuencias simples para regular energía, foco y ansiedad.",
    alt: "Sesión de respiración consciente para regular energía y reducir ansiedad.",
    Icon: Wind,
    detalle: [
      "Pranayamas adaptados a tu estado y objetivo.",
      "Herramientas prácticas para el día a día.",
      "Ayuda a conciliar el sueño y mejorar el foco.",
      "Duración: 25–40 minutos.",
    ],
  },
  {
    title: "Masaje sonoro",
    desc: "Micro vibraciones sobre el cuerpo para soltar y restaurar.",
    alt: "Masaje sonoro con instrumentos suaves aplicados cerca del cuerpo.",
    Icon: Music2,
    detalle: [
      "Aplicación cercana de sonido en puntos clave.",
      "Alivia rigidez y favorece el descanso.",
      "Se realiza vestido y de forma respetuosa.",
      "Duración: 40–55 minutos.",
    ],
  },
];
