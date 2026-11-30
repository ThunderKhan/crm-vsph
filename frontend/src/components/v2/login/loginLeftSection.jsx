// Decorative progress-line composition inspired by the documented VSPH
// supporting motif; the original logo artwork remains untouched.
const LoginBrandPanel = () => (
    <aside className="crm-login-brand" aria-hidden="true">
        <svg
            className="crm-login-art"
            viewBox="0 0 560 640"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            focusable="false"
        >
            <g stroke="var(--color-vsph-light-blue)" strokeWidth="1" strokeOpacity=".26">
                {Array.from({ length: 13 }, (_, index) => (
                    <path
                        key={index}
                        d={`M ${-252 + index * 28} -48 L ${-12 + index * 28} 414 L ${416 + index * 28} -48`}
                    />
                ))}
            </g>
            <path d="M -28 -48 L 212 414 L 640 -48"
                stroke="var(--color-vsph-light-blue)" strokeWidth="2" strokeOpacity=".9" />
            <g fill="var(--color-vsph-light-blue)">
                <rect x="420" y="145" width="12" height="12" />
                <rect x="445" y="119" width="9" height="9" opacity=".85" />
                <rect x="465" y="98" width="6" height="6" opacity=".7" />
                <rect x="481" y="81" width="4" height="4" opacity=".6" />
            </g>
        </svg>
        <div className="crm-login-brand-copy">
            <p>Building What's <br />Next.</p>
            <span>VSPH CRM</span>
        </div>
    </aside>
)

export default LoginBrandPanel
