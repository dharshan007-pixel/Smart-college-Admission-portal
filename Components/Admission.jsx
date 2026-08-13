
import React, { useState } from "react";
import {
  FaGraduationCap,
  FaFileAlt,
  FaUser,
  FaBook,
  FaFileUpload,
  FaClipboardCheck,
  FaArrowLeft,
  FaArrowRight,
  FaCamera,
  FaIdCard,
  FaCheckCircle,
  FaTimes,
  FaPaperPlane,
  FaPrint,
  FaDownload,
  FaPlus,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCreditCard,
  FaInfoCircle,
  FaSignature,
  FaFile,
} from "react-icons/fa";


function Admission() {
  const totalSteps = 5;

  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState("");

  const [formData, setFormData] = useState({
    personal: {
      fullName: "",
      fatherName: "",
      motherName: "",
      dob: "",
      gender: "",
      category: "",
      nationality: "Indian",
      religion: "",
      address: "",
      email: "",
      phone: "",
      altPhone: "",
    },

    academic: {
      sscSchool: "",
      sscBoard: "",
      sscYear: "",
      sscPercentage: "",
      sscRollNo: "",
      hscSchool: "",
      hscBoard: "",
      hscYear: "",
      hscPercentage: "",
      entrance: "no",
      entranceExam: "",
    },

    course: {
      course: "",
      duration: "3",
      mode: "regular",
      hostel: "no",
      preference: "",
    },

    documents: {
      photo: null,
      signature: null,
      sscMarksheet: null,
      aadhar: null,
      community: null,
      transfer: null,
      declaration: false,
    },

    payment: {
      paymentMethod: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      nameOnCard: "",
    },
  });

  const courses = {
    cse: "Computer Science & Engineering",
    ece: "Electronics & Communication Engineering",
    eee: "Electrical & Electronics Engineering",
    mech: "Mechanical Engineering",
    civil: "Civil Engineering",
    it: "Information Technology",
    auto: "Automobile Engineering",
    chem: "Chemical Engineering",
    textile: "Textile Technology",
  };

  const updateField = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const validateStep = () => {
    const p = formData.personal;
    const a = formData.academic;
    const c = formData.course;
    const d = formData.documents;
    const pay = formData.payment;

    if (currentStep === 1) {
      if (
        !p.fullName ||
        !p.fatherName ||
        !p.motherName ||
        !p.dob ||
        !p.gender ||
        !p.category ||
        !p.address ||
        !p.email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email) ||
        !/^[0-9]{10}$/.test(p.phone)
      ) {
        alert("Please fill all required personal information correctly.");
        return false;
      }
    }

    if (currentStep === 2) {
      if (
        !a.sscSchool ||
        !a.sscBoard ||
        !a.sscYear ||
        !a.sscPercentage ||
        !a.sscRollNo
      ) {
        alert("Please complete all required academic details.");
        return false;
      }

      if (a.sscPercentage < 35 || a.sscPercentage > 100) {
        alert("10th percentage must be between 35 and 100.");
        return false;
      }
    }

    if (currentStep === 3) {
      if (!c.course) {
        alert("Please select a course.");
        return false;
      }
    }

    if (currentStep === 4) {
      if (!d.declaration) {
        alert("Please accept the declaration.");
        return false;
      }
    }

    if (currentStep === 5) {
      if (
        !pay.paymentMethod ||
        !pay.cardNumber ||
        pay.cardNumber.replace(/\s/g, "").length !== 16 ||
        !pay.expiry ||
        !pay.cvv ||
        pay.cvv.length !== 3 ||
        !pay.nameOnCard
      ) {
        alert("Please enter valid payment details.");
        return false;
      }
    }

    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;

    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePhone = (section, field, value) => {
    const number = value.replace(/\D/g, "").substring(0, 10);
    updateField(section, field, number);
  };

  const handleCard = (value) => {
    const number = value.replace(/\D/g, "").substring(0, 16);
    const formatted = number.match(/.{1,4}/g)?.join(" ") || "";

    updateField("payment", "cardNumber", formatted);
  };

  const handleCVV = (value) => {
    updateField(
      "payment",
      "cvv",
      value.replace(/\D/g, "").substring(0, 3)
    );
  };

  const handleFile = (field, file) => {
    if (!file) return;

    const isImage = ["image/jpeg", "image/png", "image/jpg"].includes(
      file.type
    );

    const isPDF = file.type === "application/pdf";

    if (!isImage && !isPDF) {
      alert("Only JPG, PNG and PDF files are allowed.");
      return;
    }

    const maxSize =
      field === "photo" || field === "signature"
        ? 200 * 1024
        : 2 * 1024 * 1024;

    if (file.size > maxSize) {
      alert(
        `File size must be less than ${
          field === "photo" || field === "signature" ? "200KB" : "2MB"
        }.`
      );
      return;
    }

    updateField("documents", field, file);
  };

  const removeFile = (field) => {
    updateField("documents", field, null);
  };

  const submitApplication = () => {
    if (!validateStep()) return;

    const id = Math.floor(100000 + Math.random() * 900000);

    const finalData = {
      ...formData,
      applicationId: `ZHAHI2026-${id}`,
      submittedAt: new Date().toISOString(),
      status: "submitted",
    };

    localStorage.setItem(
      `zhahi_application_${id}`,
      JSON.stringify(finalData)
    );

    setApplicationId(id);
    setSubmitted(true);
  };

  const printApplication = () => {
    window.print();
  };

  const downloadReceipt = () => {
    const receipt = `
ZHAHI SMART COLLEGE
==============================

ADMISSION APPLICATION RECEIPT

Application ID: ZHAHI2026-${applicationId}
Date: ${new Date().toLocaleDateString()}

APPLICANT INFORMATION
------------------------------
Name: ${formData.personal.fullName}
Father: ${formData.personal.fatherName}
Mother: ${formData.personal.motherName}
DOB: ${formData.personal.dob}
Gender: ${formData.personal.gender}
Category: ${formData.personal.category}
Email: ${formData.personal.email}
Phone: ${formData.personal.phone}
Address: ${formData.personal.address}

ACADEMIC INFORMATION
------------------------------
10th School: ${formData.academic.sscSchool}
10th Board: ${formData.academic.sscBoard}
10th Year: ${formData.academic.sscYear}
10th Percentage: ${formData.academic.sscPercentage}%

COURSE INFORMATION
------------------------------
Course: ${courses[formData.course.course]}
Duration: ${formData.course.duration} Years
Mode: ${
      formData.course.mode === "regular"
        ? "Regular"
        : "Part-time"
    }
Hostel: ${
      formData.course.hostel === "yes"
        ? "Required"
        : "Not Required"
    }

PAYMENT
------------------------------
Application Fee: ₹500
Payment Status: Paid
Payment Method: ${formData.payment.paymentMethod}

==============================
ZHAHI Smart College
Tamil Nadu, India

This is a computer generated receipt.
`;

    const blob = new Blob([receipt], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `ZHAHI_Application_${applicationId}.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const newApplication = () => {
    window.location.reload();
  };

  const renderFileUpload = (field, icon, title, note) => {
    const file = formData.documents[field];

    return (
      <div className="form-group">
        <label className="file-upload">
          {icon}
          <p>{title}</p>
          <small>{note}</small>

          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={(e) =>
              handleFile(field, e.target.files[0])
            }
          />
        </label>

        {file && (
          <div className="uploaded-file">
            <span>
              <FaCheckCircle /> {file.name}
            </span>

            <button
              type="button"
              onClick={() => removeFile(field)}
            >
              <FaTimes />
            </button>
          </div>
        )}
      </div>
    );
  };

  if (submitted) {
    return (
      <div className="admission-page">
        <div className="container">
          <div className="success-message">
            <FaCheckCircle className="success-icon" />

            <h2>Application Submitted Successfully!</h2>

            <p>
              <FaEnvelope /> Your application has been
              submitted successfully.
            </p>

            <p>
              Your Application ID:
              <strong>
                ZHAHI2026-{applicationId}
              </strong>
            </p>

            <div className="next-steps">
              <h4>Next Steps</h4>

              <ol>
                <li>
                  Our admission team will review your
                  application.
                </li>
                <li>
                  You will receive an admission decision
                  within 5-7 working days.
                </li>
                <li>
                  If selected, you will receive further
                  admission instructions.
                </li>
                <li>
                  Keep your application ID for future
                  reference.
                </li>
              </ol>
            </div>

            <div className="success-buttons">
              <button
                className="btn btn-submit"
                onClick={printApplication}
              >
                <FaPrint /> Print Application
              </button>

              <button
                className="btn btn-next"
                onClick={downloadReceipt}
              >
                <FaDownload /> Download Receipt
              </button>

              <button
                className="btn btn-prev"
                onClick={newApplication}
              >
                <FaPlus /> New Application
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admission-page">

      <div className="container">

        {/* HEADER */}

        <div className="header">

          <div className="college-logo-container">

            <div className="college-logo">
              <FaGraduationCap />
            </div>

            <div className="college-text">
              <h1>ZHAHI Smart College</h1>

              <h2>
                Online Admission Portal
              </h2>

              <p>
                "Excellence in Technical Education"
              </p>
            </div>

          </div>

          <div className="form-title">
            <h2>
              <FaFileAlt />
              Online Admission Application Form
            </h2>
          </div>

        </div>

        {/* PROGRESS */}

        <div className="progress-container">

          <div className="progress-steps">

            <div
              className="progress-bar"
              style={{
                width: `${
                  ((currentStep - 1) /
                    (totalSteps - 1)) *
                  100
                }%`,
              }}
            />

            {[
              "Personal Info",
              "Academic Details",
              "Course Selection",
              "Documents",
              "Review & Submit",
            ].map((label, index) => {

              const step = index + 1;

              return (
                <div
                  key={step}
                  className={`step ${
                    currentStep === step
                      ? "active"
                      : currentStep > step
                      ? "completed"
                      : ""
                  }`}
                >
                  <span>{step}</span>
                  <div className="step-label">
                    {label}
                  </div>
                </div>
              );
            })}

          </div>

        </div>

        {/* FORM */}

        <div className="form-container">

          {/* STEP 1 */}

          {currentStep === 1 && (
            <section>

              <h3 className="section-title">
                <FaUser />
                Personal Information
              </h3>

              <div className="form-grid">

                <div className="form-group">
                  <label>Full Name *</label>

                  <input
                    value={formData.personal.fullName}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "fullName",
                        e.target.value
                      )
                    }
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label>Father's Name *</label>

                  <input
                    value={formData.personal.fatherName}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "fatherName",
                        e.target.value
                      )
                    }
                    placeholder="Enter father's name"
                  />
                </div>

                <div className="form-group">
                  <label>Mother's Name *</label>

                  <input
                    value={formData.personal.motherName}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "motherName",
                        e.target.value
                      )
                    }
                    placeholder="Enter mother's name"
                  />
                </div>

                <div className="form-group">
                  <label>Date of Birth *</label>

                  <input
                    type="date"
                    value={formData.personal.dob}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "dob",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Gender *</label>

                  <select
                    value={formData.personal.gender}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "gender",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Gender
                    </option>
                    <option value="male">
                      Male
                    </option>
                    <option value="female">
                      Female
                    </option>
                    <option value="other">
                      Other
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Category *</label>

                  <select
                    value={formData.personal.category}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "category",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Category
                    </option>
                    <option value="general">
                      General
                    </option>
                    <option value="bc">
                      BC
                    </option>
                    <option value="mbc">
                      MBC
                    </option>
                    <option value="sc">
                      SC
                    </option>
                    <option value="st">
                      ST
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Nationality *</label>

                  <input
                    value="Indian"
                    readOnly
                  />
                </div>

                <div className="form-group">
                  <label>Religion</label>

                  <select
                    value={formData.personal.religion}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "religion",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Religion
                    </option>
                    <option value="hindu">
                      Hindu
                    </option>
                    <option value="muslim">
                      Muslim
                    </option>
                    <option value="christian">
                      Christian
                    </option>
                    <option value="other">
                      Other
                    </option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label>Permanent Address *</label>

                  <textarea
                    rows="3"
                    value={formData.personal.address}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "address",
                        e.target.value
                      )
                    }
                    placeholder="Enter your complete address"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>

                  <input
                    type="email"
                    value={formData.personal.email}
                    onChange={(e) =>
                      updateField(
                        "personal",
                        "email",
                        e.target.value
                      )
                    }
                    placeholder="example@gmail.com"
                  />
                </div>

                <div className="form-group">
                  <label>Mobile Number *</label>

                  <input
                    value={formData.personal.phone}
                    onChange={(e) =>
                      handlePhone(
                        "personal",
                        "phone",
                        e.target.value
                      )
                    }
                    placeholder="10-digit mobile number"
                  />
                </div>

                <div className="form-group">
                  <label>Alternate Phone</label>

                  <input
                    value={formData.personal.altPhone}
                    onChange={(e) =>
                      handlePhone(
                        "personal",
                        "altPhone",
                        e.target.value
                      )
                    }
                  />
                </div>

              </div>

              <div className="button-container">
                <div />

                <button
                  className="btn btn-next"
                  onClick={nextStep}
                >
                  Next <FaArrowRight />
                </button>
              </div>

            </section>
          )}

          {/* STEP 2 */}

          {currentStep === 2 && (
            <section>

              <h3 className="section-title">
                <FaGraduationCap />
                Academic Details
              </h3>

              <div className="form-grid">

                <div className="form-group">
                  <label>10th School Name *</label>

                  <input
                    value={formData.academic.sscSchool}
                    onChange={(e) =>
                      updateField(
                        "academic",
                        "sscSchool",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="form-group">
                  <label>10th Board *</label>

                  <select
                    value={formData.academic.sscBoard}
                    onChange={(e) =>
                      updateField(
                        "academic",
                        "sscBoard",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Board
                    </option>
                    <option value="state">
                      State Board
                    </option>
                    <option value="cbse">
                      CBSE
                    </option>
                    <option value="icse">
                      ICSE
                    </option>
                    <option value="other">
                      Other
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label>10th Passing Year *</label>

                  <select
                    value={formData.academic.sscYear}
                    onChange={(e) =>
                      updateField(
                        "academic",
                        "sscYear",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Year
                    </option>

                    {Array.from(
                      { length: 11 },
                      (_, i) =>
                        new Date().getFullYear() - i
                    ).map((year) => (
                      <option
                        key={year}
                        value={year}
                      >
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>10th Percentage *</label>

                  <input
                    type="number"
                    min="35"
                    max="100"
                    value={
                      formData.academic.sscPercentage
                    }
                    onChange={(e) =>
                      updateField(
                        "academic",
                        "sscPercentage",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="form-group">
                  <label>10th Roll Number *</label>

                  <input
                    value={formData.academic.sscRollNo}
                    onChange={(e) =>
                      updateField(
                        "academic",
                        "sscRollNo",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="form-group">
                  <label>12th School Name</label>

                  <input
                    value={formData.academic.hscSchool}
                    onChange={(e) =>
                      updateField(
                        "academic",
                        "hscSchool",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="form-group">
                  <label>12th Board</label>

                  <select
                    value={formData.academic.hscBoard}
                    onChange={(e) =>
                      updateField(
                        "academic",
                        "hscBoard",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Board
                    </option>
                    <option value="state">
                      State Board
                    </option>
                    <option value="cbse">
                      CBSE
                    </option>
                    <option value="icse">
                      ICSE
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label>12th Percentage</label>

                  <input
                    type="number"
                    value={
                      formData.academic.hscPercentage
                    }
                    onChange={(e) =>
                      updateField(
                        "academic",
                        "hscPercentage",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="form-group full-width">
                  <label>
                    Have you appeared for TNEA or
                    another entrance exam?
                  </label>

                  <div className="radio-group">

                    <label>
                      <input
                        type="radio"
                        checked={
                          formData.academic.entrance ===
                          "yes"
                        }
                        onChange={() =>
                          updateField(
                            "academic",
                            "entrance",
                            "yes"
                          )
                        }
                      />
                      Yes
                    </label>

                    <label>
                      <input
                        type="radio"
                        checked={
                          formData.academic.entrance ===
                          "no"
                        }
                        onChange={() =>
                          updateField(
                            "academic",
                            "entrance",
                            "no"
                          )
                        }
                      />
                      No
                    </label>

                  </div>
                </div>

                {formData.academic.entrance ===
                  "yes" && (
                  <div className="form-group full-width">

                    <label>
                      Entrance Exam Details
                    </label>

                    <input
                      value={
                        formData.academic.entranceExam
                      }
                      onChange={(e) =>
                        updateField(
                          "academic",
                          "entranceExam",
                          e.target.value
                        )
                      }
                      placeholder="TNEA, JEE, etc."
                    />

                  </div>
                )}

              </div>

              <div className="button-container">

                <button
                  className="btn btn-prev"
                  onClick={previousStep}
                >
                  <FaArrowLeft />
                  Previous
                </button>

                <button
                  className="btn btn-next"
                  onClick={nextStep}
                >
                  Next
                  <FaArrowRight />
                </button>

              </div>

            </section>
          )}

          {/* STEP 3 */}

          {currentStep === 3 && (
            <section>

              <h3 className="section-title">
                <FaBook />
                Course Selection
              </h3>

              <div className="form-grid">

                <div className="form-group full-width">

                  <label>
                    Select Preferred Course *
                  </label>

                  <select
                    value={formData.course.course}
                    onChange={(e) =>
                      updateField(
                        "course",
                        "course",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Course
                    </option>

                    {Object.entries(courses).map(
                      ([key, value]) => (
                        <option
                          key={key}
                          value={key}
                        >
                          {value}
                        </option>
                      )
                    )}

                  </select>

                </div>

                <div className="form-group full-width">

                  <label>Course Duration *</label>

                  <div className="radio-group">

                    <label>
                      <input
                        type="radio"
                        checked={
                          formData.course.duration ===
                          "3"
                        }
                        onChange={() =>
                          updateField(
                            "course",
                            "duration",
                            "3"
                          )
                        }
                      />
                      3 Years - Regular Diploma
                    </label>

                    <label>
                      <input
                        type="radio"
                        checked={
                          formData.course.duration ===
                          "2"
                        }
                        onChange={() =>
                          updateField(
                            "course",
                            "duration",
                            "2"
                          )
                        }
                      />
                      2 Years - Lateral Entry
                    </label>

                  </div>

                </div>

                <div className="form-group full-width">

                  <label>Mode of Study *</label>

                  <div className="radio-group">

                    <label>
                      <input
                        type="radio"
                        checked={
                          formData.course.mode ===
                          "regular"
                        }
                        onChange={() =>
                          updateField(
                            "course",
                            "mode",
                            "regular"
                          )
                        }
                      />
                      Regular (Full-time)
                    </label>

                    <label>
                      <input
                        type="radio"
                        checked={
                          formData.course.mode ===
                          "part"
                        }
                        onChange={() =>
                          updateField(
                            "course",
                            "mode",
                            "part"
                          )
                        }
                      />
                      Part-time
                    </label>

                  </div>

                </div>

                <div className="form-group full-width">

                  <label>
                    Hostel Accommodation Required?
                  </label>

                  <div className="radio-group">

                    <label>
                      <input
                        type="radio"
                        checked={
                          formData.course.hostel ===
                          "yes"
                        }
                        onChange={() =>
                          updateField(
                            "course",
                            "hostel",
                            "yes"
                          )
                        }
                      />
                      Yes
                    </label>

                    <label>
                      <input
                        type="radio"
                        checked={
                          formData.course.hostel ===
                          "no"
                        }
                        onChange={() =>
                          updateField(
                            "course",
                            "hostel",
                            "no"
                          )
                        }
                      />
                      No
                    </label>

                  </div>

                </div>

                <div className="form-group full-width">

                  <label>
                    Additional Preferences
                  </label>

                  <textarea
                    rows="3"
                    value={
                      formData.course.preference
                    }
                    onChange={(e) =>
                      updateField(
                        "course",
                        "preference",
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>

              <div className="button-container">

                <button
                  className="btn btn-prev"
                  onClick={previousStep}
                >
                  <FaArrowLeft />
                  Previous
                </button>

                <button
                  className="btn btn-next"
                  onClick={nextStep}
                >
                  Next
                  <FaArrowRight />
                </button>

              </div>

            </section>
          )}

          {/* STEP 4 */}

          {currentStep === 4 && (
            <section>

              <h3 className="section-title">
                <FaFileUpload />
                Document Upload
              </h3>

              <div className="form-grid">

                {renderFileUpload(
                  "photo",
                  <FaCamera />,
                  "Passport Size Photo",
                  "JPEG/PNG, Max 200KB"
                )}

                {renderFileUpload(
                  "signature",
                  <FaSignature />,
                  "Scanned Signature",
                  "JPEG/PNG, Max 200KB"
                )}

                {renderFileUpload(
                  "sscMarksheet",
                  <FaFile />,
                  "10th Marksheet",
                  "PDF/JPEG/PNG, Max 2MB"
                )}

                {renderFileUpload(
                  "aadhar",
                  <FaIdCard />,
                  "Aadhar Card",
                  "PDF/JPEG/PNG, Max 2MB"
                )}

                {renderFileUpload(
                  "community",
                  <FaFile />,
                  "Community Certificate",
                  "For SC/ST/OBC"
                )}

                {renderFileUpload(
                  "transfer",
                  <FaFile />,
                  "Transfer Certificate",
                  "If available"
                )}

                <div className="form-group full-width">

                  <label className="declaration">

                    <input
                      type="checkbox"
                      checked={
                        formData.documents.declaration
                      }
                      onChange={(e) =>
                        updateField(
                          "documents",
                          "declaration",
                          e.target.checked
                        )
                      }
                    />

                    <span>
                      <strong>Declaration:</strong>{" "}
                      I hereby declare that all
                      information provided by me is
                      true and correct to the best of
                      my knowledge.
                    </span>

                  </label>

                </div>

              </div>

              <div className="button-container">

                <button
                  className="btn btn-prev"
                  onClick={previousStep}
                >
                  <FaArrowLeft />
                  Previous
                </button>

                <button
                  className="btn btn-next"
                  onClick={nextStep}
                >
                  Review
                  <FaArrowRight />
                </button>

              </div>

            </section>
          )}

          {/* STEP 5 */}

          {currentStep === 5 && (
            <section>

              <h3 className="section-title">
                <FaClipboardCheck />
                Review & Submit
              </h3>

              <div className="review-box">

                <h4>Application Summary</h4>

                <div className="review-grid">

                  <div>
                    <h5>Personal Information</h5>

                    <p>
                      <strong>Name:</strong>{" "}
                      {formData.personal.fullName}
                    </p>

                    <p>
                      <strong>Father:</strong>{" "}
                      {formData.personal.fatherName}
                    </p>

                    <p>
                      <strong>DOB:</strong>{" "}
                      {formData.personal.dob}
                    </p>

                    <p>
                      <strong>Email:</strong>{" "}
                      {formData.personal.email}
                    </p>

                    <p>
                      <strong>Phone:</strong>{" "}
                      {formData.personal.phone}
                    </p>

                  </div>

                  <div>

                    <h5>Academic Details</h5>

                    <p>
                      <strong>School:</strong>{" "}
                      {formData.academic.sscSchool}
                    </p>

                    <p>
                      <strong>Board:</strong>{" "}
                      {formData.academic.sscBoard}
                    </p>

                    <p>
                      <strong>Percentage:</strong>{" "}
                      {formData.academic.sscPercentage}%
                    </p>

                    <p>
                      <strong>Year:</strong>{" "}
                      {formData.academic.sscYear}
                    </p>

                  </div>

                </div>

                <div className="course-review">

                  <h5>Course Selection</h5>

                  <p>
                    <strong>Course:</strong>{" "}
                    {courses[
                      formData.course.course
                    ] || "Not selected"}
                  </p>

                  <p>
                    <strong>Duration:</strong>{" "}
                    {formData.course.duration} Years
                  </p>

                  <p>
                    <strong>Mode:</strong>{" "}
                    {formData.course.mode}
                  </p>

                  <p>
                    <strong>Hostel:</strong>{" "}
                    {formData.course.hostel === "yes"
                      ? "Required"
                      : "Not Required"}
                  </p>

                </div>

              </div>

              <div className="fee-structure">

                <h4>
                  <FaCreditCard />
                  Payment Details
                </h4>

                <div className="fee-item">
                  <span>Application Fee</span>
                  <strong>₹500</strong>
                </div>

                <div className="fee-item">
                  <span>Payment Status</span>
                  <strong className="pending">
                    Pending
                  </strong>
                </div>

                <p className="payment-note">
                  <FaInfoCircle />
                  Application fee is non-refundable.
                </p>

              </div>

              <div className="form-grid">

                <div className="form-group full-width">

                  <label>
                    Payment Method *
                  </label>

                  <select
                    value={
                      formData.payment.paymentMethod
                    }
                    onChange={(e) =>
                      updateField(
                        "payment",
                        "paymentMethod",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Payment Method
                    </option>
                    <option value="credit">
                      Credit Card
                    </option>
                    <option value="debit">
                      Debit Card
                    </option>
                    <option value="netbanking">
                      Net Banking
                    </option>
                    <option value="upi">
                      UPI
                    </option>
                  </select>

                </div>

                <div className="form-group">

                  <label>Card Number *</label>

                  <input
                    value={
                      formData.payment.cardNumber
                    }
                    onChange={(e) =>
                      handleCard(e.target.value)
                    }
                    placeholder="1234 5678 9012 3456"
                  />

                </div>

                <div className="form-group">

                  <label>Expiry Date *</label>

                  <input
                    type="month"
                    value={
                      formData.payment.expiry
                    }
                    onChange={(e) =>
                      updateField(
                        "payment",
                        "expiry",
                        e.target.value
                      )
                    }
                  />

                </div>

                <div className="form-group">

                  <label>CVV *</label>

                  <input
                    type="password"
                    value={
                      formData.payment.cvv
                    }
                    onChange={(e) =>
                      handleCVV(e.target.value)
                    }
                    maxLength="3"
                    placeholder="123"
                  />

                </div>

                <div className="form-group full-width">

                  <label>Name on Card *</label>

                  <input
                    value={
                      formData.payment.nameOnCard
                    }
                    onChange={(e) =>
                      updateField(
                        "payment",
                        "nameOnCard",
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>

              <div className="button-container">

                <button
                  className="btn btn-prev"
                  onClick={previousStep}
                >
                  <FaArrowLeft />
                  Previous
                </button>

                <button
                  className="btn btn-submit"
                  onClick={submitApplication}
                >
                  Submit Application
                  <FaPaperPlane />
                </button>

              </div>

            </section>
          )}

        </div>

        {/* FOOTER */}

        <footer className="footer">

          <p>
            <FaMapMarkerAlt /> ZHAHI Smart College |
            Tamil Nadu, India
          </p>

          <p>
            <FaEnvelope /> Email:
            admissions@zhahi.edu.in
            {" | "}
            <FaPhone /> Phone: +91 XXXXX XXXXX
          </p>

          <p>
            © 2026 ZHAHI Smart College.
            All Rights Reserved.
          </p>

        </footer>

      </div>

    </div>
  );
}

export default Admission;
