import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";

const quizQuestions = [
  {
    question: "Which law guarantees freedom of religion in France?",
    options: [
      "The 1905 Law on the Separation of Church and State",
      "The Treaty of Versailles",
      "The Napoleonic Code",
      "The Declaration of the Rights of Man",
    ],
    correctIndex: 0,
  },
  {
    question: "What does laïcité primarily ensure?",
    options: [
      "State control over religious institutions",
      "Separation of religion from government affairs",
      "Mandatory religious education",
      "Single state religion",
    ],
    correctIndex: 1,
  },
  {
    question: "In French public schools, religious symbols are:",
    options: [
      "Encouraged for cultural expression",
      "Required for identification",
      "Generally prohibited for students",
      "Mandatory for teachers only",
    ],
    correctIndex: 2,
  },
];

export function FreedomSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerClick = (index: number) => {
    if (showResult) return;
    
    setSelectedAnswer(index);
    setShowResult(true);
    
    if (index === quizQuestions[currentQuestion].correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      console.log(`Quiz completed! Final score: ${score}/${quizQuestions.length}`);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
  };

  const isQuizComplete = currentQuestion === quizQuestions.length - 1 && showResult;

  return (
    <section id="freedom" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-card-foreground mb-8 text-center">
          Freedom & Equality
        </h2>

        <div className="mb-12 space-y-6">
          <p className="text-base md:text-lg text-card-foreground leading-relaxed">
            France's commitment to laïcité ensures that all citizens enjoy equal rights 
            regardless of their religious beliefs or lack thereof. The state maintains 
            neutrality in religious matters while protecting the freedom of individuals 
            to practice their faith privately.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover-elevate">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Religious Freedom</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Citizens can practice any religion or none, protected by constitutional rights.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">State Neutrality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Government institutions remain impartial and secular in all matters.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Equal Treatment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  All religious communities receive equal protection under the law.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl">
              Test Your Knowledge
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg md:text-xl font-medium" data-testid="text-quiz-question">
              {quizQuestions[currentQuestion].question}
            </p>

            <div className="space-y-3">
              {quizQuestions[currentQuestion].options.map((option, index) => {
                const isCorrect = index === quizQuestions[currentQuestion].correctIndex;
                const isSelected = index === selectedAnswer;
                
                return (
                  <Button
                    key={index}
                    variant={
                      showResult
                        ? isCorrect
                          ? "default"
                          : isSelected
                          ? "destructive"
                          : "outline"
                        : "outline"
                    }
                    className={`w-full justify-start text-left h-auto py-4 px-4 hover-elevate ${
                      !showResult ? "active-elevate-2" : ""
                    }`}
                    onClick={() => handleAnswerClick(index)}
                    disabled={showResult}
                    data-testid={`button-quiz-option-${index}`}
                  >
                    <span className="flex items-center gap-3 w-full">
                      <span className="flex-1">{option}</span>
                      {showResult && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                      )}
                      {showResult && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 flex-shrink-0" />
                      )}
                    </span>
                  </Button>
                );
              })}
            </div>

            {showResult && (
              <div className="pt-4 space-y-3">
                <p className="text-sm text-muted-foreground">
                  Score: {score} / {quizQuestions.length}
                </p>
                {!isQuizComplete ? (
                  <Button
                    onClick={handleNext}
                    className="w-full"
                    data-testid="button-quiz-next"
                  >
                    Next Question
                  </Button>
                ) : (
                  <div className="space-y-3">
                    <p className="text-center text-lg font-medium">
                      Quiz Complete! You scored {score} out of {quizQuestions.length}
                    </p>
                    <Button
                      onClick={handleReset}
                      className="w-full"
                      data-testid="button-quiz-reset"
                    >
                      Restart Quiz
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
