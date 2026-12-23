import "./Registration.css";
import PageHero from "../../Components/Common/PageHero";
import SponsorsBar from "../../Components/Common/SponsorsBar";
import AccountDetails from "./AccountDetails";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faExclamationTriangle,
    faClipboardList,
} from "@fortawesome/free-solid-svg-icons";

const REGISTRATION_FORM = "https://forms.gle/a8vuJTufvQkAdnc98";

const registrationFees = [
    {
        category: "Regular Author Academician",
        rows: [
            { membership: "IEEE", inr: "INR 8,000 + 18% GST = INR 9,440", usd: "240" },
            { membership: "Non-IEEE", inr: "INR 9,000 + 18% GST = INR 10,620", usd: "300" },
        ],
    },
    {
        category: "Regular Author from Industry",
        rows: [
            { membership: "IEEE", inr: "INR 9,000 + 18% GST = INR 10,620", usd: "240" },
            { membership: "Non-IEEE", inr: "INR 10,000 + 18% GST = INR 11,800", usd: "300" },
        ],
    },
    {
        category: "Regular Author Student",
        rows: [
            { membership: "IEEE", inr: "INR 6,000 + 18% GST = INR 7,080", usd: "160" },
            { membership: "Non-IEEE", inr: "INR 7,500 + 18% GST = INR 8,850", usd: "200" },
        ],
    },
    {
        category: "Only Attending or Accompanying",
        rows: [
            { membership: "N/A", inr: "INR 3,000 + 18% GST = INR 3,540", usd: "100" },
        ],
    },
];

export default function Registration() {
    return (
        <div className="registration-page">
            <PageHero
                title="Registration"
                subtitle="Conference Registration Details & Fees"
                backgroundImage="/header/2.jpg"
            />

            <div className="page">
                {/* ═══ Submit Paper Button ═══ */}
                <div className="submit-paper-wrapper" style={{ flexWrap: "wrap", gap: 16 }}>
                    <a
                        href="https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2FAIDLHCSY2027%2FSubmission%2FManage"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="submit-paper-btn"
                    >
                        <FontAwesomeIcon icon={faClipboardList} />
                        Submit Paper
                    </a>
                    {/* <a
                        href={REGISTRATION_FORM}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="submit-paper-btn"
                    >
                        <FontAwesomeIcon icon={faClipboardList} />
                        Fill registration form
                    </a> */}
                </div>

                {/* ═══ Registration Fee ═══ */}
                <div className="reg-section">
                    <h2 className="reg-section-title">
                        <FontAwesomeIcon icon={faClipboardList} />
                        Registration Fee
                    </h2>

                    <div className="fee-table-wrapper">
                        <table className="fee-table">
                            <thead>
                                <tr>
                                    <th>Registration Category</th>
                                    <th>Membership</th>
                                    <th>Registration Fees (INR)</th>
                                    <th>Registration Fees (USD)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {registrationFees.map((group, gi) =>
                                    group.rows.map((row, ri) => (
                                        <tr key={`${gi}-${ri}`}>
                                            {ri === 0 && (
                                                <td
                                                    rowSpan={group.rows.length}
                                                    className="category-cell"
                                                >
                                                    {group.category}
                                                </td>
                                            )}
                                            <td className="membership-cell">{row.membership}</td>
                                            <td>{row.inr}</td>
                                            <td className="usd-cell">{row.usd}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <p style={{ marginTop: 20, marginBottom: 0 }}>
                        There is no early-bird discount. These fees apply throughout the registration period.
                    </p>
                </div>

                {/* ═══ Account Details ═══ */}
                <AccountDetails />

                {/* ═══ Registration Form ═══ */}
                <div className="reg-section" style={{ textAlign: "center", border: "2px solid var(--primary)" }}>
                    <h2 className="reg-section-title" style={{ justifyContent: "center" }}>
                        <FontAwesomeIcon icon={faClipboardList} />
                        Registration Form
                    </h2>
                    <p style={{ marginBottom: 24 }}>
                        Paid the fee? Fill in the form and upload your proof of payment by <strong>28 December 2026</strong>.
                    </p>
                    <a
                        href={REGISTRATION_FORM}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="submit-paper-btn"
                    >
                        <FontAwesomeIcon icon={faClipboardList} />
                        Fill registration form
                    </a>
                </div>

                {/* ═══ Registration Procedure ═══ */}
                <div className="reg-section">
                    <h2 className="reg-section-title">
                        <FontAwesomeIcon icon={faClipboardList} />
                        Registration Procedure
                    </h2>

                    <div className="procedure-content">
                        <p>
                            Authors are requested to complete registration by <strong>28 December 2026</strong>.
                        </p>

                        <div className="procedure-steps">
                            <div className="procedure-step">
                                <span className="procedure-num">1</span>
                                <p>Pay the applicable fee by bank transfer or UPI QR code. Mention <strong>AIDL-HCSY 2027</strong> and your <strong>Paper ID</strong> in the remarks, wherever possible.</p>
                            </div>
                            <div className="procedure-step">
                                <span className="procedure-num">2</span>
                                <p>
                                    Fill in the{" "}
                                    <a href={REGISTRATION_FORM} target="_blank" rel="noopener noreferrer">
                                        online registration form
                                    </a>{" "}
                                    and upload your proof of payment.
                                </p>
                            </div>
                            <div className="procedure-step">
                                <span className="procedure-num">3</span>
                                <p>For the IEEE member fee, you must hold a valid IEEE membership and upload proof of it in the same form.</p>
                            </div>
                            <div className="procedure-step">
                                <span className="procedure-num">4</span>
                                <p>Registration is complete only after your payment and submitted form are verified.</p>
                            </div>
                        </div>

                        <div className="procedure-note">
                            <FontAwesomeIcon icon={faExclamationTriangle} />
                            <p>At least <strong>one author</strong> per accepted paper must register with a <strong>full registration</strong> and present the paper at the conference. Inclusion in the final proceedings and submission for consideration in IEEE Xplore® are subject to registration, presentation and IEEE publication requirements.</p>
                        </div>

                        <p style={{ marginTop: 20, marginBottom: 0 }}>
                            For any assistance, contact <a href="mailto:aidlhcsy-ieee@thapar.edu">aidlhcsy-ieee@thapar.edu</a>.
                        </p>
                    </div>
                </div>
            </div>
            <SponsorsBar />
        </div>
    );
}