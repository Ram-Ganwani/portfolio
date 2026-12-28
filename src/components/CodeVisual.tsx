type Token = [string, string]

// Hand-written sample code for the hero background (not company code)
const lines: Token[][] = [
  [['c', '// routes/appointments.js']],
  [['k', 'const'], ['p', ' { Router } = '], ['f', 'require'], ['p', '('], ['s', "'express'"], ['p', ')']],
  [['k', 'const'], ['p', ' { authenticate, authorize } = '], ['f', 'require'], ['p', '('], ['s', "'../middlewares/auth'"], ['p', ')']],
  [['k', 'const'], ['p', ' { validate } = '], ['f', 'require'], ['p', '('], ['s', "'../middlewares/validate'"], ['p', ')']],
  [],
  [['k', 'const'], ['p', ' router = '], ['f', 'Router'], ['p', '()']],
  [],
  [['c', '/**']],
  [['c', ' * GET /v1/appointments?cursor=&limit=25']],
  [['c', ' * Lists appointments for the caller’s hospital only.']],
  [['c', ' */']],
  [['p', 'router.'], ['f', 'get'], ['p', '('], ['s', "'/'"], ['p', ', authenticate, '], ['f', 'authorize'], ['p', '('], ['s', "'opd:read'"], ['p', '), '], ['k', 'async'], ['p', ' (req, res) => {']],
  [['p', '  '], ['k', 'const'], ['p', ' organizationId = req.user.'], ['v', 'organizationId'], ['c', ' // from the token, never the query']],
  [['p', '  '], ['k', 'const'], ['p', ' limit = Math.'], ['f', 'min'], ['p', '('], ['f', 'Number'], ['p', '(req.query.limit) || '], ['n', '25'], ['p', ', '], ['n', '100'], ['p', ')']],
  [],
  [['p', '  '], ['k', 'const'], ['p', ' rows = '], ['k', 'await'], ['p', ' Appointment.'], ['f', 'findAll'], ['p', '({']],
  [['p', '    where: '], ['f', 'afterCursor'], ['p', '({ organizationId }, req.query.cursor),']],
  [['p', '    order: [['], ['s', "'createdAt'"], ['p', ', '], ['s', "'DESC'"], ['p', '], ['], ['s', "'id'"], ['p', ', '], ['s', "'DESC'"], ['p', ']],']],
  [['p', '    attributes: ['], ['s', "'id'"], ['p', ', '], ['s', "'patientId'"], ['p', ', '], ['s', "'doctorId'"], ['p', ', '], ['s', "'status'"], ['p', ', '], ['s', "'createdAt'"], ['p', '],']],
  [['p', '    limit: limit + '], ['n', '1'], ['p', ',']],
  [['p', '  })']],
  [],
  [['p', '  '], ['k', 'const'], ['p', ' hasMore = rows.length > limit']],
  [['p', '  '], ['k', 'const'], ['p', ' data = rows.'], ['f', 'slice'], ['p', '('], ['n', '0'], ['p', ', limit)']],
  [['p', '  res.'], ['f', 'json'], ['p', '({ data, nextCursor: hasMore ? '], ['f', 'encodeCursor'], ['p', '(data.'], ['f', 'at'], ['p', '(-'], ['n', '1'], ['p', ')) : '], ['k', 'null'], ['p', ' })']],
  [['p', '})']],
  [],
  [['c', '/**']],
  [['c', ' * POST /v1/appointments']],
  [['c', ' * Books a slot inside a transaction so two people can’t take it.']],
  [['c', ' */']],
  [['p', 'router.'], ['f', 'post'], ['p', '('], ['s', "'/'"], ['p', ', authenticate, '], ['f', 'validate'], ['p', '(bookSchema), '], ['k', 'async'], ['p', ' (req, res) => {']],
  [['p', '  '], ['k', 'const'], ['p', ' appointment = '], ['k', 'await'], ['p', ' sequelize.'], ['f', 'transaction'], ['p', '('], ['k', 'async'], ['p', ' (t) => {']],
  [['p', '    '], ['k', 'const'], ['p', ' slot = '], ['k', 'await'], ['p', ' Slot.'], ['f', 'findByPk'], ['p', '(req.body.slotId, { lock: t.LOCK.'], ['v', 'UPDATE'], ['p', ', transaction: t })']],
  [['p', '    '], ['k', 'if'], ['p', ' (!slot || slot.isBooked) '], ['k', 'throw'], ['p', ' '], ['k', 'new'], ['p', ' '], ['f', 'ConflictError'], ['p', '('], ['s', "'Slot already booked'"], ['p', ')']],
  [['p', '    '], ['k', 'await'], ['p', ' slot.'], ['f', 'update'], ['p', '({ isBooked: '], ['k', 'true'], ['p', ' }, { transaction: t })']],
  [['p', '    '], ['k', 'return'], ['p', ' Appointment.'], ['f', 'create'], ['p', '({ ...req.body, organizationId: req.user.'], ['v', 'organizationId'], ['p', ' }, { transaction: t })']],
  [['p', '  })']],
  [['p', '  res.'], ['f', 'status'], ['p', '('], ['n', '201'], ['p', ').'], ['f', 'json'], ['p', '(appointment)']],
  [['p', '})']],
  [],
  [['p', 'module.exports = router']],
]

const files = ['controllers', 'middlewares', 'auth.js', 'validate.js', 'models', 'routes', 'appointments.js', 'billing.js', 'reports.js', 'jobs', 'kpiSnapshot.js', 'app.js']

function CodeLines({ offset = 0 }: { offset?: number }) {
  return (
    <>
      {lines.map((line, index) => (
        <div className="code-line" key={index}>
          <span className="ln">{index + 1 + offset}</span>
          <span>
            {line.length === 0
              ? ' '
              : line.map(([kind, text], i) => (
                  <span key={i} className={`t-${kind}`}>
                    {text}
                  </span>
                ))}
          </span>
        </div>
      ))}
    </>
  )
}

export default function CodeVisual() {
  return (
    <div className="code-visual" aria-hidden="true">
      <div className="editor">
        <div className="editor-bar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="tab is-active">appointments.js</span>
          <span className="tab">billing.js</span>
          <span className="tab">kpiSnapshot.js</span>
        </div>
        <div className="editor-body">
          <ul className="file-tree">
            {files.map((file) => (
              <li key={file} className={file.includes('.') ? 'file' : 'folder'}>
                {file}
              </li>
            ))}
          </ul>
          <div className="code-scroll">
            <div className="code-track">
              <CodeLines />
              <CodeLines offset={lines.length} />
            </div>
          </div>
        </div>
        <div className="editor-status">
          <span>main</span>
          <span>Node.js 22</span>
          <span>UTF-8</span>
          <span className="ok">✓ 0 problems</span>
        </div>
      </div>
    </div>
  )
}
