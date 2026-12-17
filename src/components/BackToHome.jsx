import { Link } from 'react-router-dom'

function BackToHome() {
  return (
    <Link to="/" className="back-to-home" title="Back to Home">
      🏠
    </Link>
  )
}

export default BackToHome