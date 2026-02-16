import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const LANG_CONFIG = {
  en: { tts: "en-US", stt: "en-US", label: "English" },
  ta: { tts: "ta-IN", stt: "ta-IN", label: "தமிழ்" },
  hi: { tts: "hi-IN", stt: "hi-IN", label: "हिन्दी" },
};

const SUBJECTS = {
  maths: {
    name: { en: "Mathematics", ta: "கணிதம்", hi: "गणित" },
    lesson: {
      en:
        "Mathematics studies numbers, patterns and shapes. It teaches counting and calculation. " +
        "Students learn addition, subtraction, multiplication and division. Geometry explains shapes and space. " +
        "Algebra uses symbols to solve problems and find unknown values. Maths helps make decisions and plan. " +
        "It is used in shopping, time, money and building. Maths develops logic and careful thinking. " +
        "Practice improves speed and accuracy. Mathematics is a foundation for many careers.",
      ta: "கணிதம் என்பது எண்கள் மற்றும் வடிவங்களின் ஆய்வு. இது கணக்குப்பாடு மற்றும் பிரச்சனைகள் தீர்ப்பை கற்பிக்கிறது. ",
      hi: "गणित संख्याओं, पैटर्न और आकृतियों का अध्ययन है। यह जोड़, घटाना, गुणा और भाग सिखाता है।",
    },
    quiz: [
      {
        q: {
          en: "What is 2 + 2?",
          ta: "2 + 2 எவ்வளவு?",
          hi: "2 + 2 कितना होता है?",
        },
        opts: ["4", "3"],
        ans: "4",
      },
      {
        q: {
          en: "Which shape has 3 sides?",
          ta: "3 பக்கங்கள் கொண்ட வடிவம்?",
          hi: "किस आकृति में 3 भुजाएँ होती हैं?",
        },
        opts: ["Triangle", "Square"],
        ans: "triangle",
      },
      {
        q: {
          en: "Numbers used for counting are called?",
          ta: "எண்ணிக்கைக்கு பயன்படுத்தப்படும் எண்கள்?",
          hi: "गिनती के लिए कौन सी संख्याएँ होती हैं?",
        },
        opts: ["Natural numbers", "Odd numbers"],
        ans: "natural",
      },
    ],
  },

  science: {
    name: { en: "Science", ta: "அறிவியல்", hi: "विज्ञान" },
    lesson: {
      en:
        "Science helps us understand the world. It studies plants, animals, air and water. " +
        "Science includes biology, chemistry and physics. Experiments help find answers. " +
        "We learn about energy, motion and matter. Science helps build medicine and tools. " +
        "Observation and curiosity are important skills in science. It improves problem solving. " +
        "Science explains many daily phenomena like weather. It supports technology and health.",
      ta: "அறிவியல் உலகத்தைப் புரிந்துகொள்ள உதவுகிறது. இது தாவரங்கள் மற்றும் விலங்குகளை பற்றி கற்றுக் கொடுக்கிறது.",
      hi: "विज्ञान हमें दुनिया को समझने में मदद करता है। यह पौधों, जानवरों और प्रकृति का अध्ययन करता है।",
    },
    quiz: [
      {
        q: {
          en: "Plants make food using?",
          ta: "தாவரங்கள் எந்தத்தைப் பயன்படுத்தி உணவு உருவாக்குகின்றன?",
          hi: "पौधे भोजन किससे बनाते हैं?",
        },
        opts: ["Sunlight", "Moonlight"],
        ans: "sunlight",
      },
      {
        q: {
          en: "Humans breathe which gas?",
          ta: "மனிதர்கள் எந்த வாயுவை சுவாசிக்கிறார்கள்?",
          hi: "मनुष्य कौन-सा गैस सांस लेते हैं?",
        },
        opts: ["Oxygen", "Carbon dioxide"],
        ans: "oxygen",
      },
      {
        q: {
          en: "Water freezes at what temperature?",
          ta: "தண்ணீர் எந்த வெப்பநிலைக்கு உறையிறது?",
          hi: "पानी किस तापमान पर जमता है?",
        },
        opts: ["0°C", "100°C"],
        ans: "0",
      },
    ],
  },

  computer: {
    name: {
      en: "Computer Science",
      ta: "கணினி அறிவியல்",
      hi: "कंप्यूटर विज्ञान",
    },
    lesson: {
      en:
        "Computer Science studies computers, coding and data. It teaches how software works. " +
        "Programming tells computers what to do. Data is stored and processed in systems. " +
        "Networks connect devices to share information. Security keeps systems safe from attacks. " +
        "Applications include websites, apps and games. AI makes machines perform smart tasks. " +
        "Learning coding builds problem solving and logic. Computer skills are widely used.",
      ta: "கணினி அறிவியல் கணினிகள் மற்றும் நிரலாக்கம் பற்றி கற்பிக்கிறது.",
      hi: "कंप्यूटर विज्ञान कंप्यूटर, प्रोग्रामिंग और डेटा का अध्ययन है।",
    },
    quiz: [
      {
        q: {
          en: "CPU is the?",
          ta: "CPU என்பது எது?",
          hi: "CPU क्या होता है?",
        },
        opts: ["Brain of the computer", "Monitor"],
        ans: "brain",
      },
      {
        q: {
          en: "Which stores data?",
          ta: "எது தரவை சேமிக்கிறது?",
          hi: "कौन सा डेटा स्टोर करता है?",
        },
        opts: ["Hard disk", "Keyboard"],
        ans: "hard",
      },
      {
        q: {
          en: "Which is an output device?",
          ta: "வெளியீட்டு சாதனம் எது?",
          hi: "कौन सा आउटपुट डिवाइस है?",
        },
        opts: ["Speaker", "Mouse"],
        ans: "speaker",
      },
    ],
  },

  history: {
    name: { en: "History", ta: "வரலாறு", hi: "इतिहास" },
    lesson: {
      en:
        "History studies past events and civilizations. It teaches how people lived long ago. " +
        "We learn about kings, inventions and important discoveries. History explains social change. " +
        "Monuments and artifacts give evidence of the past. History helps us learn from mistakes. " +
        "It builds cultural identity and respect. Understanding the past shapes our future. " +
        "History improves critical thinking and memory.",
      ta: "வரலாறு முந்தைய நிகழ்வுகளைப் பற்றி கற்றுக் கொடுக்கிறது.",
      hi: "इतिहास हमें पुराने समय के बारे में सिखाता है।",
    },
    quiz: [
      {
        q: {
          en: "History studies which events?",
          ta: "வரலாறு எந்த நிகழ்வுகளைப் படிக்கிறது?",
          hi: "इतिहास किस घटनाओं का अध्ययन करता है?",
        },
        opts: ["Past events", "Future events"],
        ans: "past",
      },
      {
        q: {
          en: "What gives evidence of past?",
          ta: "முந்தைய காலத்தின் சான்றுகள் என்ன?",
          hi: "अतीत के प्रमाण कौन देते हैं?",
        },
        opts: ["Monuments", "Television"],
        ans: "monuments",
      },
      {
        q: {
          en: "History helps build what?",
          ta: "வரலாறு எதை உருவாக்க உதவுகிறது?",
          hi: "इतिहास क्या बनाता है?",
        },
        opts: ["Cultural identity", "Weather"],
        ans: "cultural",
      },
    ],
  },

  geography: {
    name: { en: "Geography", ta: "புவியியல்", hi: "भूगोल" },
    lesson: {
      en:
        "Geography studies Earth, maps and environments. It teaches about landforms and climate. " +
        "We learn locations, countries and natural resources. Geography explains weather and ecosystems. " +
        "It helps understand natural disasters and safety. Geography guides planning and travel. " +
        "Studying maps builds navigation skills. Geography supports conservation of nature. " +
        "It connects humans with the environment.",
      ta: "புவியியல் பூமி மற்றும் சுற்றுச்சூழலைப் பற்றி கற்றுக் கொடுக்கிறது.",
      hi: "भूगोल पृथ्वी और वातावरण का अध्ययन है।",
    },
    quiz: [
      {
        q: {
          en: "What studies Earth and maps?",
          ta: "எது பூமி மற்றும் வரைபடங்களை படிக்கிறது?",
          hi: "कौन सी विषय पृथ्वी और मानचित्र का अध्ययन करता है?",
        },
        opts: ["Geography", "History"],
        ans: "geography",
      },
      {
        q: {
          en: "What shows direction?",
          ta: "திசையை எது காட்டுகிறது?",
          hi: "दिशा क्या दिखाती है?",
        },
        opts: ["Compass", "Album"],
        ans: "compass",
      },
      {
        q: {
          en: "What helps navigation?",
          ta: "ஏது வழிசெறுப்பை உதவுகிறது?",
          hi: "क्या नेविगेशन में मदद करता है?",
        },
        opts: ["Maps", "Paintings"],
        ans: "maps",
      },
    ],
  },
};

