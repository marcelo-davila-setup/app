import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, BookOpen, CheckCircle, XCircle, Award, BarChart3, Heart, Brain, Target, Users, Sparkles, Star, Lock, Play } from 'lucide-react';

const App = () => {
  const [currentModule, setCurrentModule] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [moduleProgress, setModuleProgress] = useState({});
  const [showDashboard, setShowDashboard] = useState(true);

  // Dados dos módulos baseados no PDF
  const modules = [
    {
      id: 1,
      title: "Depressão & Tristeza",
      subtitle: "Rompendo o Silêncio da Alma",
      icon: Heart,
      color: "from-purple-500 to-pink-500",
      questions: [
        {
          question: "Qual é o primeiro passo para reconhecer a depressão?",
          options: [
            "Ignorar os sentimentos negativos",
            "Reconhecer e validar suas emoções sem julgamento",
            "Comparar-se com outras pessoas",
            "Buscar distrações constantes"
          ],
          correct: 1,
          explanation: "O autoconhecimento e a validação emocional são fundamentais para iniciar o processo de cura."
        },
        {
          question: "Como a tristeza não processada pode afetar nossa vida?",
          options: [
            "Não tem impacto significativo",
            "Apenas afeta o humor temporariamente",
            "Pode criar padrões limitantes e afetar relacionamentos",
            "Sempre se resolve sozinha com o tempo"
          ],
          correct: 2,
          explanation: "Emoções não processadas tendem a se manifestar em padrões comportamentais que limitam nosso crescimento."
        },
        {
          question: "Qual é a diferença entre tristeza saudável e depressão?",
          options: [
            "Não há diferença",
            "A tristeza é uma emoção natural e temporária, a depressão é um estado prolongado que afeta o funcionamento",
            "A depressão é sempre mais intensa",
            "A tristeza só acontece por motivos específicos"
          ],
          correct: 1,
          explanation: "A tristeza é uma resposta emocional natural, enquanto a depressão envolve sintomas persistentes que impactam a qualidade de vida."
        }
      ]
    },
    {
      id: 2,
      title: "Ansiedade & Pânico",
      subtitle: "Domando o Furacão Interior",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
      questions: [
        {
          question: "O que caracteriza um ataque de pânico?",
          options: [
            "Apenas pensamentos negativos",
            "Sintomas físicos intensos e súbitos acompanhados de medo extremo",
            "Preocupação constante com o futuro",
            "Evitar certas situações sociais"
          ],
          correct: 1,
          explanation: "Ataques de pânico envolvem sintomas físicos intensos como palpitações, sudorese e sensação de morte iminente."
        },
        {
          question: "Qual técnica é mais eficaz para gerenciar ansiedade no momento?",
          options: [
            "Respiração diafragmática profunda",
            "Pensar positivo",
            "Ignorar os sintomas",
            "Beber café para se acalmar"
          ],
          correct: 0,
          explanation: "A respiração controlada ativa o sistema nervoso parassimpático, promovendo relaxamento natural."
        },
        {
          question: "Como a ansiedade pode estar relacionada ao passado?",
          options: [
            "Não há relação com experiências passadas",
            "Pode ser uma resposta condicionada a traumas ou situações de estresse",
            "Sempre é genética",
            "Só está relacionada ao presente"
          ],
          correct: 1,
          explanation: "Muitas vezes a ansiedade é uma resposta aprendida baseada em experiências passadas de perigo ou estresse."
        }
      ]
    },
    {
      id: 3,
      title: "Autoestima & Amor Próprio",
      subtitle: "O Espelho da Alma",
      icon: Star,
      color: "from-yellow-500 to-orange-500",
      questions: [
        {
          question: "O que é autoestima saudável?",
          options: [
            "Achar-se superior aos outros",
            "Reconhecer seu valor intrínseco independente de conquistas externas",
            "Nunca se criticar",
            "Sempre estar feliz consigo mesmo"
          ],
          correct: 1,
          explanation: "Autoestima saudável é baseada no reconhecimento do valor inerente como ser humano, não em comparações ou conquistas."
        },
        {
          question: "Como desenvolver amor próprio genuíno?",
          options: [
            "Através da prática de autocompaixão e autocuidado",
            "Ignorando aspectos negativos de si mesmo",
            "Competindo com outros",
            "Buscando aprovação externa constante"
          ],
          correct: 0,
          explanation: "O amor próprio se desenvolve através da aceitação, compaixão e cuidado consigo mesmo, especialmente nos momentos difíceis."
        }
      ]
    },
    {
      id: 4,
      title: "Relacionamentos & Vínculos",
      subtitle: "Dançando Entre Corações",
      icon: Users,
      color: "from-green-500 to-emerald-500",
      questions: [
        {
          question: "O que caracteriza um relacionamento saudável?",
          options: [
            "Ausência total de conflitos",
            "Comunicação clara, respeito mútuo e espaço para crescimento individual",
            "Dependência emocional total",
            "Sempre concordar um com o outro"
          ],
          correct: 1,
          explanation: "Relacionamentos saudáveis permitem que ambas as pessoas sejam autênticas enquanto constroem algo juntas."
        },
        {
          question: "Como padrões familiares afetam relacionamentos atuais?",
          options: [
            "Não há influência",
            "Tendemos a reproduzir dinâmicas aprendidas na infância",
            "Apenas afeta relacionamentos românticos",
            "Só influencia aspectos positivos"
          ],
          correct: 1,
          explanation: "Padrões relacionais aprendidos na família de origem frequentemente se repetem até serem conscientemente modificados."
        }
      ]
    },
    {
      id: 5,
      title: "Propósito & Direção",
      subtitle: "Encontrando Sua Estrela Guia",
      icon: Target,
      color: "from-indigo-500 to-purple-500",
      questions: [
        {
          question: "Como descobrir seu propósito de vida?",
          options: [
            "Seguir o que a sociedade espera",
            "Conectar-se com valores pessoais e paixões autênticas",
            "Escolher a profissão mais lucrativa",
            "Copiar o caminho de pessoas bem-sucedidas"
          ],
          correct: 1,
          explanation: "O propósito emerge quando alinhamos nossas ações com nossos valores mais profundos e talentos naturais."
        },
        {
          question: "O que fazer quando se sente perdido na vida?",
          options: [
            "Tomar decisões rápidas para sair da zona de conforto",
            "Fazer uma pausa para reflexão e autoconhecimento",
            "Seguir conselhos de qualquer pessoa",
            "Esperar que a clareza venha sozinha"
          ],
          correct: 1,
          explanation: "Momentos de confusão são oportunidades para reconectar-se consigo mesmo e reavaliar prioridades."
        }
      ]
    }
  ];

  const currentModuleData = modules[currentModule];
  const totalQuestions = currentModuleData?.questions.length || 0;
  const moduleKey = `module_${currentModule}`;

  useEffect(() => {
    // Inicializar progresso dos módulos
    const initialProgress = {};
    modules.forEach((_, index) => {
      initialProgress[`module_${index}`] = {
        completed: false,
        score: 0,
        totalQuestions: modules[index].questions.length
      };
    });
    setModuleProgress(initialProgress);
  }, []);

  const handleAnswer = (answerIndex) => {
    const questionKey = `${currentModule}_${currentQuestion}`;
    setUserAnswers({
      ...userAnswers,
      [questionKey]: answerIndex
    });
    setShowResult(true);
  };

  const nextQuestion = () => {
    setShowResult(false);
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Finalizar módulo
      finishModule();
    }
  };

  const finishModule = () => {
    const correctAnswers = currentModuleData.questions.filter((q, index) => {
      const questionKey = `${currentModule}_${index}`;
      return userAnswers[questionKey] === q.correct;
    }).length;

    const score = Math.round((correctAnswers / totalQuestions) * 100);
    
    setModuleProgress({
      ...moduleProgress,
      [moduleKey]: {
        completed: true,
        score: score,
        totalQuestions: totalQuestions
      }
    });

    setShowDashboard(true);
    setCurrentQuestion(0);
  };

  const startModule = (moduleIndex) => {
    setCurrentModule(moduleIndex);
    setCurrentQuestion(0);
    setShowResult(false);
    setShowDashboard(false);
  };

  const currentQuestionData = currentModuleData?.questions[currentQuestion];
  const questionKey = `${currentModule}_${currentQuestion}`;
  const userAnswer = userAnswers[questionKey];

  const getDashboardStats = () => {
    const completed = Object.values(moduleProgress).filter(p => p.completed).length;
    const totalScore = Object.values(moduleProgress).reduce((sum, p) => sum + (p.score || 0), 0);
    const averageScore = completed > 0 ? Math.round(totalScore / completed) : 0;
    
    return { completed, total: modules.length, averageScore };
  };

  const stats = getDashboardStats();

  if (showDashboard) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Jornada de Transformação Interior</h1>
                <p className="text-purple-200">Por Adriana Machado</p>
              </div>
              <div className="flex items-center space-x-4 text-white">
                <div className="text-center">
                  <div className="text-2xl font-bold">{stats.completed}</div>
                  <div className="text-sm text-purple-200">Módulos Concluídos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{stats.averageScore}%</div>
                  <div className="text-sm text-purple-200">Média Geral</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Progress Overview */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 mb-8 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              <BarChart3 className="mr-2" />
              Seu Progresso
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg p-4 text-white">
                <div className="text-2xl font-bold">{stats.completed}/{stats.total}</div>
                <div className="text-sm opacity-90">Módulos Completados</div>
              </div>
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-4 text-white">
                <div className="text-2xl font-bold">{stats.averageScore}%</div>
                <div className="text-sm opacity-90">Pontuação Média</div>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-4 text-white">
                <div className="text-2xl font-bold">{Math.round((stats.completed / stats.total) * 100)}%</div>
                <div className="text-sm opacity-90">Jornada Completa</div>
              </div>
            </div>
          </div>

          {/* Modules Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => {
              const IconComponent = module.icon;
              const progress = moduleProgress[`module_${index}`];
              const isCompleted = progress?.completed || false;
              
              return (
                <div
                  key={module.id}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                  onClick={() => startModule(index)}
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${module.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="text-white" size={24} />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-2">{module.title}</h3>
                  <p className="text-purple-200 text-sm mb-4">{module.subtitle}</p>
                  
                  {isCompleted ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-green-400">
                        <CheckCircle size={16} className="mr-1" />
                        <span className="text-sm">Concluído</span>
                      </div>
                      <div className="text-white font-semibold">
                        {progress.score}%
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center text-purple-300">
                      <Play size={16} className="mr-1" />
                      <span className="text-sm">Iniciar Módulo</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Achievement Section */}
          {stats.completed > 0 && (
            <div className="mt-8 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-md rounded-xl p-6 border border-yellow-500/30">
              <div className="flex items-center text-yellow-300 mb-4">
                <Award className="mr-2" size={24} />
                <h2 className="text-xl font-semibold">Conquistas</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {stats.completed >= 1 && (
                  <div className="flex items-center text-white">
                    <Sparkles className="mr-2 text-yellow-400" size={16} />
                    <span>Primeiro Passo da Jornada</span>
                  </div>
                )}
                {stats.averageScore >= 80 && (
                  <div className="flex items-center text-white">
                    <Star className="mr-2 text-yellow-400" size={16} />
                    <span>Excelência no Aprendizado</span>
                  </div>
                )}
                {stats.completed >= 3 && (
                  <div className="flex items-center text-white">
                    <Target className="mr-2 text-yellow-400" size={16} />
                    <span>Comprometimento Demonstrado</span>
                  </div>
                )}
                {stats.completed === stats.total && (
                  <div className="flex items-center text-white">
                    <Award className="mr-2 text-yellow-400" size={16} />
                    <span>Jornada Completa - Transformação Alcançada</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowDashboard(true)}
              className="flex items-center text-purple-200 hover:text-white transition-colors"
            >
              <ChevronLeft size={20} className="mr-1" />
              Voltar ao Dashboard
            </button>
            <div className="text-center">
              <h1 className="text-xl font-semibold text-white">{currentModuleData.title}</h1>
              <p className="text-purple-200 text-sm">{currentModuleData.subtitle}</p>
            </div>
            <div className="text-right">
              <div className="text-white font-semibold">
                {currentQuestion + 1} / {totalQuestions}
              </div>
              <div className="text-purple-200 text-sm">Questões</div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="h-1 bg-white/20 relative">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${currentModuleData.color} flex items-center justify-center mr-3`}>
                <BookOpen className="text-white" size={20} />
              </div>
              <div className="text-sm text-purple-200">
                Questão {currentQuestion + 1} de {totalQuestions}
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-white mb-6">
              {currentQuestionData.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {currentQuestionData.options.map((option, index) => {
              const isSelected = userAnswer === index;
              const isCorrect = index === currentQuestionData.correct;
              const showFeedback = showResult;
              
              let buttonClass = "w-full p-4 text-left rounded-lg border transition-all ";
              
              if (showFeedback) {
                if (isSelected && isCorrect) {
                  buttonClass += "bg-green-500/20 border-green-500 text-green-300";
                } else if (isSelected && !isCorrect) {
                  buttonClass += "bg-red-500/20 border-red-500 text-red-300";
                } else if (isCorrect) {
                  buttonClass += "bg-green-500/20 border-green-500 text-green-300";
                } else {
                  buttonClass += "bg-white/5 border-white/20 text-gray-300";
                }
              } else {
                buttonClass += "bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-purple-400";
              }

              return (
                <button
                  key={index}
                  className={buttonClass}
                  onClick={() => !showResult && handleAnswer(index)}
                  disabled={showResult}
                >
                  <div className="flex items-center">
                    <div className="w-6 h-6 rounded-full border-2 border-current mr-3 flex items-center justify-center">
                      {showFeedback && isCorrect && (
                        <CheckCircle size={16} className="text-green-400" />
                      )}
                      {showFeedback && isSelected && !isCorrect && (
                        <XCircle size={16} className="text-red-400" />
                      )}
                      {!showFeedback && (
                        <span className="text-sm font-semibold">
                          {String.fromCharCode(65 + index)}
                        </span>
                      )}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showResult && (
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
              <h3 className="text-blue-300 font-semibold mb-2">Explicação:</h3>
              <p className="text-blue-100">{currentQuestionData.explanation}</p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <div className="text-purple-200 text-sm">
              Por Adriana Machado
            </div>
            
            {showResult && (
              <button
                onClick={nextQuestion}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all flex items-center"
              >
                {currentQuestion < totalQuestions - 1 ? (
                  <>
                    Próxima Questão
                    <ChevronRight size={20} className="ml-1" />
                  </>
                ) : (
                  <>
                    Finalizar Módulo
                    <CheckCircle size={20} className="ml-1" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;