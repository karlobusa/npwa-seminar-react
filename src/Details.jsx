import { Component } from 'react'
import { Link } from 'react-router-dom'
import { DodajUKosaricu } from './Kosarica.jsx'

const valuta = new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' })

export class Details extends Component {
  state = { ucitavanje: true, vino: null, greska: '' }
  zahtjev = null

  componentDidMount() {
    this.zahtjev = new AbortController()
    const signal = this.zahtjev.signal

    this.props.dohvatiVina(signal)
      .then((vina) => {
        if (!signal.aborted) {
          const vino = vina.find((stavka) => stavka.id === this.props.id)
          this.setState({ ucitavanje: false, vino: vino ?? null })
        }
      })
      .catch(() => {
        if (!signal.aborted) {
          this.setState({ ucitavanje: false, greska: 'Detalji vina nisu učitani.' })
        }
      })
  }

  componentWillUnmount() {
    this.zahtjev?.abort()
  }

  render() {
    const { ucitavanje, vino, greska } = this.state

    return (
      <main>
        <p><Link to="/">Povratak u katalog</Link></p>
        <h1>{vino?.naziv ?? 'Detalji vina'}</h1>
        {ucitavanje && <p role="status">Učitavanje detalja…</p>}
        {greska && <p role="alert">{greska}</p>}
        {!ucitavanje && !vino && !greska && <p>Vino nije pronađeno.</p>}
        {vino && (
          <>
            <p>{vino.opis}</p>
            <dl>
              <dt>Vrsta</dt><dd>{vino.vrstaNaziv}</dd>
              <dt>Sorta</dt><dd>{vino.sortaNaziv}</dd>
              <dt>Vinarija</dt><dd>{vino.vinarija}</dd>
              <dt>Berba</dt><dd>{vino.berba}</dd>
              <dt>Cijena</dt><dd>{valuta.format(vino.cijena)}</dd>
            </dl>
            <DodajUKosaricu vino={vino} />
          </>
        )}
      </main>
    )
  }
}
