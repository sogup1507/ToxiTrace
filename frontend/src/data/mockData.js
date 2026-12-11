// All demo/mock content lives here, isolated from UI components and services.
// Nothing here should be imported by the eventual real API layer.

export const EXAMPLE_COMMENTS = {
  'English Toxic': [
    'You are such an idiot, nobody wants your opinion here.',
    'Shut up, you absolute moron, go away.',
    'This is the dumbest thing I have ever read, you fool.',
  ],
  'Hindi Toxic': [
    'तुम बहुत बेवकूफ हो, चुप रहो।',
    'तुम्हारी सोच बिल्कुल घटिया है, शर्म करो।',
    'ऐसी बकवास मत करो, मूर्ख कहीं के।',
  ],
  'Hinglish Toxic': [
    'Tum bahut bewakoof ho, chup ho jao.',
    'Yaar tera dimaag kharab hai kya, bakwas band kar.',
    'Itni ghatiya soch rakhte ho, sharam karo thoda.',
  ],
  'English Non-Toxic': [
    'The weather is beautiful today, perfect for a walk.',
    'Thanks for sharing this, it was really helpful!',
    'I really enjoyed reading your perspective on this.',
  ],
  'Hindi Non-Toxic': [
    'आज मौसम बहुत अच्छा है।',
    'यह जानकारी साझा करने के लिए धन्यवाद।',
    'आपका विचार बहुत अच्छा लगा।',
  ],
  'Hinglish Non-Toxic': [
    'Aaj weather bahut accha hai, ghar se bahar chalte hai.',
    'Yeh video bahut helpful tha, thanks for sharing.',
    'Tumne bahut acchi tarah samjhaya, shukriya!',
  ],
};

export const TRAINING_STAGES = [
  { id: 'load', label: 'Dataset Loading', detail: 'Loading the 8,877-comment multilingual dataset.' },
  { id: 'preprocess', label: 'Preprocessing', detail: 'Minimal text normalization, duplicate removal, and preservation of multilingual and code-mixed content.' },
  { id: 'split', label: 'Train / Validation / Test Split', detail: 'Partitioning the dataset for training and evaluation.' },
  { id: 'tokenize', label: 'Tokenization', detail: 'Converting text into subword tokens the model can read.' },
  { id: 'init', label: 'XLM-RoBERTa Initialization', detail: 'Loading pretrained multilingual weights.' },
  { id: 'config', label: 'Training Configuration', detail: 'Setting learning rate, batch size, and optimizer.' },
  { id: 'train', label: 'Training', detail: 'Fine-tuning the model on the labeled comments.' },
  { id: 'validate', label: 'Validation', detail: 'Checking performance on held-out validation data.' },
  { id: 'evaluate', label: 'Model Evaluation', detail: 'Measuring accuracy, precision, recall, and F1 on the test set.' },
  { id: 'ready', label: 'Model Ready', detail: 'The trained model is ready for inference.' },
];

// Real, measured test-set metrics — do not alter.
export const MODEL_METRICS = {
  accuracy: 94.22,
  precision: 95.04,
  recall: 93.16,
  f1: 94.09,
  testLoss: 0.2923,
};

export const METRIC_EXPLANATIONS = {
  accuracy: 'How often the model gives the correct result.',
  precision: 'When the model predicts a comment as toxic, how often that prediction is correct.',
  recall: 'How many of the actually toxic comments the model detects.',
  f1: 'A combined measure of precision and recall.',
};

// Illustrative confusion matrix shape consistent with the metrics above (demo only).
export const CONFUSION_MATRIX = {
  labels: ['Non-Toxic', 'Toxic'],
  matrix: [
    [642, 32],
    [45, 613],
  ],
};

export const PROJECT_FACTS = {
  model: 'XLM-RoBERTa',
  dataset: '8,877 unique comments after preprocessing',
  languages: 'Primarily English, Hindi/Devanagari, and Hindi-English code-mixed text',
};
