import { useState } from "react";
import "./ConferenceProgram.css";

// Put the PDF in your public/ folder with exactly this name.
const PROGRAM_PDF = "./AIDL-HCSY-2027-Programme.pdf";

// From the programme PDF. type: "talk" | "papers" | "break"
const THEMES = {
    1: { name: "AI Foundations, Machine Learning and Applied Data Intelligence", papers: [
        [113, "A Novel Hybrid GAN Loss Function, Cross-Domain Evaluation & Thereof"],
        [166, "Machine Learning Approaches for α-Decay Half-Life Prediction: A Literature Review and Comparative Case Study"],
        [323, "Segment-Aware Character Transformer with Learned Feature Probes for Automatic Feature Extraction in Phishing URL Detection"],
        [377, "Towards Accurate Multimodal Landslide Mapping: A Comparative Evaluation of Deep Learning Segmentation Models"],
        [115, "An Explainable AI-Based Spatio-Temporal Flood Risk Intelligence System Using Hydrological and Ecological Factors"],
    ] },
    2: { name: "Computer Vision, Image Intelligence and Medical Imaging", papers: [
        [267, "A Hybrid Learned-Classical System for Sub-Pixel Navigation-Error Recovery in Cross-Magnification SEM Wafer Inspection"],
        [318, "An embedded pipeline for real-time object-level stereo depth estimation using NCNN-accelerated YOLOv8n-seg and Hungarian matching"],
        [81, "AEMA-FL: Adaptive Ensemble Multi-task Attention Federated Learning for Breast Cancer Detection in Mammography"],
        [257, "Conditional StyleGAN2-ADA for Oral Histopathology: Evaluating Pure-Synthetic, Minority-Balanced, and Bulk-Expanded Classification on the ORCHID Dataset"],
        [313, "Withholding What the Film Cannot Support: Quality-Conditioned Per-Finding Abstention for Multi-Label Chest X-Ray Triage"],
    ] },
    3: { name: "Natural Language Processing, Human-Machine Interaction and Human-Centric Systems", papers: [
        [235, "ACSO(CoTAL-ELM): A Swarm-Intelligence-based Framework for Label-Efficient Multi-Class Text Classification"],
        [180, "Adaptive State Machine Architecture for Automated Interviews Using LoRA-Tuned Large Language Models"],
        [385, "Leakage-Free Speaker-Discriminative Feature Selection Framework for Voice-Based Authentication in Flexible Manufacturing Systems"],
        [29, "Frame by Frame: A Multimodal Taxonomy and Divergence Framework for Institutional Reports"],
        [271, "AutoAudit-AI: Evidence-traced large language model reporting for organizational assessment with human-in-the-loop review"],
    ] },
    4: { name: "Biomedical Signal Processing and AI-Enabled Healthcare", papers: [
        [135, "When Fusion Hurts: A Subject-Independent Evaluation of EEG and Eye-Movement Emotion Recognition on SEED-V"],
        [266, "An Imbalance-Aware Multi-Scale Residual-Attention Framework for Explainable and Wearable ECG Arrhythmia Classification"],
        [380, "Vectorcardiogram Signal Compression and Reconstruction based on DCST and PCHIP"],
        [352, "Enforcing Clinical Monotonicity in Feature-Tokenised Transformers Under Hospital Shift for Multi-Site Coronary Artery Disease Prediction"],
        [86, "AESyn++: An Explainable Autoencoder-Based Drug Synergy Prediction Framework for Malignant Diseases Using Weighted Gene-Encoded Drug Embedding"],
    ] },
    5: { name: "Intelligent Control, Embedded AI and Hardware Systems", papers: [
        [123, "Privileged-State Knowledge-Distillation using ANN-Based Digital Calibration for a 12-bit Sigma-Delta ADC"],
        [98, "A Bit-True Fixed-Point Neural Receiver: FPGA Design-Space Characterisation and Over-the-Cable Validation on a Low-Cost SDR"],
        [315, "Shared-DSP QRS Detection and CNN Arrhythmia Classification on a Zynq FPGA"],
        [363, "Sparse PSO PID Controller Design for stable processes with dead time"],
        [360, "A Low-Power and High-Speed NOR-Based 4:2 Compressor for Energy-Efficient VLSI Applications"],
    ] },
};

