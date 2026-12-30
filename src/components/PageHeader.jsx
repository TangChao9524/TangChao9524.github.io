import WarpTitle from './WarpTitle'

export default function PageHeader({ index, eyebrow, meta, title, en, intro, children }) {
  return (
    <header className="page-head page-head--chrome">
      <div className="container">
        <div className="page-head__chrome">
          <p className="chrome-eyebrow">
            {index && <span>{index}</span>}
            {eyebrow}
          </p>

          <h1 className="chrome-title page-head__title warp-title-host" aria-label={title}>
            <WarpTitle text={title} eager />
          </h1>

          {en && <p className="page-head__sub">{en}</p>}
          {intro && <p className="page-head__intro">{intro}</p>}
          {meta && <p className="page-head__meta-line">{meta}</p>}
          {children}
        </div>
      </div>
    </header>
  )
}
