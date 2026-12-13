// Auto-generated curriculum data for GENERATIVE AI: ZERO TO ADVANCED
window.GENAI_COURSE_MODULES = [
  {
    "id": "genai-01",
    "number": 1,
    "moduleName": "MODULE 1: Introduction to AI and Generative AI",
    "title": "1. Introduction to Artificial Intelligence, Machine Learning and Deep Learning",
    "duration": "22:00",
    "videoUrl": "assets/videos/lesson-01.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand what AI, ML, and Deep Learning mean in plain English",
      "See how rule-based programs differ from data-driven learning",
      "Identify real-world examples of AI, ML, and DL"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 05:00",
        "topic": "Rule-Based Software vs. Artificial Intelligence"
      },
      {
        "time": "05:00 – 10:00",
        "topic": "How Machine Learning learns patterns from examples"
      },
      {
        "time": "10:00 – 15:00",
        "topic": "Deep Learning and multi-layer neural networks"
      },
      {
        "time": "15:00 – 22:00",
        "topic": "Real-world applications & Python intuition + Recap & Assignment"
      }
    ],
    "practicalDemo": "scores = [45, 70, 88]\npassed = [s >= 60 for s in scores]  # Rule-based vs ML pattern learning",
    "keyTakeaways": [
      "AI is the broad umbrella; ML is a subset that learns from data; DL uses layered neural networks.",
      "Traditional code follows explicit rules; ML discovers rules from examples."
    ],
    "assignment": "List 3 apps you use daily and classify each feature as Rule-Based, ML, or Deep Learning.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 1: 'Introduction to Artificial Intelligence, Machine Learning and Deep Learning'?",
        "options": [
          "Hardware GPU soldering",
          "Introduction to Artificial Intelligence, Machine Learning and Deep Learning",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Introduction to Artificial Intelligence, Machine Learning and Deep Learning'?",
        "options": [
          "AI is the broad umbrella; ML is a subset that learns from data; DL uses layered neural networks.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 1 important when building Generative AI apps?",
        "options": [
          "Traditional code follows explicit rules; ML discovers rules from examples.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-02",
    "number": 2,
    "moduleName": "MODULE 1: Introduction to AI and Generative AI",
    "title": "2. What is Generative AI? How does it work?",
    "duration": "24:00",
    "videoUrl": "assets/videos/lesson-02.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Distinguish Discriminative AI (classifying) from Generative AI (creating)",
      "Understand probability-based next-token / next-pixel prediction",
      "Explore text, image, code, and audio generation"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "What 'Generative' means vs. 'Predictive'"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "How models learn distributions from massive datasets"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Sampling, creativity, and temperature intuition"
      },
      {
        "time": "18:00 – 24:00",
        "topic": "Real-world GenAI workflows + Recap & Assignment"
      }
    ],
    "practicalDemo": "next_word_probs = {'sky': 0.72, 'ocean': 0.18, 'roof': 0.10}\nchosen = max(next_word_probs, key=next_word_probs.get)",
    "keyTakeaways": [
      "Discriminative AI predicts labels; Generative AI creates new content.",
      "GenAI predicts the most likely next piece of content given context."
    ],
    "assignment": "Write down 3 prompts for a GenAI tool: one for text, one for code, and one for summarizing.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 2: 'What is Generative AI? How does it work?'?",
        "options": [
          "Hardware GPU soldering",
          "What is Generative AI? How does it work?",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'What is Generative AI? How does it work?'?",
        "options": [
          "Discriminative AI predicts labels; Generative AI creates new content.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 2 important when building Generative AI apps?",
        "options": [
          "GenAI predicts the most likely next piece of content given context.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-03",
    "number": 3,
    "moduleName": "MODULE 1: Introduction to AI and Generative AI",
    "title": "3. Understanding LLMs, tokens, parameters and embeddings",
    "duration": "25:00",
    "videoUrl": "assets/videos/lesson-03.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Explain what a Large Language Model (LLM) is",
      "Understand tokens, context windows, and model parameters",
      "Grasp how embeddings turn words into meaningful numbers"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "What makes an LLM 'Large' (billions of parameters)"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Tokenization: splitting text into sub-word pieces"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Context window limits and memory"
      },
      {
        "time": "18:00 – 25:00",
        "topic": "Embeddings: vectors that capture semantic similarity + Recap & Assignment"
      }
    ],
    "practicalDemo": "text = 'Generative AI'\ntokens = ['Gener', 'ative', ' AI']\nembedding_sample = [0.12, -0.44, 0.89]",
    "keyTakeaways": [
      "LLMs process tokens, not whole words; 1 token is roughly 3/4 of an English word.",
      "Embeddings map text into numerical vectors so similar meanings sit close together."
    ],
    "assignment": "Estimate the token count of a 150-word paragraph and explain why context limits matter.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 3: 'Understanding LLMs, tokens, parameters and embeddings'?",
        "options": [
          "Hardware GPU soldering",
          "Understanding LLMs, tokens, parameters and embeddings",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Understanding LLMs, tokens, parameters and embeddings'?",
        "options": [
          "LLMs process tokens, not whole words; 1 token is roughly 3/4 of an English word.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 3 important when building Generative AI apps?",
        "options": [
          "Embeddings map text into numerical vectors so similar meanings sit close together.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-04",
    "number": 4,
    "moduleName": "MODULE 2: Understanding the Technology",
    "title": "4. Neural Networks and Transformers explained",
    "duration": "26:00",
    "videoUrl": "assets/videos/lesson-04.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand neurons, weights, biases, and activation functions",
      "Learn why Transformers replaced older RNNs/LSTMs",
      "Understand Self-Attention in simple visual terms"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "How an artificial neuron computes weighted sums"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Why RNNs struggled with long sentences"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "The Transformer revolution: Self-Attention"
      },
      {
        "time": "18:00 – 26:00",
        "topic": "Encoder, Decoder, and parallel processing + Recap & Assignment"
      }
    ],
    "practicalDemo": "weights = [0.6, 0.4]\ninputs = [1.0, 0.5]\noutput = sum(w * x for w, x in zip(weights, inputs))",
    "keyTakeaways": [
      "Transformers read all words in parallel using Self-Attention.",
      "Self-Attention lets a model weigh which words in a sentence relate to each other."
    ],
    "assignment": "Take the sentence 'The robot picked up the ball because it was light' and trace what 'it' attends to.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 4: 'Neural Networks and Transformers explained'?",
        "options": [
          "Hardware GPU soldering",
          "Neural Networks and Transformers explained",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Neural Networks and Transformers explained'?",
        "options": [
          "Transformers read all words in parallel using Self-Attention.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 4 important when building Generative AI apps?",
        "options": [
          "Self-Attention lets a model weigh which words in a sentence relate to each other.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-05",
    "number": 5,
    "moduleName": "MODULE 2: Understanding the Technology",
    "title": "5. Understanding GPT, Gemini, Claude and other AI models",
    "duration": "24:00",
    "videoUrl": "assets/videos/lesson-05.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Compare major foundation model families: GPT, Gemini, Claude, Llama",
      "Understand closed/API models vs. open-weights models",
      "Choose the right model for speed, cost, reasoning, or multimodality"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Decoder-only architectures and modern LLM families"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "GPT, Gemini (native multimodal), Claude, and open-weights (Llama/Mistral)"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Latency, context length, and pricing tradeoffs"
      },
      {
        "time": "18:00 – 24:00",
        "topic": "Selecting a model for your project + Recap & Assignment"
      }
    ],
    "practicalDemo": "models = {'fast': 'flash-tier', 'deep': 'pro-tier', 'local': 'open-weights'}\nprint('Selected:', models['fast'])",
    "keyTakeaways": [
      "Different models optimize for speed, deep reasoning, context size, or local privacy.",
      "Open-weights models can be self-hosted; API models offer managed scale."
    ],
    "assignment": "Compare two model tiers for a customer support bot: one prioritizing low latency, one prioritizing complex reasoning.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 5: 'Understanding GPT, Gemini, Claude and other AI models'?",
        "options": [
          "Hardware GPU soldering",
          "Understanding GPT, Gemini, Claude and other AI models",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Understanding GPT, Gemini, Claude and other AI models'?",
        "options": [
          "Different models optimize for speed, deep reasoning, context size, or local privacy.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 5 important when building Generative AI apps?",
        "options": [
          "Open-weights models can be self-hosted; API models offer managed scale.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-06",
    "number": 6,
    "moduleName": "MODULE 2: Understanding the Technology",
    "title": "6. How Large Language Models are trained and fine-tuned",
    "duration": "25:00",
    "videoUrl": "assets/videos/lesson-06.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Trace the 3 stages of LLM training: Pre-training, SFT, and RLHF",
      "Understand why raw base models need instruction tuning",
      "Learn how alignment makes models helpful and safe"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Stage 1: Pre-training on massive text corpora (next-token prediction)"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Stage 2: Supervised Fine-Tuning (SFT) on instruction-response pairs"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Stage 3: RLHF / preference optimization for alignment"
      },
      {
        "time": "18:00 – 25:00",
        "topic": "Compute, data quality, and evaluation + Recap & Assignment"
      }
    ],
    "practicalDemo": "training_stages = ['1. Pre-training', '2. Supervised Fine-Tuning', '3. RLHF Alignment']\nfor stage in training_stages: print(stage)",
    "keyTakeaways": [
      "Pre-training teaches language knowledge; SFT teaches following instructions; RLHF aligns with human preferences.",
      "Data quality matters as much as dataset size."
    ],
    "assignment": "Write 3 example instruction-response pairs you would include in an SFT dataset for a coding tutor.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 6: 'How Large Language Models are trained and fine-tuned'?",
        "options": [
          "Hardware GPU soldering",
          "How Large Language Models are trained and fine-tuned",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'How Large Language Models are trained and fine-tuned'?",
        "options": [
          "Pre-training teaches language knowledge; SFT teaches following instructions; RLHF aligns with human preferences.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 6 important when building Generative AI apps?",
        "options": [
          "Data quality matters as much as dataset size.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-07",
    "number": 7,
    "moduleName": "MODULE 3: Prompt Engineering",
    "title": "7. Introduction to Prompt Engineering",
    "duration": "22:00",
    "videoUrl": "assets/videos/lesson-07.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand why prompt wording dramatically changes model output",
      "Learn the anatomy of a great prompt: Role, Task, Context, Format",
      "Avoid vague prompts and iterate systematically"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 05:00",
        "topic": "What is Prompt Engineering?"
      },
      {
        "time": "05:00 – 10:00",
        "topic": "The 4 pillars: Role, Task, Context, Constraints"
      },
      {
        "time": "10:00 – 15:00",
        "topic": "Controlling tone, length, and audience"
      },
      {
        "time": "15:00 – 22:00",
        "topic": "Live before/after prompt comparison + Recap & Assignment"
      }
    ],
    "practicalDemo": "prompt = (\n    'Role: Python tutor.\\n'\n    'Task: Explain lists to a 12-year-old.\\n'\n    'Format: 3 bullet points + 1 code example.'\n)",
    "keyTakeaways": [
      "Clear role, context, and output format constraints produce far better answers.",
      "Prompting is an iterative engineering process."
    ],
    "assignment": "Rewrite the vague prompt 'Tell me about databases' using Role, Task, Context, and Format.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 7: 'Introduction to Prompt Engineering'?",
        "options": [
          "Hardware GPU soldering",
          "Introduction to Prompt Engineering",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Introduction to Prompt Engineering'?",
        "options": [
          "Clear role, context, and output format constraints produce far better answers.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 7 important when building Generative AI apps?",
        "options": [
          "Prompting is an iterative engineering process.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-08",
    "number": 8,
    "moduleName": "MODULE 3: Prompt Engineering",
    "title": "8. Zero-shot, One-shot and Few-shot prompting",
    "duration": "23:00",
    "videoUrl": "assets/videos/lesson-08.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Distinguish Zero-shot, One-shot, and Few-shot prompting",
      "Know when examples beat long instructions",
      "Design clean input/output examples for consistent formatting"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 05:00",
        "topic": "Zero-shot: asking directly with no examples"
      },
      {
        "time": "05:00 – 10:00",
        "topic": "One-shot: providing a single demonstration"
      },
      {
        "time": "10:00 – 15:00",
        "topic": "Few-shot: providing 2–5 examples to lock in style & logic"
      },
      {
        "time": "15:00 – 23:00",
        "topic": "Choosing the right strategy + Recap & Assignment"
      }
    ],
    "practicalDemo": "few_shot = '''\nInput: Happy! -> Sentiment: Positive\nInput: Broken screen -> Sentiment: Negative\nInput: Arrived on time -> Sentiment:\n'''",
    "keyTakeaways": [
      "Zero-shot is fast for simple tasks; Few-shot excels when you need strict patterns or classification.",
      "Diverse, accurate examples prevent model bias."
    ],
    "assignment": "Create a 3-example few-shot prompt that classifies support tickets into Billing, Technical, or Account.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 8: 'Zero-shot, One-shot and Few-shot prompting'?",
        "options": [
          "Hardware GPU soldering",
          "Zero-shot, One-shot and Few-shot prompting",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Zero-shot, One-shot and Few-shot prompting'?",
        "options": [
          "Zero-shot is fast for simple tasks; Few-shot excels when you need strict patterns or classification.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 8 important when building Generative AI apps?",
        "options": [
          "Diverse, accurate examples prevent model bias.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-09",
    "number": 9,
    "moduleName": "MODULE 3: Prompt Engineering",
    "title": "9. Advanced prompting techniques and structured outputs",
    "duration": "26:00",
    "videoUrl": "assets/videos/lesson-09.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Use Chain-of-Thought (CoT) prompting for multi-step reasoning",
      "Request strict JSON / schema-compliant structured outputs",
      "Combine system prompts with delimiters for reliability"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Chain-of-Thought: 'Think step by step'"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "System prompts vs. user prompts"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Enforcing JSON schemas for downstream code"
      },
      {
        "time": "18:00 – 26:00",
        "topic": "Handling edge cases and validation + Recap & Assignment"
      }
    ],
    "practicalDemo": "import json\nschema_hint = '{\"summary\": string, \"tags\": [string]}'\n# Parse verified JSON output safely with json.loads()",
    "keyTakeaways": [
      "Chain-of-Thought improves accuracy on math, logic, and multi-step planning.",
      "Structured JSON output lets your application reliably consume LLM responses."
    ],
    "assignment": "Design a prompt that extracts name, email, and urgency as valid JSON from a messy customer email.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 9: 'Advanced prompting techniques and structured outputs'?",
        "options": [
          "Hardware GPU soldering",
          "Advanced prompting techniques and structured outputs",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Advanced prompting techniques and structured outputs'?",
        "options": [
          "Chain-of-Thought improves accuracy on math, logic, and multi-step planning.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 9 important when building Generative AI apps?",
        "options": [
          "Structured JSON output lets your application reliably consume LLM responses.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-10",
    "number": 10,
    "moduleName": "MODULE 4: Building with Generative AI",
    "title": "10. Working with AI APIs",
    "duration": "24:00",
    "videoUrl": "assets/videos/lesson-10.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand how REST APIs and official SDKs connect apps to LLMs",
      "Manage API keys securely with environment variables",
      "Handle parameters like model, temperature, and max_tokens"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Client -> API Request -> LLM Server -> JSON Response"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Installing SDKs and loading .env secrets"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Sending your first Python API call"
      },
      {
        "time": "18:00 – 24:00",
        "topic": "Handling rate limits and errors + Recap & Assignment"
      }
    ],
    "practicalDemo": "import os\napi_key = os.getenv('AI_API_KEY')\n# Always pass prompts from backend server, never expose keys in frontend JS",
    "keyTakeaways": [
      "Never commit API keys to Git or expose them in browser JavaScript.",
      "Use temperature near 0 for factual/JSON tasks and higher for creative writing."
    ],
    "assignment": "Write a Python function signature that accepts a prompt and temperature and returns a clean text string.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 10: 'Working with AI APIs'?",
        "options": [
          "Hardware GPU soldering",
          "Working with AI APIs",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Working with AI APIs'?",
        "options": [
          "Never commit API keys to Git or expose them in browser JavaScript.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 10 important when building Generative AI apps?",
        "options": [
          "Use temperature near 0 for factual/JSON tasks and higher for creative writing.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-11",
    "number": 11,
    "moduleName": "MODULE 4: Building with Generative AI",
    "title": "11. Introduction to LangChain and LLM application development",
    "duration": "25:00",
    "videoUrl": "assets/videos/lesson-11.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand why orchestration frameworks like LangChain exist",
      "Use PromptTemplates, Chains, and Output Parsers",
      "Build modular, reusable LLM pipelines in Python"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "From raw API calls to composable pipelines"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "PromptTemplate and dynamic variables"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Chaining steps with LCEL / Sequential flows"
      },
      {
        "time": "18:00 – 25:00",
        "topic": "Output parsers and maintainability + Recap & Assignment"
      }
    ],
    "practicalDemo": "from langchain_core.prompts import PromptTemplate\nprompt = PromptTemplate.from_template('Summarize {topic} in 3 bullets')\n# chain = prompt | llm",
    "keyTakeaways": [
      "LangChain provides standard building blocks for prompts, models, memory, and retrieval.",
      "Modular chains are easier to test and swap models."
    ],
    "assignment": "Design a 2-step chain: Step 1 generates 3 blog titles; Step 2 writes an intro for the first title.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 11: 'Introduction to LangChain and LLM application development'?",
        "options": [
          "Hardware GPU soldering",
          "Introduction to LangChain and LLM application development",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Introduction to LangChain and LLM application development'?",
        "options": [
          "LangChain provides standard building blocks for prompts, models, memory, and retrieval.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 11 important when building Generative AI apps?",
        "options": [
          "Modular chains are easier to test and swap models.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-12",
    "number": 12,
    "moduleName": "MODULE 4: Building with Generative AI",
    "title": "12. Understanding RAG (Retrieval-Augmented Generation)",
    "duration": "26:00",
    "videoUrl": "assets/videos/lesson-12.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand why LLMs hallucinate on private or recent data",
      "Learn how RAG retrieves relevant documents before generating an answer",
      "Trace the full Indexing + Retrieval + Generation pipeline"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Limitations of static LLM training cutoffs"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "What RAG is and why it beats retraining for dynamic docs"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Chunking, embedding, retrieving, and augmenting prompts"
      },
      {
        "time": "18:00 – 26:00",
        "topic": "Citing sources to build user trust + Recap & Assignment"
      }
    ],
    "practicalDemo": "context = retrieve_top_chunks(user_question)\nprompt = f'Answer using ONLY this context:\\n{context}\\nQ: {user_question}'",
    "keyTakeaways": [
      "RAG grounds LLM answers in your own up-to-date documents.",
      "It reduces hallucinations and enables source citations without fine-tuning."
    ],
    "assignment": "Draw or write out the 5 steps of a RAG pipeline from PDF upload to cited answer.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 12: 'Understanding RAG (Retrieval-Augmented Generation)'?",
        "options": [
          "Hardware GPU soldering",
          "Understanding RAG (Retrieval-Augmented Generation)",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Understanding RAG (Retrieval-Augmented Generation)'?",
        "options": [
          "RAG grounds LLM answers in your own up-to-date documents.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 12 important when building Generative AI apps?",
        "options": [
          "It reduces hallucinations and enables source citations without fine-tuning.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-13",
    "number": 13,
    "moduleName": "MODULE 4: Building with Generative AI",
    "title": "13. Vector databases and embeddings",
    "duration": "25:00",
    "videoUrl": "assets/videos/lesson-13.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand how vector search finds meaning instead of exact keywords",
      "Learn Cosine Similarity and Top-K retrieval",
      "Compare popular vector stores (FAISS, Chroma, Pinecone, pgvector)"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Keyword search vs. Semantic vector search"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Chunking strategies (chunk size & overlap)"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Storing vectors and metadata in a Vector DB"
      },
      {
        "time": "18:00 – 25:00",
        "topic": "Querying Top-K nearest neighbors + Recap & Assignment"
      }
    ],
    "practicalDemo": "def cosine_sim(a, b):\n    return sum(x*y for x,y in zip(a,b)) / ((sum(x*x for x in a)**0.5)*(sum(y*y for y in b)**0.5))",
    "keyTakeaways": [
      "Vector databases index high-dimensional embeddings for fast semantic similarity search.",
      "Good chunking with overlap preserves context across boundaries."
    ],
    "assignment": "Explain why searching 'car repair' can match a document about 'automobile maintenance' using embeddings.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 13: 'Vector databases and embeddings'?",
        "options": [
          "Hardware GPU soldering",
          "Vector databases and embeddings",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Vector databases and embeddings'?",
        "options": [
          "Vector databases index high-dimensional embeddings for fast semantic similarity search.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 13 important when building Generative AI apps?",
        "options": [
          "Good chunking with overlap preserves context across boundaries.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-14",
    "number": 14,
    "moduleName": "MODULE 4: Building with Generative AI",
    "title": "14. Building AI chatbots and AI assistants",
    "duration": "24:00",
    "videoUrl": "assets/videos/lesson-14.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Maintain multi-turn conversation history using a messages list",
      "Understand system, user, and assistant message roles",
      "Manage token budgets and conversation memory"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Stateless APIs vs. stateful chat sessions"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Structuring the messages array"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Sliding window & summary memory strategies"
      },
      {
        "time": "18:00 – 24:00",
        "topic": "Streaming responses for better UX + Recap & Assignment"
      }
    ],
    "practicalDemo": "messages = [\n    {'role': 'system', 'content': 'You are a concise study coach.'},\n    {'role': 'user', 'content': 'What is RAG?'}\n]",
    "keyTakeaways": [
      "LLMs are stateless; your app sends the conversation history on each turn.",
      "Use sliding windows or summaries so long chats stay within context limits."
    ],
    "assignment": "Write a Python loop that appends user and assistant messages and trims history to the last 10 turns.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 14: 'Building AI chatbots and AI assistants'?",
        "options": [
          "Hardware GPU soldering",
          "Building AI chatbots and AI assistants",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Building AI chatbots and AI assistants'?",
        "options": [
          "LLMs are stateless; your app sends the conversation history on each turn.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 14 important when building Generative AI apps?",
        "options": [
          "Use sliding windows or summaries so long chats stay within context limits.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-15",
    "number": 15,
    "moduleName": "MODULE 5: Advanced Generative AI",
    "title": "15. AI Agents and Multi-Agent Systems",
    "duration": "28:00",
    "videoUrl": "assets/videos/lesson-15.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand the difference between a fixed chain and an autonomous AI Agent",
      "Learn the ReAct loop: Thought -> Action -> Observation",
      "Design multi-agent workflows (Planner, Researcher, Reviewer)"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 07:00",
        "topic": "Chains vs. Agents (static vs. dynamic control flow)"
      },
      {
        "time": "07:00 – 14:00",
        "topic": "The ReAct reasoning & acting cycle"
      },
      {
        "time": "14:00 – 21:00",
        "topic": "Multi-agent collaboration & specialization"
      },
      {
        "time": "21:00 – 28:00",
        "topic": "Guardrails, max iterations, and human-in-the-loop + Recap & Assignment"
      }
    ],
    "practicalDemo": "for step in range(max_steps):\n    action = agent.decide(observation)\n    if action.is_final: break\n    observation = run_tool(action)",
    "keyTakeaways": [
      "Agents use an LLM as a reasoning engine to choose actions dynamically.",
      "Always set max-step limits and guardrails on autonomous loops."
    ],
    "assignment": "Design a 3-agent team (Researcher, Writer, Fact-Checker) for generating weekly tech briefings.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 15: 'AI Agents and Multi-Agent Systems'?",
        "options": [
          "Hardware GPU soldering",
          "AI Agents and Multi-Agent Systems",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'AI Agents and Multi-Agent Systems'?",
        "options": [
          "Agents use an LLM as a reasoning engine to choose actions dynamically.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 15 important when building Generative AI apps?",
        "options": [
          "Always set max-step limits and guardrails on autonomous loops.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-16",
    "number": 16,
    "moduleName": "MODULE 5: Advanced Generative AI",
    "title": "16. Function Calling and Tool Integration",
    "duration": "25:00",
    "videoUrl": "assets/videos/lesson-16.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand how LLMs safely trigger external Python functions and APIs",
      "Define JSON tool schemas (name, description, parameters)",
      "Execute tool calls and return results back to the model"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Why LLMs shouldn't guess live data (weather, DB, prices)"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Declaring tool schemas"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Model emits structured tool_call -> App executes -> App returns result"
      },
      {
        "time": "18:00 – 25:00",
        "topic": "Error handling & permissions + Recap & Assignment"
      }
    ],
    "practicalDemo": "tool_schema = {\n    'name': 'get_order_status',\n    'parameters': {'type': 'object', 'properties': {'order_id': {'type': 'string'}}}\n}",
    "keyTakeaways": [
      "The model does not execute code directly; it outputs a structured request for your app to run.",
      "Clear parameter descriptions dramatically improve tool-calling accuracy."
    ],
    "assignment": "Write a JSON schema for a `search_courses(topic, level)` tool.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 16: 'Function Calling and Tool Integration'?",
        "options": [
          "Hardware GPU soldering",
          "Function Calling and Tool Integration",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Function Calling and Tool Integration'?",
        "options": [
          "The model does not execute code directly; it outputs a structured request for your app to run.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 16 important when building Generative AI apps?",
        "options": [
          "Clear parameter descriptions dramatically improve tool-calling accuracy.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-17",
    "number": 17,
    "moduleName": "MODULE 5: Advanced Generative AI",
    "title": "17. Fine-tuning and Custom AI Models",
    "duration": "26:00",
    "videoUrl": "assets/videos/lesson-17.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Know when to use Prompting vs. RAG vs. Fine-Tuning",
      "Understand LoRA / PEFT for efficient fine-tuning",
      "Prepare high-quality training and validation datasets"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Prompting vs. RAG vs. Fine-Tuning decision matrix"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "How LoRA adapts a small set of weights cheaply"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Formatting JSONL training datasets"
      },
      {
        "time": "18:00 – 26:00",
        "topic": "Evaluating against overfitting + Recap & Assignment"
      }
    ],
    "practicalDemo": "sample = {'messages': [{'role': 'user', 'content': 'Classify: ...'}, {'role': 'assistant', 'content': 'URGENT'}]}\n# Saved as JSONL for fine-tuning",
    "keyTakeaways": [
      "Use RAG for new knowledge; use Fine-Tuning for consistent style, tone, or specialized tasks.",
      "Always hold out a validation set to measure real improvement."
    ],
    "assignment": "Decide whether a legal Q&A bot needs RAG, Fine-Tuning, or both—and explain why.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 17: 'Fine-tuning and Custom AI Models'?",
        "options": [
          "Hardware GPU soldering",
          "Fine-tuning and Custom AI Models",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Fine-tuning and Custom AI Models'?",
        "options": [
          "Use RAG for new knowledge; use Fine-Tuning for consistent style, tone, or specialized tasks.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 17 important when building Generative AI apps?",
        "options": [
          "Always hold out a validation set to measure real improvement.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-18",
    "number": 18,
    "moduleName": "MODULE 5: Advanced Generative AI",
    "title": "18. Multimodal AI: Text, Image, Audio and Video Generation",
    "duration": "25:00",
    "videoUrl": "assets/videos/lesson-18.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand native multimodal models vs. stitched pipelines",
      "Explore image generation (diffusion), speech-to-text (Whisper), and TTS",
      "Combine modalities in real-world apps"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Text + Vision inputs (analyzing charts, screenshots, PDFs)"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Diffusion models for image & video generation"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Audio pipelines: Whisper ASR and neural TTS"
      },
      {
        "time": "18:00 – 25:00",
        "topic": "Building multimodal user experiences + Recap & Assignment"
      }
    ],
    "practicalDemo": "# Multimodal flow:\n# Audio -> Whisper (STT) -> LLM + Vision -> TTS Audio Reply",
    "keyTakeaways": [
      "Multimodal models reason across text, images, audio, and video together.",
      "Combining Whisper, vision LLMs, and TTS enables natural voice-and-sight assistants."
    ],
    "assignment": "Sketch a multimodal study app where a student uploads a photo of a math problem and hears a spoken explanation.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 18: 'Multimodal AI'?",
        "options": [
          "Hardware GPU soldering",
          "Multimodal AI: Text, Image, Audio and Video Generation",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Multimodal AI'?",
        "options": [
          "Multimodal models reason across text, images, audio, and video together.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 18 important when building Generative AI apps?",
        "options": [
          "Combining Whisper, vision LLMs, and TTS enables natural voice-and-sight assistants.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-19",
    "number": 19,
    "moduleName": "MODULE 5: Advanced Generative AI",
    "title": "19. AI Safety, Hallucinations, Evaluation and Responsible AI",
    "duration": "24:00",
    "videoUrl": "assets/videos/lesson-19.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Identify common risks: hallucinations, prompt injection, and data leakage",
      "Build automated evaluations (LLM-as-a-judge, golden datasets)",
      "Apply guardrails, PII redaction, and human oversight"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Why hallucinations happen and how to mitigate them"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Prompt injection & jailbreak defense"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Automated evals: accuracy, groundedness, latency"
      },
      {
        "time": "18:00 – 24:00",
        "topic": "Responsible AI principles & transparency + Recap & Assignment"
      }
    ],
    "practicalDemo": "def verify_grounded(answer, sources):\n    # Check that claims in answer are supported by retrieved sources\n    return all(src in sources for src in answer.citations)",
    "keyTakeaways": [
      "Never trust unverified LLM output in high-stakes workflows.",
      "Automated evaluation suites catch regressions whenever you change prompts or models."
    ],
    "assignment": "Write 3 test cases for an evaluation suite that checks a RAG bot for hallucinations and prompt injection.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 19: 'AI Safety, Hallucinations, Evaluation and Responsible AI'?",
        "options": [
          "Hardware GPU soldering",
          "AI Safety, Hallucinations, Evaluation and Responsible AI",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'AI Safety, Hallucinations, Evaluation and Responsible AI'?",
        "options": [
          "Never trust unverified LLM output in high-stakes workflows.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 19 important when building Generative AI apps?",
        "options": [
          "Automated evaluation suites catch regressions whenever you change prompts or models.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-20",
    "number": 20,
    "moduleName": "MODULE 6: Real-World Projects",
    "title": "20. Build a Generative AI chatbot",
    "duration": "26:00",
    "videoUrl": "assets/videos/lesson-20.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Architect a full-stack AI chatbot with backend API + clean web UI",
      "Implement conversation history, system persona, and error states",
      "Test multi-turn context retention"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Project setup & folder structure"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Backend chat endpoint with Flask/FastAPI"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Frontend chat UI with fetch() and loading indicators"
      },
      {
        "time": "18:00 – 26:00",
        "topic": "Testing & edge-case polish + Recap & Assignment"
      }
    ],
    "practicalDemo": "@app.post('/chat')\ndef chat():\n    history = request.json['messages']\n    return {'reply': call_llm(history)}",
    "keyTakeaways": [
      "Keep API keys on the server and validate incoming message arrays.",
      "Streaming or clear loading states make chatbots feel responsive."
    ],
    "assignment": "Extend the chatbot with a 'Clear Conversation' button and a selectable tutor persona.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 20: 'Build a Generative AI chatbot'?",
        "options": [
          "Hardware GPU soldering",
          "Build a Generative AI chatbot",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Build a Generative AI chatbot'?",
        "options": [
          "Keep API keys on the server and validate incoming message arrays.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 20 important when building Generative AI apps?",
        "options": [
          "Streaming or clear loading states make chatbots feel responsive.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-21",
    "number": 21,
    "moduleName": "MODULE 6: Real-World Projects",
    "title": "21. Build a document-based AI assistant using RAG",
    "duration": "28:00",
    "videoUrl": "assets/videos/lesson-21.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Build an end-to-end document Q&A assistant over PDF/text files",
      "Chunk documents, generate embeddings, and index them in a vector store",
      "Return grounded answers with source citations"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 07:00",
        "topic": "Document ingestion & chunking pipeline"
      },
      {
        "time": "07:00 – 14:00",
        "topic": "Indexing embeddings into a vector store"
      },
      {
        "time": "14:00 – 21:00",
        "topic": "Querying Top-K chunks and building the grounded prompt"
      },
      {
        "time": "21:00 – 28:00",
        "topic": "Displaying answers + cited snippets in the UI + Recap & Assignment"
      }
    ],
    "practicalDemo": "chunks = split_text(doc_text, size=500, overlap=80)\ntop_k = vector_store.search(query, k=3)\nanswer = llm_answer(query, top_k)",
    "keyTakeaways": [
      "Chunk overlap prevents losing sentences split across boundaries.",
      "Instructing the LLM to say 'I don't know' when context is missing prevents hallucinations."
    ],
    "assignment": "Test your RAG assistant with a question NOT in the document and verify it refuses to guess.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 21: 'Build a document-based AI assistant using RAG'?",
        "options": [
          "Hardware GPU soldering",
          "Build a document-based AI assistant using RAG",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Build a document-based AI assistant using RAG'?",
        "options": [
          "Chunk overlap prevents losing sentences split across boundaries.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 21 important when building Generative AI apps?",
        "options": [
          "Instructing the LLM to say 'I don't know' when context is missing prevents hallucinations.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-22",
    "number": 22,
    "moduleName": "MODULE 6: Real-World Projects",
    "title": "22. Build an AI-powered personal assistant",
    "duration": "26:00",
    "videoUrl": "assets/videos/lesson-22.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Combine chat memory, task/calendar tools, and structured outputs",
      "Route user requests to the right action (summarize, remind, draft)",
      "Add voice or quick-action shortcuts"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Designing assistant capabilities & tool schemas"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Routing natural language into structured actions"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Persisting user tasks and preferences"
      },
      {
        "time": "18:00 – 26:00",
        "topic": "End-to-end walkthrough + Recap & Assignment"
      }
    ],
    "practicalDemo": "actions = {'create_task': create_task_fn, 'summarize_notes': summarize_fn}\n# Execute tool chosen by the model",
    "keyTakeaways": [
      "Combining structured JSON outputs with local storage/databases turns chat into real productivity.",
      "Always confirm destructive actions before executing them."
    ],
    "assignment": "Add a 'Daily Digest' command that summarizes all pending tasks in 3 bullet points.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 22: 'Build an AI-powered personal assistant'?",
        "options": [
          "Hardware GPU soldering",
          "Build an AI-powered personal assistant",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Build an AI-powered personal assistant'?",
        "options": [
          "Combining structured JSON outputs with local storage/databases turns chat into real productivity.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 22 important when building Generative AI apps?",
        "options": [
          "Always confirm destructive actions before executing them.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-23",
    "number": 23,
    "moduleName": "MODULE 6: Real-World Projects",
    "title": "23. Build an AI agent that performs automated tasks",
    "duration": "27:00",
    "videoUrl": "assets/videos/lesson-23.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Build a goal-driven agent using a ReAct loop and multiple tools",
      "Add logging, step limits, and failure recovery",
      "Verify final output quality before finishing"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Defining the agent's goal and toolset"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Implementing the Thought-Action-Observation loop"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Observability: logging every tool call"
      },
      {
        "time": "18:00 – 27:00",
        "topic": "Safety caps and testing + Recap & Assignment"
      }
    ],
    "practicalDemo": "MAX_STEPS = 6\n# Agent plans -> calls search/file tools -> verifies result -> returns final report",
    "keyTakeaways": [
      "Observability (logging each step) is essential for debugging agents.",
      "Step caps and tool input validation prevent runaway loops."
    ],
    "assignment": "Run your agent on a 2-step research task and inspect the step-by-step execution log.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 23: 'Build an AI agent that performs automated tasks'?",
        "options": [
          "Hardware GPU soldering",
          "Build an AI agent that performs automated tasks",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Build an AI agent that performs automated tasks'?",
        "options": [
          "Observability (logging each step) is essential for debugging agents.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 23 important when building Generative AI apps?",
        "options": [
          "Step caps and tool input validation prevent runaway loops.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "genai-24",
    "number": 24,
    "moduleName": "MODULE 6: Real-World Projects",
    "title": "24. Final project: Build and deploy a complete Generative AI application",
    "duration": "30:00",
    "videoUrl": "assets/videos/lesson-24.webm",
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Integrate frontend, backend, RAG/tools, safety checks, and evals into one app",
      "Configure environment variables and production error handling",
      "Deploy and verify your live Generative AI application"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 07:00",
        "topic": "Final architecture review (UI + API + RAG/Agent + Evals)"
      },
      {
        "time": "07:00 – 14:00",
        "topic": "Security checklist: secrets, rate limits, input validation"
      },
      {
        "time": "14:00 – 21:00",
        "topic": "Deployment workflow & health checks"
      },
      {
        "time": "21:00 – 30:00",
        "topic": "Course wrap-up and next steps + Recap & Assignment"
      }
    ],
    "practicalDemo": "# Production Checklist:\n# [x] Env secrets  [x] Input validation  [x] RAG/Tool guardrails  [x] Eval suite passing",
    "keyTakeaways": [
      "A production GenAI app combines model orchestration, grounding, safety, and automated evaluation.",
      "You now have the complete skill set to design, build, test, and deploy AI applications."
    ],
    "assignment": "Deploy your capstone app, run 5 evaluation prompts, and document its architecture in a README.",
    "questions": [
      {
        "q": "What is the primary focus of Lesson 24: 'Final project'?",
        "options": [
          "Hardware GPU soldering",
          "Final project: Build and deploy a complete Generative AI application",
          "Legacy BIOS configuration",
          "Manual HTML table styling"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Final project'?",
        "options": [
          "A production GenAI app combines model orchestration, grounding, safety, and automated evaluation.",
          "Deleting all training data",
          "Hardcoding secrets in HTML",
          "Disabling user validation"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 24 important when building Generative AI apps?",
        "options": [
          "You now have the complete skill set to design, build, test, and deploy AI applications.",
          "It removes the need for a computer",
          "It replaces HTTP with FTP",
          "It disables UTF-8 text"
        ],
        "answer": 0
      },
      {
        "q": "What is the recommended way to store API keys and secrets in a Generative AI project?",
        "options": [
          "Directly inside client-side JavaScript",
          "In environment variables (.env) on the backend server",
          "Inside public CSS comments",
          "In the URL query string"
        ],
        "answer": 1
      },
      {
        "q": "Why should production AI applications validate and structure model outputs?",
        "options": [
          "To ensure downstream code can reliably parse and display results",
          "To slow down the server intentionally",
          "To increase token billing",
          "To avoid using functions"
        ],
        "answer": 0
      },
      {
        "q": "In the practical demonstration for this lesson, what role does Python/JS code play?",
        "options": [
          "It replaces the internet entirely",
          "It orchestrates inputs, model calls, and outputs cleanly",
          "It compiles 3D video games",
          "It formats printer drivers"
        ],
        "answer": 1
      },
      {
        "q": "What happens if you skip foundational concepts before building advanced AI agents?",
        "options": [
          "Systems become fragile, harder to debug, and prone to hallucinations",
          "Models automatically become 10x cheaper",
          "No testing is ever needed",
          "API keys are no longer required"
        ],
        "answer": 0
      },
      {
        "q": "Which practice helps verify that your AI feature works reliably after changes?",
        "options": [
          "Running structured evaluation test cases on edge inputs",
          "Guessing without testing",
          "Removing all error handling",
          "Ignoring user feedback"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next video?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to the final project",
          "Re-watch the video completely before retaking the quiz",
          "Delete the course",
          "Change the URL manually"
        ],
        "answer": 1
      }
    ]
  }
];
