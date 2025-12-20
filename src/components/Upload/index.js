import React, { useState } from "react";
import withContext from "../../withContext";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";

import "./index.css";

import { Worker } from '@react-pdf-viewer/core';
// Import the main component
import { Viewer } from '@react-pdf-viewer/core';

const Upload = props => {

    const [aFileUrl, setFileUrl] = useState("");
    const [selectedfile, setSelectedFile] = useState(null);
    const [casename, setCaseName] = useState("");
    const [court, setCourt] = useState("");
    const [claimnum, setClaimNum] = useState("");
    const [citation, setCitation] = useState("");
    const [judge, setJudge] = useState("");
    const [enddate, setEnddate] = useState("");
    const [keywords, setKeywords] = useState([]);
    const [summary, setSummary] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    

    function handleChange(e){
        if(e.target.name === "casename"){ setCaseName(e.target.value); }
        else if(e.target.name === "court"){ setCourt(e.target.value); }
        else if(e.target.name === "claimnum"){ setClaimNum(e.target.value); }
        else if(e.target.name === "citation"){ setCitation(e.target.value); }
        else if(e.target.name === "judge"){ setJudge(e.target.value); }
        else if(e.target.name === "enddate"){ setEnddate(e.target.value); }
        else if(e.target.name === "keywords"){ setKeywords(e.target.value); }
        setError("");
    }

    const handleFileChange = async (e) => {
        e.preventDefault();
    
        const file = e.target.files[0];
        if (!file) return;
    
        setIsLoading(true); // ⬅️ START loading
    
        try {
            setSelectedFile(file);
            setFileUrl(URL.createObjectURL(file));
    
            const formData = new FormData();
            formData.append('file', file);
    
            const res = await axios.post(
                `${process.env.REACT_APP_PROXY}/api/summarize`,
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );
    
            if (res.status === 200) {
                console.log("successful");
                setSummary(res.data.summary);
            }
        } catch (err) {
            console.error("Upload failed", err);
        } finally {
            setIsLoading(false); // ⬅️ END loading (always runs)
        }
    };
    

    const caseDetails = e => {
        e.preventDefault();
        setError("");
        if (!casename || !court || !claimnum || !citation || !judge || !enddate || !keywords){
            setError("Fill all Fields !");
            return false;
        }

        const formData = new FormData();
        formData.append('casename',casename);
        formData.append('court',court);
        formData.append('claimnum',claimnum);
        formData.append('citation',citation);
        formData.append('judge',judge);
        formData.append('enddate',enddate);
        formData.append('keywords',keywords);
        formData.append('summary',summary)
        formData.append('file', selectedfile);

        const res = axios.post(`${process.env.REACT_APP_PROXY}/api/casedetails`, formData).catch((res) => {
            return { status: 401, message: 'Unauthorized' }
        });

        if (res.status === 200){
            console.log("successful");
            return true;
        }else{
            return false;
        }
    
    }

    return(
        <div className="container">
            <form onSubmit={e => caseDetails(e)} action="/casedetails" method="POST">
                <div className="rows">
                    <div className="row" style={{margin:"1rem"}}>
                        <div className="field">
                            <label className="label">Case Name: </label>
                            <input
                            className="input"
                            type="text"
                            name="casename"
                            value={casename}
                            onChange={e => handleChange(e)}
                            />
                        </div>
                        <div className="field">
                            <label className="label"> Court: </label>
                            <input
                            className="input"
                            type="text"
                            name="court"
                            value={court}
                            onChange={e => handleChange(e)}
                            />
                        </div>
                        <div className="field">
                            <label className="label">Claim Number: </label>
                            <input
                            className="input"
                            type="text"
                            name="claimnum"
                            value={claimnum}
                            onChange={e => handleChange(e)}
                            />
                        </div>
                        <div className="field">
                            <label className="label">Neutral Citation: </label>
                            <input
                            className="input"
                            type="text"
                            name="citation"
                            value={citation}
                            onChange={e => handleChange(e)}
                            />
                        </div>
                        <div className="field">
                            <label className="label">Judge Name: </label>
                            <input
                            className="input"
                            type="text"
                            name="judge"
                            value={judge}
                            onChange={e => handleChange(e)}
                            />
                        </div>
                        <div className="field">
                            <label className="label">End Date: </label>
                            <input
                            className="input"
                            type="text"
                            name="enddate"
                            value={enddate}
                            onChange={e => handleChange(e)}
                            />
                        </div>
                        <div className="field">
                            <label className="label">Keywords: </label>
                            <input
                            className="input"
                            type="text"
                            name="keywords"
                            value={keywords}
                            onChange={e => handleChange(e)}
                            />
                        </div>
                        <div className="field">
                            <label className="label">Summary: </label>
                            <textarea
                                className="textarea"
                                type="text"
                                rows="8"
                                style={{ resize: "none" }}
                                name="summary"
                                value={summary}
                                onChange={e => setSummary(e.target.value)}
                            />
                        </div>
                        {isLoading && (
                            <div className="page-loader">
                                <div className="spinner" />
                                <p>Processing file…</p>
                            </div>
                        )}
                    </div>
                </div>
                <input type="file" accept=".pdf" onChange={e => handleFileChange(e)} disabled={isLoading} />
                <div className="field is-clearfix has-text-centered">
                    <button type="submit" className="button is-large is-success is-fullwidth">
                        Upload 
                    </button>
                </div>
            </form>
            {selectedfile &&
                <div className="container p-3">
                    <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                        <div
                            style={{
                                border: '1px solid rgba(0, 0, 0, 0.3)',
                                height: '750px',
                            }}
                        >
                            <Viewer fileUrl={aFileUrl} />
                        </div>
                    </Worker>
                </div>
            }
        </div>
    )

}
export default withContext(Upload);