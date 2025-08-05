import React, { Component } from 'react'

export class Newsitems extends Component {
  render() {
    let {title,description,imgurl,newurl} = this.props;
    return (
      <div>
        <h3>This is New items component</h3>
        <div className="card" style={{width: "18rem"}}>
        <img src={imgurl} className="card-img-top" alt="..."/>
        <div className="card-body">
            <h5 className="card-title">{title}...</h5>
            <p className="card-text">{description}...</p>
            <a rel="noreferrer" href={newurl} target="_blank" className="btn btn-sm btn-dark">Read more</a>
        </div>
        </div>
      </div>
    )
  }
}

export default Newsitems
