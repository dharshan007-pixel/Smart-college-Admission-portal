from fastapi import (
    FastAPI,
    Depends,
    Form,
    UploadFile,
    File,
    HTTPException
)

from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import os
import shutil

import models
import crud

from database import engine, get_db


# Create database tables
models.Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Zhahi Smart College Admission API",
    version="1.0"
)


# --------------------------------
# CORS
# --------------------------------

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]
)


# --------------------------------
# Upload folder
# --------------------------------

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


# --------------------------------
# HOME
# --------------------------------

@app.get("/")
def home():

    return {
        "message": "Welcome to Zhahi Smart College Admission Portal"
    }


# --------------------------------
# SUBMIT APPLICATION
# --------------------------------

@app.post("/submit-application")
async def submit_application(

    name: str = Form(...),

    email: str = Form(...),

    phone: str = Form(...),

    dob: str = Form(...),

    gender: str = Form(...),

    course: str = Form(...),

    address: str = Form(...),

    file: UploadFile = File(...),

    db: Session = Depends(get_db)

):

    try:

        # File path
        file_path = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        # Save uploaded file
        with open(file_path, "wb") as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        # Save student into database
        student = crud.create_student(

            db,

            name,

            email,

            phone,

            dob,

            gender,

            course,

            address,

            file.filename,

            file_path
        )

        return {

            "message":
            "Application submitted successfully",

            "application_id":
            student.id,

            "status":
            student.status
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# --------------------------------
# GET ALL APPLICATIONS
# --------------------------------

@app.get("/applications")
def applications(
    db: Session = Depends(get_db)
):

    return crud.get_students(db)


# --------------------------------
# GET SINGLE APPLICATION
# --------------------------------

@app.get("/applications/{student_id}")
def application(

    student_id: int,

    db: Session = Depends(get_db)

):

    student = crud.get_student(
        db,
        student_id
    )

    if not student:

        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    return student


# --------------------------------
# APPROVE APPLICATION
# --------------------------------

@app.put("/applications/{student_id}/approve")
def approve_application(

    student_id: int,

    db: Session = Depends(get_db)

):

    student = crud.get_student(
        db,
        student_id
    )

    if not student:

        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    student.status = "Approved"

    db.commit()

    db.refresh(student)

    return {

        "message":
        "Application approved",

        "status":
        student.status
    }


# --------------------------------
# REJECT APPLICATION
# --------------------------------

@app.put("/applications/{student_id}/reject")
def reject_application(

    student_id: int,

    db: Session = Depends(get_db)

):

    student = crud.get_student(
        db,
        student_id
    )

    if not student:

        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    student.status = "Rejected"

    db.commit()

    db.refresh(student)

    return {

        "message":
        "Application rejected",

        "status":
        student.status
    }


# --------------------------------
# DELETE APPLICATION
# --------------------------------

@app.delete("/applications/{student_id}")
def delete_application(

    student_id: int,

    db: Session = Depends(get_db)

):

    success = crud.delete_student(
        db,
        student_id
    )

    if not success:

        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    return {

        "message":
        "Application deleted successfully"
    }