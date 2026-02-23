import React from 'react';
import Button from "./UI/Button";
import { ArrowRight, Layers } from "lucide-react";

function Hero() {
    return (
        <>
            <section className="hero">
                <div className="announce">
                    <div className="dot">
                        <div className="pulse" />
                    </div>
                    <p > Introducing Art-Tech 3.0</p>
                </div>
                <h1>
                    Build your house at the speed of your Thoughts with Art-tech
                </h1>
                <p className="subtitle">
                    Art-Tech is first Design Environment that help you to build your Dream Design on your finger tip faster then Ever
                </p>
                <div className="actions">
                    <a href="#upload" className="cta">
                        Start Building <ArrowRight className="icon" />
                    </a>
                    <Button variant="outline" size="lg" className="demo">
                        Watch demo
                    </Button>
                </div>
                <div id="upload" className="upload-shell">
                    <div  className="grid-overlay"/>
                    <div className="upload-card">
                        <div className="upload-head">
                            <div className="upload-icon">
                                <Layers className="icon"/>
                            </div>
                            <h3>
                                Upload your floor plan
                            </h3>
                            <p>
                                Supports PNG, JPG, formats upto 10 MB
                            </p>
                        </div>
                        <p>
                            Upload images
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Hero;