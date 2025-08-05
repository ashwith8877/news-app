import React, { Component } from 'react';
import Newsitems from './Newsitems';

export class News extends Component {
  constructor() {
    super();
    console.log("This is constructor");

    this.state = {
      articles: [],
      page:1
      
    };
  }

  async componentDidMount() {
    // if(totalResults/15)
    let url = "https://newsapi.org/v2/top-headlines?country=us&apiKey=1a7e89527aa84a899e39b72848461e7c&page=$%7Bthis.state.page+1%7D&pageSize=15";
    let data = await fetch(url);  
    let parsedata = await data.json();
    console.log(parsedata);

   
    this.setState({ articles: parsedata.articles ,totalResults:parsedata.totalResults});
  }

  handleprevpage = async()=>{

    let url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=1a7e89527aa84a899e39b72848461e7c&page=${this.state.page-1}&pageSize=15`;
    let data = await fetch(url);
    let parsedata = await data.json();
    console.log(parsedata);

   
    this.setState({
          articles: parsedata.articles,
          page:this.state.page-1
      })
  }

    handlenextpage = async()=>{
      if(this.state.page+1 > Math.ceil(this.state.totalResults/15)){

      }
      else{

        let url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=1a7e89527aa84a899e39b72848461e7c&page=${this.state.page+1}&pageSize=15`;
        let data = await fetch(url);
        let parsedata = await data.json();
        console.log(parsedata);
    
          this.setState({
              articles: parsedata.articles,
              page:this.state.page+1
          })
      }
  }
  render() {
    return (
      <div className='container my-3'>
        <h4>Daily News Headlines</h4>
        <div className='row'>
          
          {this.state.articles.map((ele) => {
            return (
              <div className='col-md-4 my-3' key={ele.url}>
                <Newsitems
                  title={ele.title ? ele.title.slice(0, 40) : ""}
                  description={ele.description ? ele.description.slice(0, 80) : ""}
                  imgurl={ele.urlToImage}
                  newurl={ele.url}
                />
              </div>
            );
          })}
        </div>
        <div className='container d-flex justify-content-between'>
            <button disabled={this.state.page<=1} type="button" class="btn btn-dark" onClick={this.handleprevpage}>Prev</button>
            <button type="button" class="btn btn-dark" onClick={this.handlenextpage}>Next</button>
        </div>
      </div>
    );
  }
}

export default News;
