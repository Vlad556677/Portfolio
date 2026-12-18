/*
  Localized project cards. Add or update both ru and en text when changing a project.
  Leave image, github, and video empty when materials are not available.
*/
window.PORTFOLIO_PROJECTS = [
  {
    title: { ru: "3D-детектив на Unreal Engine 5", en: "3D Detective Game in Unreal Engine 5" },
    category: { ru: "Основной проект", en: "Main project" },
    status: { ru: "В разработке", en: "In development" },
    description: {
      ru: "Самостоятельный 3D-игровой проект в жанре детектива. Основное направление — программная реализация игровых механик и систем.",
      en: "An independent 3D detective game. The main focus is the implementation of gameplay mechanics and systems."
    },
    features: [
      { ru: "Разработка игровых систем на C++", en: "Gameplay systems developed in C++" },
      { ru: "Проектирование архитектуры игровых механик", en: "Designing the architecture of gameplay mechanics" },
      { ru: "Интеграция логики и игровых взаимодействий", en: "Integrating game logic and interactions" }
    ],
    technologies: ["C++", "Unreal Engine 5", "Blueprint"],
    image: "assets/4.png",
    github: "",
    video: ""
  },
  {
    title: { ru: "2D-игра на Unity", en: "2D Game in Unity" },
    category: { ru: "Игровой проект", en: "Game project" },
    status: { ru: "Учебный / портфолио", en: "Learning / portfolio" },
    description: {
      ru: "Небольшая 2D-игра с базовым игровым циклом и практической реализацией на C# и Unity.",
      en: "A small 2D game with a basic gameplay loop, built as a practical C# and Unity project."
    },
    features: [
      { ru: "Управление персонажем и противник с обнаружением и преследованием игрока", en: "Player controls and an enemy that detects and pursues the player" },
      { ru: "Повторный поиск игрока после потери из виду", en: "The enemy searches for the player again after losing sight of them" },
      { ru: "Подбор ключа, открытие двери и завершение уровня через выходной триггер", en: "Key pickup, door unlocking, and level completion through an exit trigger" }
    ],
    technologies: ["C#", "Unity", "2D"],
    image: "assets/1.png",
    github: "https://github.com/Vlad556677/code-presentation/tree/main/Unity%20C%23/EscapeRoom2D",
    video: "https://youtu.be/nMbkiOCCY9w"
  },
  {
    title: { ru: "Технический 3D-прототип", en: "Technical 3D Prototype" },
    category: { ru: "Техническая демонстрация", en: "Technical prototype" },
    status: { ru: "Учебный / портфолио", en: "Learning / portfolio" },
    description: {
      ru: "Небольшой прототип на Unity, демонстрирующий взаимодействие с объектами и базовую игровую логику.",
      en: "A small Unity prototype demonstrating object interaction and basic gameplay logic."
    },
    features: [
      { ru: "Взаимодействие с объектами через Raycast", en: "Object interaction using Raycasts" },
      { ru: "Захват и перемещение предметов", en: "Picking up and moving objects" },
      { ru: "Триггеры и события, связанные с игровой логикой", en: "Triggers and events connected to gameplay logic" }
    ],
    technologies: ["C#", "Unity", "3D"],
    image: "assets/2.png",
    github: "https://github.com/Vlad556677/code-presentation/tree/main/Unity%20C%23/TechnicalPrototype3D",
    video: "https://youtu.be/5APd2Zr_W7M"
  },
  {
    title: { ru: "Проекты на Python", en: "Python Projects" },
    category: { ru: "Набор проектов", en: "Project collection" },
    status: { ru: "Подборка", en: "Collection" },
    description: {
      ru: "Небольшие приложения и игры, созданные в процессе самостоятельной практики с Python.",
      en: "Small applications and games created through independent Python practice."
    },
    features: [
      { ru: "Приложения с использованием PySide", en: "Applications built with PySide" },
      { ru: "Игры с использованием PyGame", en: "Games built with Pygame" },
      { ru: "Небольшие эксперименты и утилиты", en: "Small experiments and utilities" }
    ],
    technologies: ["Python", "PySide", "PyGame"],
    image: "assets/3.png",
    github: "https://github.com/Vlad556677/code-presentation/tree/main/Python",
    video: ""
  }
];
