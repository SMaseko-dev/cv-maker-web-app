import './CvMaker.css';
import { useState } from "react";

export default function CvMaker() {
    // === HEADER STATES ===
    const [nameInput, setNameInput] = useState("");
    const [professionalTitleInput, setProfessionalTitleInput] = useState("");
    const [addressInput, setAddressInput] = useState("");
    const [phoneInput, setPhoneInput] = useState("");
    const [emailInput, setEmailInput] = useState("");
    const [objectiveInput, setObjectiveInput] = useState("");

    // === EXPERIENCE STATES ===
    const [nameOfCompanyInput, setNameOfCompanyInput] = useState("");
    const [positionInput, setPositionInput] = useState("");
    const [timelineInput, setTimelineInput] = useState("");

    // === EDUCATION STATES ===
    const [schoolInput, setSchoolInput] = useState("");
    const [qualificationInput, setQualificationInput] = useState("");
    const [dateOfCompletionInput, setDateOfCompletionInput] = useState("");

    // === HANDLERS ===
    const handleNameChange = (e) => setNameInput(e.target.value);
    const handleProfessionalTitleChange = (e) => setProfessionalTitleInput(e.target.value);
    const handleAddressChange = (e) => setAddressInput(e.target.value);
    const handlePhoneChange = (e) => setPhoneInput(e.target.value);
    const handleEmailChange = (e) => setEmailInput(e.target.value);
    const handleObjectiveChange = (e) => setObjectiveInput(e.target.value);

    const handleCompanyNameChange = (e) => setNameOfCompanyInput(e.target.value);
    const handlePositionChange = (e) => setPositionInput(e.target.value);
    const handleTimelineChange = (e) => setTimelineInput(e.target.value);

    const handleSchoolChange = (e) => setSchoolInput(e.target.value);
    const handleQualificationChange = (e) => setQualificationInput(e.target.value);
    const handleDateOfCompletionChange = (e) => setDateOfCompletionInput(e.target.value);

    return (
        <div id="cv-container">
            <div id="input-section">
                
                {/* === HEADER SECTION === */}
                <div id="header-section">
                    <div id="header-top">
                        <p>Heading</p>
                        <button id="header-expand-btn" type="button">Expand</button>
                    </div>

                    <div id="header-inputs">
                        <div className="input-container">
                            <label htmlFor="input-name">Name:</label>
                            <input type="text" id="input-name" name="name" placeholder="Enter your Name" value={nameInput} onChange={handleNameChange} />
                        </div>

                        <div className="input-container">
                            <label htmlFor="input-title">Professional Title:</label>
                            <input type="text" id="input-title" name="professionalTitle" placeholder="Enter your professional title" value={professionalTitleInput} onChange={handleProfessionalTitleChange} />
                        </div>

                        <div className="input-container">
                            <label htmlFor="input-address">Address:</label>
                            <input type="text" id="input-address" name="address" placeholder="Enter your Address" value={addressInput} onChange={handleAddressChange} />
                        </div>

                        <div className="input-container">
                            <label htmlFor="input-phone">Numbers:</label>
                            <input type="text" id="input-phone" name="numbers" placeholder="Enter your phone numbers" value={phoneInput} onChange={handlePhoneChange} />
                        </div>

                        <div className="input-container">
                            <label htmlFor="input-email">Email:</label>
                            <input type="email" id="input-email" name="email" placeholder="Enter your email" value={emailInput} onChange={handleEmailChange} />
                        </div>

                        <div className="input-container">
                            <label htmlFor="input-objective">Objective:</label>
                            <textarea id="input-objective" name="objective" placeholder="Enter your objective" value={objectiveInput} onChange={handleObjectiveChange}></textarea>
                        </div>
                    </div>
                </div>

                {/* === EXPERIENCE SECTION === */}
                <div id="experience-section">
                    <div id="experience-top">
                        <p>Experience</p>
                        <div id="experience-buttons">
                            <button id="experience-add-btn" type="button">Add</button>
                            <button id="experience-expand-btn" type="button">Expand</button>
                        </div>
                    </div>

                    <div id="experience-inputs">
                        <div className="exp-input">
                            <label htmlFor="input-company">Name of Company:</label>
                            <input type="text" id="input-company" name="companyName" placeholder="Enter company name" value={nameOfCompanyInput} onChange={handleCompanyNameChange} />
                        </div>

                        <div className="exp-input">
                            <label htmlFor="input-position">Position:</label>
                            <input type="text" id="input-position" name="position" placeholder="Enter position" value={positionInput} onChange={handlePositionChange} />
                        </div>

                        <div className="exp-input">
                            <label htmlFor="input-timeline">Timeline:</label>
                            <input type="text" id="input-timeline" name="timeline" placeholder="Enter timeline" value={timelineInput} onChange={handleTimelineChange} />
                        </div>
                    </div>
                </div>

                {/* === EDUCATION SECTION === */}
                <div id="education-section">
                    <div id="education-top">
                        <p>Education</p>
                        <div id="education-buttons">
                            <button id="education-add-btn" type="button">Add</button>
                            <button id="education-expand-btn" type="button">Expand</button>
                        </div>
                    </div>

                    <div id="education-inputs">
                        <div className="edu-input">
                            <label htmlFor="input-school">School:</label>
                            <input type="text" id="input-school" name="schoolName" placeholder="Enter name of school" value={schoolInput} onChange={handleSchoolChange} />
                        </div>

                        <div className="edu-input">
                            <label htmlFor="input-qualification">Qualification:</label>
                            <input type="text" id="input-qualification" name="qualification" placeholder="Enter Qualification" value={qualificationInput} onChange={handleQualificationChange} />
                        </div>

                        <div className="edu-input">
                            <label htmlFor="input-completion-date">Date of Completion:</label>
                            <input type="text" id="input-completion-date" name="completionDate" placeholder="Date of completion" value={dateOfCompletionInput} onChange={handleDateOfCompletionChange} />
                        </div>
                    </div>
                </div>
            </div>

            {/* === CV PREVIEW SECTION === */}
            <div id="cv-preview-section">
                <div id="cv-preview-container">
                    <div id="title-container">
                        <h2>{!nameInput ? "Your Name" : nameInput}</h2>
                        <p>{!professionalTitleInput ? "Professional Title" : professionalTitleInput}</p>
                    </div>
                    <div id="contact-information-section">
                        <p>{!addressInput ? "Address" : addressInput}</p>
                        <p>{!phoneInput ? "Phone Number" : phoneInput}</p>
                        <p>{!emailInput ? "Email" : emailInput}</p>
                    </div>
                    <div id="border-line"></div>

                    <div id="objective-section">
                        <div id="title-container">
                            <h2>Objective</h2>
                        </div>
                        <div id="objective-sentence-container">
                            <p>{!objectiveInput ? "This is where your objective will be displayed." : objectiveInput}</p>
                        </div>
                    </div>

                    <div id="border-line"></div>

                    <div id="experience-section">
                        <div id="title-container">
                            <h2>Experience</h2>
                        </div>
                        <div id="experience-card">
                            <p id='company-name'>{!nameOfCompanyInput ? "Company Name" : nameOfCompanyInput}</p>
                            <p id='pos'>{!positionInput ? "Position" : positionInput}</p>
                            <p id='time'>{!timelineInput ? "Timeline" : timelineInput}</p>
                        </div>
                    </div>

                    <div id="border-line"></div>

                    <div id="education-section">
                        <div id="title-container">
                            <h2>Education</h2>
                        </div>
                        <div id="education-card">
                            <p id='school-name'>{!schoolInput ? "School Name" : schoolInput}</p>
                            <p id='qual'>{!qualificationInput ? "Qualification" : qualificationInput}</p>
                            <p id='doc'>{!dateOfCompletionInput ? "Date of Completion" : dateOfCompletionInput}</p>
                        </div>
                    </div> 
                </div>
            </div>
        </div>
    );
}
