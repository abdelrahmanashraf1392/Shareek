import { Link, Navigate } from 'react-router-dom'
import { Button, Col, Container, Row } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { QUIZ_KEY } from '../data/quizQuestions.js'
import { roommates } from '../data/roommates.js'
import { compatibility, sharedAnswers } from '../utils/matching.js'

export default function Matches() {
  const { t, pick } = useLanguage()
  const [answers] = useLocalStorage(QUIZ_KEY, {})

  if (Object.keys(answers).length === 0) return <Navigate to="/quiz" replace />

  const matches = roommates
    .map((person) => ({
      ...person,
      score: compatibility(answers, person.answers),
      shared: sharedAnswers(answers, person.answers),
    }))
    .sort((a, b) => b.score - a.score)

  return (
    <Container className="py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1">{t('matches.title')}</h1>
          <p className="sh-muted mb-0">{t('matches.subtitle')}</p>
        </div>
        <Button as={Link} to="/quiz" variant="outline-secondary">{t('matches.retake')}</Button>
      </div>

      <Row className="g-4">
        {matches.map((m) => (
          <Col key={m.id} md={6} lg={4}>
            <div className="sh-card h-100 p-4 d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-3">
                <span className="sh-avatar">{pick(m.name).charAt(0)}</span>
                <div>
                  <div className="fw-bold">{pick(m.name)}</div>
                  <small className="sh-muted">{pick(m.job)} · {pick(m.area)}</small>
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between small fw-semibold mb-1">
                  <span className="sh-muted">{t('matches.score')}</span>
                  <span className="sh-primary-dark">{m.score}%</span>
                </div>
                <div className="sh-bar"><div className="sh-bar-fill" style={{ width: `${m.score}%` }} /></div>
              </div>

              <div>
                <div className="small sh-muted mb-2">{t('matches.shared')}</div>
                <div className="d-flex flex-wrap gap-2">
                  {m.shared.length === 0 && <span className="sh-muted small">{t('matches.noShared')}</span>}
                  {m.shared.map((id) => (
                    <span key={id} className="sh-chip">{t(`quiz.questions.${id}.name`)}</span>
                  ))}
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