const s = (time, title, type = "talk", extra) => ({ time, title, type, ...extra });

const DAYS = [
    { label: "Day 1", date: "Mon, 18 Jan", sessions: [
        s("15:00–16:00", "Registration", "break"),
        s("16:00–16:30", "Welcome Session"),
        s("16:30–17:30", "Keynote 1: Prof Nico F. Declercq", "talk", { detail: "Georgia Institute of Technology, Atlanta, USA" }),
        s("18:00–19:00", "Welcome Reception", "break"),
    ] },
    { label: "Day 2", date: "Tue, 19 Jan", sessions: [
        s("09:30–11:00", "Registration", "break"),
        s("11:00–12:00", "Keynote 2: Prof Tim Miller", "talk", { detail: "University of Queensland, Australia" }),
        s("12:00–12:30", "Break", "break"),
        s("12:30–14:00", "Parallel technical sessions", "papers", { themes: [1, 2] }),
        s("14:00–15:00", "Lunch", "break"),
        s("15:00–16:00", "Keynote 3: Prof Jiří Hošek", "talk", { detail: "Brno University of Technology, Czech Republic" }),
        s("16:00–16:30", "Break", "break"),
        s("16:30–17:30", "Parallel technical sessions", "papers", { themes: [3, 4] }),
        s("19:00–21:00", "Gala Dinner", "break"),
    ] },
    { label: "Day 3", date: "Wed, 20 Jan", sessions: [
        s("09:30–11:00", "Registration", "break"),
        s("11:00–12:00", "Panel Discussion on AI in Education"),
        s("12:00–12:30", "Break", "break"),
        s("12:30–14:00", "Technical session", "papers", { themes: [5] }),
        s("14:00–15:00", "Lunch", "break"),
        s("15:00–16:00", "Valedictory Session"),
        s("16:00–16:30", "Farewell Tea", "break"),
    ] },
];

export default function ConferenceProgram() {
    const [active, setActive] = useState(0);

    return (
        <div className="program">
            <div className="program-days" role="group" aria-label="Choose a day">
                {DAYS.map((day, i) => (
                    <button
                        key={day.label}
                        type="button"
                        aria-pressed={i === active}
                        onClick={() => setActive(i)}
                    >
                        {day.label}<br />
                        <small>{day.date}</small>
                    </button>
                ))}
            </div>

            <ol className="program-timeline" key={active}>
                {DAYS[active].sessions.map((item) => (
                    <li key={item.time} className={`is-${item.type}`}>
                        <time>{item.time}</time>
                        <div className="program-card">
                            <strong>{item.title}</strong>
                            {item.detail && <div>{item.detail}</div>}
                            {item.themes?.map((n) => (
                                <details key={n}>
                                    <summary>Theme {n}: {THEMES[n].name}</summary>
                                    <ul>
                                        {THEMES[n].papers.map(([id, title]) => (
                                            <li key={id}>ID {id}: {title}</li>
                                        ))}
                                    </ul>
                                </details>
                            ))}
                        </div>
                    </li>
                ))}
            </ol>

            <p className="program-note">18–20 January 2027, Thapar Institute, Patiala. All times IST.</p>

            <div className="program-actions">
                <a className="btn btn-primary" href={PROGRAM_PDF} target="_blank" rel="noopener noreferrer">
                    View detailed programme (PDF)
                </a>
                <a className="btn btn-outline" href={PROGRAM_PDF} download>
                    Download PDF
                </a>
            </div>
        </div>
    );
}