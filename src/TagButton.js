import "./TagButtonStyle.css";

export default function Tagbutton({title, children}){
    return(
        <button className="tagButton">
            {title}
            {children}
            </button>
    )
}