import { Component } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KosaricaContext } from './kosaricaContext.js'
import { Modal } from './Modal.jsx'

class Details extends Component {
  state = { vino: null, poruka: 'Učitavanje…', prikaziPotvrdu: false }

  componentDidMount() {
    fetch('http://127.0.0.1:3001/vina')
      .then((odgovor) => odgovor.json())
      .then((vina) => {
        const [vino] = vina.filter((stavka) => stavka.id === this.props.id)
        this.setState({ vino, poruka: 'Vino nije pronađeno.' })
      })
      .catch(() => this.setState({ poruka: 'Podaci nisu učitani.' }))
  }

  dodaj = (dodajVino) => {
    dodajVino(this.state.vino)
    this.setState({ prikaziPotvrdu: true })
  }

  zatvoriPotvrdu = () => this.setState({ prikaziPotvrdu: false })

  render() {
    const { vino, poruka, prikaziPotvrdu } = this.state

    return (
      <main>
        <Link to="/">Povratak u katalog</Link>
        {vino ? (
          <>
            <h1>{vino.naziv}</h1>
            <p>{vino.opis}</p>
            <ul>
              <li>Vrsta: {vino.vrstaNaziv}</li>
              <li>Sorta: {vino.sortaNaziv}</li>
              <li>Vinarija: {vino.vinarija}</li>
              <li>Berba: {vino.berba}</li>
              <li>Cijena: {vino.cijena} €</li>
            </ul>
            <KosaricaContext.Consumer>
              {({ dodajVino }) => (
                <button type="button" onClick={() => this.dodaj(dodajVino)}>
                  Dodaj u košaricu
                </button>
              )}
            </KosaricaContext.Consumer>
          </>
        ) : <p>{poruka}</p>}
        {prikaziPotvrdu && (
          <Modal>
            <p>Proizvod je dodan u košaricu.</p>
            <p>Želiš li vidjeti stanje košarice?</p>
            <button type="button" onClick={this.zatvoriPotvrdu}>Ne</button>
            <Link to="/kosarica">Da</Link>
          </Modal>
        )}
      </main>
    )
  }
}

export function RutaDetalja() {
  const { id } = useParams()
  return <Details key={id} id={id} />
}
