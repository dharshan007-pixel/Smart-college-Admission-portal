from sqlalchemy.orm import Session

import models


def create_student(
    db: Session,
    name,
    email,
    phone,
    dob,
    gender,
    course,
    address,
    file_name,
    file_path
):

    student = models.Student(

        name=name,

        email=email,

        phone=phone,

        dob=dob,

        gender=gender,

        course=course,

        address=address,

        file_name=file_name,

        file_path=file_path,

        status="Pending"
    )

    db.add(student)

    db.commit()

    db.refresh(student)

    return student


def get_students(db: Session):

    return db.query(
        models.Student
    ).all()


def get_student(
    db: Session,
    student_id: int
):

    return db.query(
        models.Student
    ).filter(
        models.Student.id == student_id
    ).first()


def delete_student(
    db: Session,
    student_id: int
):

    student = get_student(
        db,
        student_id
    )

    if student:

        db.delete(student)

        db.commit()

        return True

    return False