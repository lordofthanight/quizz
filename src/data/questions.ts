import { Question } from "../types/Question";

export const questions: Question[] = [
  {
    id: 1,
    question: "Как расшифровывается аббревиатура RAM в компьютерах?",
    options: [
      "Read Access Memory",
      "Random Access Memory",
      "Real Absolute Memory",
      "Rapid Action Module"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 2,
    question: "В каком году компания Apple представила самый первый iPhone?",
    options: ["2005", "2007", "2008", "2010"],
    correctAnswerIndex: 1
  },
  {
    id: 3,
    question: "Какое из этих устройств используется для хранения данных без движущихся частей?",
    options: ["HDD", "FDD", "SSD", "CD-ROM"],
    correctAnswerIndex: 2
  },
  {
    id: 4,
    question: "Как называется стандартный разъем для зарядки большинства современных Android-смартфонов?",
    options: ["Lightning", "Micro-USB", "Mini-USB", "USB Type-C"],
    correctAnswerIndex: 3
  },
  {
    id: 5,
    question: "Какая компания создала игровую приставку PlayStation?",
    options: ["Microsoft", "Sony", "Nintendo", "Sega"],
    correctAnswerIndex: 1
  },
  {
    id: 6,
    question: "Из чего была сделана первая в мире компьютерная мышь?",
    options: ["Пластик", "Металл", "Дерево", "Стекло"],
    correctAnswerIndex: 2
  },
  {
    id: 7,
    question: "Какое максимальное разрешение обычно подразумевается под термином 4K?",
    options: ["1920x1080", "2560x1440", "3840x2160", "7680x4320"],
    correctAnswerIndex: 2
  }
];