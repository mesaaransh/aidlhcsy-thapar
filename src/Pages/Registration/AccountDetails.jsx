import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUniversity } from "@fortawesome/free-solid-svg-icons";
import "./AccountDetails.css";

const UPI_ID = "o5bfrz37gff9@idbi";

const bankDetails = [
    { label: "Account Holder", value: "Thapar Institute of Engineering & Technology" },
    { label: "Bank Name", value: "IDBI Bank" },
    { label: "Account Number", value: "0267104000092579", copy: true },
    { label: "IFSC Code", value: "IBKL0000267", copy: true },
    { label: "Account Type", value: "Savings Bank Account" },
    { label: "MICR Code", value: "147259003" },
    { label: "SWIFT Code", value: "IBKLINBB003", copy: true },
];

export default function AccountDetails() {
    const [copied, setCopied] = useState("");

    const copy = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(text);
            setTimeout(() => setCopied(""), 2000);
        } catch {
            setCopied("");
        }
    };

    const copyButton = (label, value) => (
        <button
            type="button"
            className="copy-btn"
            onClick={() => copy(value)}
            aria-label={`Copy ${label}`}
        >
            {copied === value ? "Copied" : "Copy"}
        </button>
    );

    return (
        <div className="reg-section">
            <h2 className="reg-section-title">
                <FontAwesomeIcon icon={faUniversity} />
                Account Details
            </h2>

            <div className="account-grid">
                <dl className="bank-list">
                    {bankDetails.map(({ label, value, copy: canCopy }) => (
                        <div className="bank-row" key={label}>
                            <dt>{label}</dt>
                            <dd>
                                <span>{value}</span>
                                {canCopy && copyButton(label, value)}
                            </dd>
                        </div>
                    ))}
                </dl>

                <figure className="upi-box">
                    <img src="/payment/idbi-upi-qr.png" alt={`IDBI Bank UPI QR code for ${UPI_ID}`} />
                    <figcaption>
                        <span>UPI ID: {UPI_ID}</span>
                        {copyButton("UPI ID", UPI_ID)}
                    </figcaption>
                </figure>
            </div>

            <p className="payment-remark">
                Please mention <strong>AIDL-HCSY 2027</strong> and your <strong>Paper ID</strong> in
                the transaction remarks, wherever possible.
            </p>
        </div>
    );
}