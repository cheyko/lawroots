import React, { useState } from "react";
import withContext from "../../withContext";

import { Worker } from '@react-pdf-viewer/core';
// Import the main component
import { Viewer } from '@react-pdf-viewer/core';

// Import the styles
import '@react-pdf-viewer/core/lib/styles/index.css';

const Home = props => {

  const [pageview, setPageView] = useState("details");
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
                    <span className="is-underlined"> Samuels, Darven v Dolphin Cove Limited</span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Court: </span>&nbsp;
                    <span> Supreme Court </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Claim Number: </span>&nbsp;
                    <span> SU2023CV00847 </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Neutral Citation: </span>&nbsp;
                    <span> [2025] JMSC Civ 70 </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Presiding Judge: </span>&nbsp;
                    <span> The Hon Miss Justice Carole Barnaby </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> End Date: </span>&nbsp;
                    <span> Friday, June 6, 2025 </span>
                  </div>
                  <div className="panel-block">
                    <span className="sub-heading"> Tag(s): </span>&nbsp;
                    <span className="tag"> Litigation </span>
                  </div>
                </div>
              </div>
              <div className="container has-text-left p-3">
                <div className="panel">
                  <p className="panel-heading"> SYNOPSIS </p>
                
                  <div className="panel-block">
                    <span> 
                    In the Supreme Court of Judicature of Jamaica, Darven Samuels brought a claim 
                    against Dolphin Cove Limited for negligence and employer's liability, or 
                    alternatively, for breach of contract. The claim, filed on March 21, 2023,
                    contends that the accident was caused by the defendant's negligence and/or 
                    its agents, leading to the claimant's personal injuries, loss, and damage. 
                    The defendant denied liability on July 14, 2023, and argued that the claimant's own 
                    negligence was the sole or contributing cause of the accident. The defendant also
                    contended that the claimant failed to mitigate his losses by unreasonably declining 
                    an offer of alternative duties after the incident.





    The claimant, Darven Samuels, filed a Notice of Application for Court Orders to amend his Particulars of Claim after the limitation period had passed. The proposed amendments sought to add new injuries, include a medical report from Dr. Rodney, add the cost of that report as a special damage, and insert dates for previously identified receipts.



    Justice C. Barnaby heard the application on May 21 and June 6, 2025, and decided to allow the application in part. The court's decision was based on whether the amendments were prohibited by the expiry of the limitation period and whether they should be permitted under the court's discretion.



    The court permitted the amendment to include dates for receipts already listed in the Particulars of Claim, as this only served to add clarity and was not opposed by the defendant. The court also allowed the inclusion of abrasions to the left knee and arm, and numbness to the left arm and fingers, as these injuries were documented in medical reports attached to the original claim, and their omission was an oversight. The court found that these amendments did not involve a new set of facts and were not prohibited by the expired limitation period.





    However, the court refused the amendments related to the injuries listed from vii to xviii, which were based on a medical report from Dr. Bert Rodney. The judge found that the new injuries, which emerged from an examination by Dr. Rodney after the limitation period had expired, constituted a "fresh claim" in negligence. The claimant had defaulted on a medical follow-up for over three years, and no explanation for this default or subsequent need for medical attention was provided. The court concluded that these amendments would involve a "new consideration of a new set of facts" and would change the complexion of the case the defendant had to meet. Therefore, the court denied permission to rely on Dr. Rodney's report, its associated receipt, and the addition of its cost as a special damage.





    The court refused the claimant's oral application for leave to appeal, stating that the articulated grounds did not have a real prospect of success. Costs for the application were determined to be "costs in the claim". The case management conference was adjourned to September 24, 2025. </span>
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
                      <Viewer fileUrl={`${process.env.PUBLIC_URL}/test.pdf`} />
                  </div>
                </Worker>
              </div>
            </div>
          }
        </div>
    </div>
  )
}
export default withContext(Home);
