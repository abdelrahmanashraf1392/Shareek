import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Col, Container, ProgressBar, Row } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { QUIZ_KEY, answerValues, quizQuestions } from '../data/quizQuestions.js'

export default function Quiz() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [savedAnswers, setSavedAnswers] = useLocalStorage(QUIZ_KEY, {})

  const [answers, setAnswers] = useState(savedAnswers)
  const [step, setStep] = useState(0)

  const total = quizQuestions.length
  const question = quizQuestions[step]
  const isLast = step === total - 1
  const hasAnswer = answers[question.id] !== undefined

  const choose = (value) => setAnswers({ ...answers, [question.id]: value })

  const onNext = () => {
    if (isLast) {
      setSavedAnswers(answers)
      navigate('/matches')
    } else {
      setStep(step + 1)
    }
  }

  return (
    <Container className="py-5" style={{ maxWidth: 1000 }}>
      <Row className="g-5">
        <Col md={4}>
          <h1 className="h3 fw-bold">{t('quiz.title')}</h1>
          <p className="sh-muted">{t('quiz.intro')}</p>
          <ol className="list-unstyled d-grid gap-1 mb-0">
            {quizQuestions.map((q, i) => (
              <li key={q.id} className={`sh-quiz-step ${i === step ? 'is-current' : ''}`}>
                <span className="sh-quiz-dot">{i + 1}</span>
                {t(`quiz.questions.${q.id}.name`)}
              </li>
            ))}
          </ol>
        </Col>

        <Col md={8}>
          <div className="sh-auth-card">
            <div className="d-flex justify-content-between small fw-semibold sh-muted mb-2">
              <span>{t('quiz.progress', { n: step + 1, total })}</span>
              <span>{t(`quiz.questions.${question.id}.name`)}</span>
            </div>
            <ProgressBar now={((step + 1) / total) * 100} className="mb-4 sh-progress" />

            <h2 className="h3 fw-bold mb-4">{t(`quiz.questions.${question.id}.title`)}</h2>

            <fieldset className="d-grid gap-3 mb-4">
              <legend className="visually-hidden">{t(`quiz.questions.${question.id}.title`)}</legend>
              {answerValues.map((value) => (
                <label key={value} className={`sh-option ${answers[question.id] === value ? 'is-on' : ''}`}>
                  <input
                    type="radio"
                    name={question.id}
                    checked={answers[question.id] === value}
                    onChange={() => choose(value)}
                  />
                  <span className="fw-semibold">{t(`quiz.questions.${question.id}.options.${value}`)}</span>
                </label>
              ))}
            </fieldset>

            <div className="d-flex justify-content-between">
              <Button variant="outline-secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>
                {t('quiz.back')}
              </Button>
              <Button variant="primary" disabled={!hasAnswer} onClick={onNext}>
                {isLast ? t('quiz.finish') : t('quiz.next')}
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  )
}
