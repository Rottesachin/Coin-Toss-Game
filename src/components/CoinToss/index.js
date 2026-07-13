import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {Total: 0, Heads: 0, Tails: 0, tossResult: 0}

  onclickButton = () => {
    const tossResult = Math.floor(Math.random() * 2)
    this.setState(prevState => ({
      tossResult,
      Total: prevState.Total + 1,
      Heads: tossResult === 0 ? prevState.Heads + 1 : prevState.Heads,
      Tails: tossResult === 1 ? prevState.Tails + 1 : prevState.Tails,
    }))
  }

  render() {
    const {tossResult, Total, Heads, Tails} = this.state
    const imageUrl =
      tossResult === 0
        ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
    return (
      <div className="container">
        <div className="card">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="para">Heads (or) Tails</p>

          <img src={imageUrl} alt="toss result" className="coin-image" />

          <button className="button" onClick={this.onclickButton}>
            Toss Coin
          </button>

          <div className="count-container">
            <p>Total: {Total}</p>
            <p>Heads: {Heads}</p>
            <p>Tails: {Tails}</p>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
