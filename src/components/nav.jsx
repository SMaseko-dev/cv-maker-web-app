import './nav.css';

export default function Nav(){
    return (
        <div id="navbar">
            <div id="logo">
                <h1>CV Maker</h1>
            </div>
            <div id="export-section">
                <button id="export-btn">Export as PDF</button>
            </div>
        </div>
    )
}