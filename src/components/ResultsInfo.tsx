interface ResultsInfoProps {
  count: number
  total: number
}

function ResultsInfo({ count, total }: ResultsInfoProps) {
  const isSingular = count === 1

  return (
    <p role="status" className="results-info">
      <strong>{count} {isSingular ? 'juego' : 'juegos'}</strong>{' '}
      {isSingular ? 'encontrado' : 'encontrados'}{' '}
      <span className="results-total">de {total}</span>
    </p>
  )
}

export default ResultsInfo
