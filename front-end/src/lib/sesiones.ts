import { Flower2, Waves, Sparkles, Leaf, Wind, Music2, LucideIcon, Trees, BrainCircuit, Eye  } from "lucide-react";

export type Sesion = {
  title: string;
  desc: string;
  alt: string;
  Icon: LucideIcon;
  detalle: string[];
};

export const sesionesData: Sesion[] = [
  {
    title: "Bioneuroemoción",
    desc: "Es un método humanista que acompaña a las personas a ampliar su conciencia a través de la comprensión de los patrones inconscientes de percepción y comportamiento que se expresan en sus conflictos con la finalidad de mejorar la salud emocional.",
    alt: "¿Para qué sirve? Una sesión de Bioneuroemoción tiene un enfoque terapéutico que busca identificar y liberar emociones reprimidas o conflictos inconscientes que pueden estar afectando la salud física y emocional de una persona. ",
    Icon: Trees,
    detalle: [
      "Precio: $ 27.000 ARS",
      "Duración: Tiempo indefinido",
    ],
  },
  {
    title: "PNL Programación Neurolingüística",
    desc: "Es un conjunto de métodos y técnicas del lenguaje destinadas a ser aplicadas en la vida cotidiana para la consecución, a corto plazo, de metas profesionales y personales que mejoran la calidad de vida.",
    alt: "¿Para qué sirve? Las sesiones de PNL sirven para identificar y eliminar los bloqueos mentales que se interponen para alcanzar el éxito de una meta específica, además de mejorar la comunicación con uno mismo y con el entorno que nos rodea. Es un buen inicio para ampliar el autoconocimiento sobre los recursos, las capacidades y las habilidades propias.",
    Icon: BrainCircuit,
    detalle: [
      "Precio: $ 20.000 ARS",
      "Duración: 45 minutos",
    ],
  },
  {
    title: "Lectura de Registros Akáshicos",
    desc: "Es una práctica espiritual que busca acceder a la información contenida en los Registros Akáshicos, un campo energético que contiene el archivo de todas las experiencias del alma a través del tiempo.",
    alt: "¿Para qué sirve? Esta práctica ofrece información sobre el propósito de vida, las herencias generacionales, patrones repetitivos, bloqueos emocionales y relacionales y toda aquella información que se desea saber, con el objetivo de promover la autoconciencia, el crecimiento personal y la sanación.",
    Icon: Eye,
    detalle: [

      "Precio: $ 35.000 ARS",
      "Duración: 60 minutos",
    ],
  },
];
