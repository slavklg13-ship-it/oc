export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: 'Мужской' | 'Женский' | 'Другое';
  status: 'В процессе' | 'Стабилен' | 'Критический' | 'Запланировано';
  lastVisit: string;
  condition: string;
  avatar?: string;
};

export type Symptom = {
  name: string;
  severity: number; // 0-10
};

export type DiagnosticResult = {
  conclusion: string;
  confidence: number;
  reasoning: string[];
  differential: { name: string; probability: number }[];
  redFlags?: string[];
};

export type Treatment = {
  id: string;
  category: 'Консервативное' | 'Инъекции' | 'Хирургия';
  name: string;
  description: string;
  selected: boolean;
};
