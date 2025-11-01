

interface ButtonProps {
    type?: 'button' | 'reset' | 'submit' ;
    text: string;
    onClick?: () => void;
    // ?=optional void=notghing
    disabled?: boolean;
}

// type='button'=default is button
function Button({type='button', text, onClick, disabled}:ButtonProps) {
    return (
        <div>
    <button type={type} disabled={disabled && disabled} onClick={onClick && onClick}>
        {/* is javascript/if disable is true it true if faulse it will ignore */}
        {text}
    </button>
    </div>
    )
}

export default Button;