function useSpeechRecognition(lang) {
  const createRecognition = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    const r = new SR();
    r.lang = lang;
    r.interimResults = false;
    r.maxAlternatives = 1;
    return r;
  };
  return createRecognition;
}

export default function App() {
  const [language, setLanguage] = useState("en");
  const [phase, setPhase] = useState("menu");
  const [subjectKey, setSubjectKey] = useState(null);
  const [qIndex, setQIndex] = useState(0);

  // score
  const [score, setScore] = useState(0);

  const [statusText, setStatusText] = useState(
    "Voice-first: say a language (English / Tamil / Hindi)"
  );

  const recognitionFactory = useRef(
    useSpeechRecognition(LANG_CONFIG[language].stt)
  );
  useEffect(() => {
    recognitionFactory.current = useSpeechRecognition(
      LANG_CONFIG[language].stt
    );
  }, [language]);

  const speakPromise = (text, langTag = LANG_CONFIG[language].tts) =>
    new Promise((resolve) => {
      if (!window.speechSynthesis) {
        setStatusText(text);
        return resolve();
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = langTag;
      u.rate = 0.95;
      u.onend = () => resolve();
      window.speechSynthesis.speak(u);
    });

  const listenOnce = (callback, langTag = LANG_CONFIG[language].stt) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      speakPromise(
        language === "en"
          ? "Speech recognition not supported in this browser. Please use Chrome."
          : language === "ta"
          ? "இந்த உலாவியில் உரை அறிதல் ஆதரிக்கப்படவில்லை. Chrome பயன்படுத்தவும்."
          : "इस ब्राउज़र में भाषण मान्यता समर्थित नहीं है। कृपया Chrome का उपयोग करें।"
      );
      return;
    }
    const r = new SR();
    r.lang = langTag;
    r.interimResults = false;
    r.maxAlternatives = 1;

    r.onstart = () => {
      setStatusText("Listening...");
    };

    r.onerror = (e) => {
      setStatusText("Could not hear. Try again.");
      speakPromise(
        language === "en"
          ? "I didn't hear that. Please try again."
          : language === "ta"
          ? "கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்."
          : "सुन नहीं पाया। कृपया फिर से प्रयास करें।"
      );
    };

    r.onresult = (event) => {
      const text = event.results[0][0].transcript.toLowerCase();
      setStatusText("Heard: " + text);
      callback && callback(text);
    };

    try {
      r.start();
    } catch (err) {}
  };

  const runMenu = async () => {
    await speakPromise(
      language === "en"
        ? "Welcome to BlindEd. Say a language name or a subject to start."
        : language === "ta"
        ? "BlindEd-க்கு வரவேற்கிறோம். ஒரு மொழி அல்லது ஒரு பாடத்தை சொல்லவும்."
        : "BlindEd में आपका स्वागत है। एक भाषा या विषय बोलें।"
    );

    listenOnce((text) => {
      if (text.includes("english")) {
        setLanguage("en");
        speakPromise("Language changed to English");
        setTimeout(runMenu, 700);
        return;
      }
      if (text.includes("tamil") || text.includes("தமிழ்")) {
        setLanguage("ta");
        speakPromise("மொழி தமிழாக மாற்றப்பட்டது");
        setTimeout(runMenu, 700);
        return;
      }
      if (text.includes("hindi") || text.includes("हिन्दी")) {
        setLanguage("hi");
        speakPromise("भाषा हिंदी में बदल दी गई है");
        setTimeout(runMenu, 700);
        return;
      }

      const candidates = Object.keys(SUBJECTS);
      for (const key of candidates) {
        const names = SUBJECTS[key].name[language].toLowerCase();
        if (text.includes(names) || text.includes(key)) {
          setSubjectKey(key);
          setPhase("lesson");
          setQIndex(0);
          setScore(0);
          return;
        }
      }

      speakPromise(
        language === "en"
          ? "Say a subject like Maths or Science."
          : language === "ta"
          ? "கணிதம் அல்லது அறிவியல் போன்ற பாடத்தை சொல்லவும்."
          : "कृपया गणित या विज्ञान जैसा विषय कहें।"
      );
      setTimeout(runMenu, 700);
    });
  };

  const runLesson = async (key) => {
    setPhase("lesson");
    const lessonText =
      SUBJECTS[key].lesson[language] || SUBJECTS[key].lesson.en;

    await speakPromise(
      `${SUBJECTS[key].name[language] || SUBJECTS[key].name.en}.`
    );
    await speakPromise(lessonText);

    await speakPromise(
      language === "en"
        ? "Lesson completed. Say start quiz, repeat, or menu."
        : language === "ta"
        ? "பாடம் முடிந்தது. 'start quiz', 'repeat' அல்லது 'menu' சொல்லவும்."
        : "पाठ पूरा हुआ। 'start quiz', 'repeat' या 'menu' कहें।"
    );

    listenOnce((text) => {
      if (text.includes("start")) {
        setPhase("quiz");
        setQIndex(0);
      } else if (text.includes("repeat")) {
        runLesson(key);
      } else if (text.includes("menu")) {
        setPhase("menu");
        setTimeout(runMenu, 500);
      } else {
        speakPromise(
          language === "en"
            ? "Please say start quiz, repeat, or menu."
            : language === "ta"
            ? "தயவுசெய்து 'start quiz', 'repeat' அல்லது 'menu' சொல்லவும்."
            : "कृपया 'start quiz', 'repeat' या 'menu' कहें।"
        );
        setTimeout(() => runLesson(key), 700);
      }
    });
  };

  const runQuizQuestion = async () => {
    if (!subjectKey) return setPhase("menu");
    const quiz = SUBJECTS[subjectKey].quiz;

    if (qIndex >= quiz.length) {
      setPhase("done");
      return;
    }

    const item = quiz[qIndex];
    const Qtext = item.q[language] || item.q.en;

    await speakPromise(`Question ${qIndex + 1}. ${Qtext}`);
    await speakPromise(
      `Option one: ${item.opts[0]}. Option two: ${item.opts[1]}.`
    );

    listenOnce((text) => {
      const opt1 = item.opts[0].toLowerCase();
      const opt2 = item.opts[1].toLowerCase();
      const ans = item.ans.toLowerCase();

      const correct =
        text.includes(ans) ||
        text.includes(ans.slice(0, 3)) ||
        (text.includes("one") && ans.includes(opt1.slice(0, 3))) ||
        (text.includes("two") && ans.includes(opt2.slice(0, 3)));

      if (correct) {
        speakPromise(
          language === "en" ? "Correct." : language === "ta" ? "சரி." : "सही।"
        );

        setScore((prev) => prev + 10);
        setQIndex((i) => i + 1);
      } else {
        speakPromise(
          language === "en"
            ? "Incorrect. Try again."
            : language === "ta"
            ? "தவறு. மீண்டும் முயற்சிக்கவும்."
            : "गलत। फिर से प्रयास करें।"
        );
      }
    });
  };

  useEffect(() => {
    if (phase === "lesson" && subjectKey) runLesson(subjectKey);
    if (phase === "quiz") runQuizQuestion();

    if (phase === "done") {
      (async () => {
        await speakPromise(
          language === "en"
            ? `Quiz completed. Your score is ${score} marks. Say restart to return to menu.`
            : language === "ta"
            ? `வினாத்தாள் முடிந்தது. உங்கள் மதிப்பெண் ${score} ஆகும். 'restart' சொல்லவும்.`
            : `क्विज़ पूरा हुआ। आपका स्कोर ${score} है। मेन्यू पर लौटने के लिए 'restart' कहें।`
        );

        listenOnce((text) => {
          if (text.includes("restart") || text.includes("menu")) {
            setPhase("menu");
            setSubjectKey(null);
            setQIndex(0);
            setScore(0);
            setTimeout(runMenu, 500);
          } else {
            speakPromise(
              language === "en"
                ? "Say restart to go to menu."
                : language === "ta"
                ? "மெனுவிற்குத் திரும்ப 'restart' சொல்லவும்."
                : "मेन्यू पर जाने के लिए 'restart' कहें।"
            );
          }
        });
      })();
    }
  }, [phase, qIndex, subjectKey]);

  function setStatusTextAndSpeak(text) {
    setStatusText(text);
    speakPromise(text);
  }

  useEffect(() => {
    setStatusTextAndSpeak("Ready. Say a language or subject to begin.");
    setTimeout(runMenu, 600);
  }, [language]);

  return (
    <div className="app-root" role="application" aria-live="polite">
      <header className="app-header">
        <h1>BlindEd — Voice-First Learning</h1>
        <p className="lead">Speak to navigate. Chrome recommended</p>
      </header>

      <main className="app-main">
        <div className="panel">
          <div className="status">Status: {phase}</div>
          <div className="status">Language: {LANG_CONFIG[language].label}</div>
          <div className="status">
            Subject:{" "}
            {subjectKey
              ? SUBJECTS[subjectKey].name[language] ||
                SUBJECTS[subjectKey].name.en
              : "None"}
          </div>

          <div className="status">
            Question: {phase === "quiz" ? qIndex + 1 : "-"}
          </div>

          <div className="status">Score: {score}</div>
        </div>

        {/* ------------------ RESULT UI SCREEN ------------------ */}
        {phase === "done" && (
          <div className="result-box">
            <h2>Quiz Result</h2>
            <p>
              <strong>Subject:</strong>{" "}
              {SUBJECTS[subjectKey]?.name[language] ||
                SUBJECTS[subjectKey]?.name.en}
            </p>
            <p>
              <strong>Total Questions:</strong>{" "}
              {SUBJECTS[subjectKey]?.quiz.length}
            </p>
            <p>
              <strong>Correct Answers:</strong> {score / 10}
            </p>
            <p>
              <strong>Your Score:</strong> {score} marks
            </p>

            <button
              className="big"
              onClick={() => {
                setPhase("menu");
                setSubjectKey(null);
                setQIndex(0);
                setScore(0);
                runMenu();
              }}
            >
              Restart / Go to Menu
            </button>
          </div>
        )}
        {/* ------------------------------------------------------ */}

        <div className="controls">
          <div className="row">
            <button
              className="big"
              onClick={() => {
                setLanguage("en");
                speakPromise("Language changed to English");
              }}
            >
              English
            </button>
            <button
              className="big"
              onClick={() => {
                setLanguage("ta");
                speakPromise("மொழி தமிழாக மாற்றப்பட்டது");
              }}
            >
              தமிழ்
            </button>
            <button
              className="big"
              onClick={() => {
                setLanguage("hi");
                speakPromise("भाषा हिंदी में बदल दी गई है");
              }}
            >
              हिन्दी
            </button>
          </div>

          <div className="row">
            <button className="big" onClick={() => setPhase("menu")}>
              Go to Menu
            </button>
            <button
              className="big"
              onClick={() => {
                if (subjectKey) runLesson(subjectKey);
                else runMenu();
              }}
            >
              Read Lesson
            </button>
            <button
              className="big"
              onClick={() => {
                if (subjectKey) setPhase("quiz");
              }}
            >
              Start Quiz
            </button>
          </div>

          <div className="subject-list">
            {Object.keys(SUBJECTS).map((k) => {
              const label = SUBJECTS[k].name[language] || SUBJECTS[k].name.en;
              return (
                <button
                  key={k}
                  className="subject"
                  onClick={() => {
                    setSubjectKey(k);
                    setPhase("lesson");
                    setQIndex(0);
                    setScore(0);
                    speakPromise(`Selected ${label}`);
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="screen-reader">
          <p aria-live="polite">{statusText}</p>
        </div>
      </main>

      <footer className="app-footer">
        <small>Voice-first prototype — supports English, Tamil, Hindi.</small>
      </footer>
    </div>
  );
}
