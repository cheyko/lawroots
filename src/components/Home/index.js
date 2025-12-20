import React, { useState, useEffect } from "react";
import withContext from "../../withContext";

import { Worker } from '@react-pdf-viewer/core';
// Import the main component
import { Viewer } from '@react-pdf-viewer/core';

// Import the styles
import '@react-pdf-viewer/core/lib/styles/index.css';

const Home = props => {

  const [latestCase, setLatestCase] = useState(null);
  const [pageview, setPageView] = useState("details");

  useEffect(() => {
    fetch(`${process.env.REACT_APP_PROXY}/api/cases/latest`)
      .then(res => res.json())
      .then(data => setLatestCase(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container homepage">
        <div className="hero">
          <div className="columns">
            <div className="column is-half-desktop is-full-mobile has-text-centered">
                <h1 className="h1-heading">
                    Discover and read Jamaican court cases
                </h1>
                <br/>
                <div className="body-text">
                    The best and easy to use website that host a plethora of jamaican court 
                    cases for reference in Jamaica's Law soceity.
                </div>
                <br />
                <div className="buttons">
                    <button className="button is-rounded btn1">SIGN-UP</button>
                    <button className="button is-rounded is-outlined is-black">VIEW CASES</button>
                </div>
            </div>
            <div className="column is-half-desktop is-full-mobile">
              <figure className="image">
                <img alt="law logo" src={`${process.env.PUBLIC_URL}/image1.png`} />
              </figure>
            </div>
          </div>
        </div>
        <br ></br>
        <div className="hero">
          <div className="columns">
            <div className="column is-half-desktop is-full-mobile">
            <figure className="image">
                <img alt="lawyers arguing in court" src={`${process.env.PUBLIC_URL}/image2.png`} />
              </figure>
            </div>
            <div className="column is-half-desktop is-full-mobile has-text-centered">
                <h2 className="h2-heading">
                    Built-in synopsis of each case
                </h2>
                <br/>
                <div className="body-text">
                    This website leverages the capabilities of Artificial Intelligence(A.I) to 
                    summarize and organise cases for easy search and retrieval.
                </div>
                <br />
                <div className="buttons">
                    <button className="button is-rounded btn1">VIEW OUR PRICING</button>
                </div>
            </div>
          </div>
        </div>
        <br></br>
        <div className="hero">
          <div className="columns">
            <div className="column is-half-desktop is-full-mobile has-text-centered">
                <h2 className="h2-heading">
                    Get to the root of the matter with LAWROOTS
                </h2>
                <br/>
                <div className="body-text">
                    LAWROOTS is a platform that host cases from the different courts in Jamaica's
                    legal system. It provides a dataabase with an unlimited list of cases for persons
                    in the legal profession to get access to.
                </div>
                <br />
                <div className="buttons">
                    <button className="button is-rounded btn1">ABOUT US</button>
                </div>
            </div>
            <div className="column is-half-desktop is-full-mobile">
              <figure className="image">
                <img alt="lawyers in court" src={`${process.env.PUBLIC_URL}/image3.png`} />
              </figure>
            </div>
          </div>
        </div>
        <br></br>
        {latestCase ?
        <div className="hero has-text-centered box">
          <h2 className="h2-heading">
              Latest Case
          </h2>
          <div className="tabs is-toggle is-toggle-rounded">
            <ul>
              <li className={pageview === "details" ? "is-active" : ""} onClick={ e => setPageView("details")}>
                <a>
                  <span className="icon is-small"
                    ><i className="fas fa-image" aria-hidden="true"></i
                  ></span>
                  <span>Case Details</span>
                </a>
              </li>
              <li className={pageview === "file" ? "is-active" : ""} onClick={ e => setPageView("file")}> 
                <a>
                  <span className="icon is-small"
                    ><i className="fas fa-music" aria-hidden="true"></i
                  ></span>
                  <span>Case File</span>
                </a>
              </li>
              
            </ul>
          </div>
          {pageview === "details" ? 
            <div className="details">
              <div className="container has-text-left p-3">
                <div className="panel">
                  <p className="panel-heading">CASE HEADINGS</p>
                
                  <div className="panel-block">
                    <span className="sub-heading"> Case Name: </span>&nbsp;
                    <span className="is-underlined"> {latestCase.case_name}</span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Court: </span>&nbsp;
                    <span> {latestCase.court} </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Case Number: </span>&nbsp;
                    <span> {latestCase.claim_number} </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Neutral Citation: </span>&nbsp;
                    <span> {latestCase.neutral_citation} </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Presiding Judge: </span>&nbsp;
                    <span> {latestCase.judge} </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> End Date: </span>&nbsp;
                    <span> {latestCase.enddate} </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Tag(s): </span>&nbsp;
                    <span className="tag"> {latestCase.keywords} </span>
                  </div>
                </div>
              </div>
              <div className="container has-text-left p-3">
                <div className="panel">
                  <p className="panel-heading"> SYNOPSIS </p>
                
                  <div className="panel-block">
                    <span style={{ whiteSpace: "pre-line" }}>
                      {latestCase.summary}
                    </span>
                  </div>
                  
                </div>
              </div>
            </div>:
            <div>
              <div className="container p-3">
                <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                  <div
                      style={{
                          border: '1px solid rgba(0, 0, 0, 0.3)',
                          height: '750px',
                      }}
                  >
                      <Viewer fileUrl={latestCase.file_url} />
                  </div>
                </Worker>
              </div>
            </div>
          }
        </div>
        :
        <div className="has-text-centered p-6">Loading latest case…</div>
        }
    </div>
  )
}
export default withContext(Home);
